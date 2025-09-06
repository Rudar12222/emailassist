import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { access_token } = await req.json();
    
    if (!access_token) {
      throw new Error('Access token is required');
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

    // Fetch emails from Gmail API
    const response = await fetch(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages?labelIds=INBOX&maxResults=50',
      {
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Gmail API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Gmail messages fetched:', data.messages?.length || 0);

    // Fetch detailed email data
    const emailPromises = (data.messages || []).slice(0, 20).map(async (message: any) => {
      const emailResponse = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${message.id}`,
        {
          headers: {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!emailResponse.ok) {
        console.error(`Failed to fetch email ${message.id}`);
        return null;
      }

      const emailData = await emailResponse.json();
      
      // Extract email details
      const headers = emailData.payload?.headers || [];
      const subject = headers.find((h: any) => h.name === 'Subject')?.value || 'No Subject';
      const from = headers.find((h: any) => h.name === 'From')?.value || 'Unknown Sender';
      const date = headers.find((h: any) => h.name === 'Date')?.value || new Date().toISOString();
      
      // Extract body
      let body = '';
      if (emailData.payload?.body?.data) {
        body = atob(emailData.payload.body.data.replace(/-/g, '+').replace(/_/g, '/'));
      } else if (emailData.payload?.parts) {
        const textPart = emailData.payload.parts.find((part: any) => 
          part.mimeType === 'text/plain' || part.mimeType === 'text/html'
        );
        if (textPart?.body?.data) {
          body = atob(textPart.body.data.replace(/-/g, '+').replace(/_/g, '/'));
        }
      }

      // Clean body text (remove HTML tags if present)
      body = body.replace(/<[^>]*>/g, '').substring(0, 1000);

      return {
        gmail_id: message.id,
        sender_email: from.includes('<') ? from.match(/<(.+)>/)?.[1] || from : from,
        sender_name: from.includes('<') ? from.split('<')[0].trim() : from,
        subject,
        body,
        received_at: new Date(date).toISOString(),
        user_id: user.id,
        status: 'pending',
        priority: 'medium',
        sentiment: 'neutral'
      };
    });

    const emails = (await Promise.all(emailPromises)).filter(Boolean);
    
    // Store emails in Supabase
    if (emails.length > 0) {
      const { error: insertError } = await supabaseClient
        .from('emails')
        .upsert(emails, { 
          onConflict: 'gmail_id,user_id',
          ignoreDuplicates: false 
        });

      if (insertError) {
        console.error('Error inserting emails:', insertError);
        throw new Error('Failed to store emails');
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        emailsProcessed: emails.length,
        message: `Synced ${emails.length} emails successfully` 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in gmail-sync function:', error);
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