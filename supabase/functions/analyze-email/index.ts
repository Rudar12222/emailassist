import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { emailId, action = 'analyze' } = await req.json();

    if (!emailId) {
      throw new Error('Email ID is required');
    }

    // Get user from auth token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Authorization header is required');
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(token);
    
    if (userError || !user) {
      throw new Error('Invalid user token');
    }

    // Fetch email from database
    const { data: email, error: emailError } = await supabaseClient
      .from('emails')
      .select('*')
      .eq('id', emailId)
      .eq('user_id', user.id)
      .single();

    if (emailError || !email) {
      throw new Error('Email not found');
    }

    let systemPrompt = '';
    let userPrompt = '';

    if (action === 'analyze') {
      systemPrompt = `You are an expert email analyzer. Analyze the email and provide:
1. Priority level (urgent, high, medium, low)
2. Sentiment (positive, neutral, negative)
3. Key topics and requirements
4. Suggested response tone
5. Brief summary

Respond in JSON format with these fields: priority, sentiment, topics, responseTone, summary`;

      userPrompt = `Subject: ${email.subject}\nFrom: ${email.sender_name} <${email.sender_email}>\n\nContent:\n${email.body}`;
    } else if (action === 'generate_response') {
      systemPrompt = `You are a professional email response assistant. Generate a helpful, professional response to this email. Consider the context and tone appropriately.`;

      userPrompt = `Please generate a professional response to this email:

Subject: ${email.subject}
From: ${email.sender_name} <${email.sender_email}>

Content:
${email.body}

Generate a response that is professional, helpful, and addresses the sender's needs appropriately.`;
    }

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const aiContent = data.choices[0].message.content;

    let result;
    if (action === 'analyze') {
      try {
        const analysis = JSON.parse(aiContent);
        
        // Update email with analysis results
        const { error: updateError } = await supabaseClient
          .from('emails')
          .update({
            priority: analysis.priority?.toLowerCase() || 'medium',
            sentiment: analysis.sentiment?.toLowerCase() || 'neutral',
            updated_at: new Date().toISOString()
          })
          .eq('id', emailId)
          .eq('user_id', user.id);

        if (updateError) {
          console.error('Error updating email:', updateError);
        }

        result = {
          success: true,
          analysis: {
            priority: analysis.priority,
            sentiment: analysis.sentiment,
            topics: analysis.topics,
            responseTone: analysis.responseTone,
            summary: analysis.summary
          }
        };
      } catch (parseError) {
        // Fallback if JSON parsing fails
        result = {
          success: true,
          analysis: {
            priority: 'medium',
            sentiment: 'neutral',
            summary: aiContent,
            responseTone: 'professional',
            topics: ['General inquiry']
          }
        };
      }
    } else {
      // Update email with AI response
      const { error: updateError } = await supabaseClient
        .from('emails')
        .update({
          ai_response: aiContent,
          updated_at: new Date().toISOString()
        })
        .eq('id', emailId)
        .eq('user_id', user.id);

      if (updateError) {
        console.error('Error updating email with response:', updateError);
      }

      result = {
        success: true,
        response: aiContent
      };
    }

    return new Response(
      JSON.stringify(result),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in analyze-email function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: false 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});