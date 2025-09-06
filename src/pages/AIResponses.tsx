import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/AuthContext"
import { supabase } from "@/integrations/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { 
  Brain, 
  Sparkles, 
  MessageSquare, 
  Clock, 
  Target,
  TrendingUp,
  Lightbulb,
  ArrowRight,
  RefreshCw
} from "lucide-react"

interface EmailAnalysis {
  priority: string
  sentiment: string
  topics: string[]
  responseTone: string
  summary: string
}

const AIResponses = () => {
  const [emails, setEmails] = useState<any[]>([])
  const [selectedEmail, setSelectedEmail] = useState<any>(null)
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null)
  const [aiResponse, setAiResponse] = useState("")
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [generating, setGenerating] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  const fetchEmails = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('emails')
        .select('*')
        .eq('user_id', user.id)
        .order('received_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setEmails(data || [])
      
      // Auto-select first email or email from URL param
      const urlParams = new URLSearchParams(window.location.search)
      const emailId = urlParams.get('emailId')
      
      if (emailId && data) {
        const targetEmail = data.find(email => email.id === emailId)
        if (targetEmail) {
          setSelectedEmail(targetEmail)
          if (targetEmail.ai_response) {
            setAiResponse(targetEmail.ai_response)
          }
        }
      } else if (data && data.length > 0) {
        setSelectedEmail(data[0])
        if (data[0].ai_response) {
          setAiResponse(data[0].ai_response)
        }
      }
    } catch (error) {
      console.error('Error fetching emails:', error)
      toast({
        title: "Error",
        description: "Failed to fetch emails",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const analyzeEmail = async (email: any) => {
    setAnalyzing(true)
    try {
      const { data, error } = await supabase.functions.invoke('analyze-email', {
        body: { emailId: email.id, action: 'analyze' }
      })

      if (error) throw error

      if (data.success) {
        setAnalysis(data.analysis)
        toast({
          title: "Analysis Complete",
          description: "Email has been analyzed successfully",
        })
      }
    } catch (error) {
      console.error('Error analyzing email:', error)
      toast({
        title: "Analysis Error",
        description: "Failed to analyze email",
        variant: "destructive",
      })
    } finally {
      setAnalyzing(false)
    }
  }

  const generateResponse = async (email: any) => {
    setGenerating(true)
    try {
      const { data, error } = await supabase.functions.invoke('analyze-email', {
        body: { emailId: email.id, action: 'generate_response' }
      })

      if (error) throw error

      if (data.success) {
        setAiResponse(data.response)
        toast({
          title: "Response Generated",
          description: "AI response has been generated successfully",
        })
      }
    } catch (error) {
      console.error('Error generating response:', error)
      toast({
        title: "Generation Error",
        description: "Failed to generate AI response",
        variant: "destructive",
      })
    } finally {
      setGenerating(false)
    }
  }

  useEffect(() => {
    fetchEmails()
  }, [user])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ai-primary"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-primary">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI Email Analyzer
            </h1>
            <p className="text-text-secondary">
              Intelligent email analysis and response generation
            </p>
          </div>
        </div>
        <Button 
          onClick={fetchEmails}
          variant="outline"
          className="border-accent/30 hover:bg-accent/10"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Email List */}
        <Card className="lg:col-span-1 bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Emails ({emails.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
            {emails.map((email) => (
              <div
                key={email.id}
                onClick={() => {
                  setSelectedEmail(email)
                  setAnalysis(null)
                  setAiResponse(email.ai_response || "")
                }}
                className={`p-3 rounded-lg border cursor-pointer transition-all hover-scale ${
                  selectedEmail?.id === email.id 
                    ? 'border-ai-primary bg-ai-primary/10' 
                    : 'border-accent/20 hover:border-accent/40'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm line-clamp-1">{email.subject}</h4>
                  <Badge 
                    variant={email.priority === 'urgent' ? 'destructive' : 'secondary'}
                    className="text-xs"
                  >
                    {email.priority}
                  </Badge>
                </div>
                <p className="text-xs text-text-secondary line-clamp-1">
                  From: {email.sender_email}
                </p>
                <p className="text-xs text-text-secondary">
                  {new Date(email.received_at).toLocaleDateString()}
                </p>
              </div>
            ))}
            {emails.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">No emails to analyze</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis & Response */}
        <div className="lg:col-span-2 space-y-6">
          {selectedEmail ? (
            <>
              {/* Email Content */}
              <Card className="bg-surface/50 border-accent/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{selectedEmail.subject}</CardTitle>
                      <p className="text-text-secondary">
                        From: {selectedEmail.sender_name || selectedEmail.sender_email}
                      </p>
                    </div>
                    <Badge variant={selectedEmail.sentiment === 'positive' ? 'default' : 
                                   selectedEmail.sentiment === 'negative' ? 'destructive' : 'secondary'}>
                      {selectedEmail.sentiment}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-background/50 p-4 rounded-lg border border-accent/20">
                    <p className="text-sm whitespace-pre-wrap">{selectedEmail.body}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Analysis Section */}
              <Card className="bg-surface/50 border-accent/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      AI Analysis
                    </CardTitle>
                    <Button
                      onClick={() => analyzeEmail(selectedEmail)}
                      disabled={analyzing}
                      size="sm"
                      className="bg-gradient-secondary hover:opacity-90"
                    >
                      {analyzing ? (
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {analyzing ? 'Analyzing...' : 'Analyze Email'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {analysis ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium mb-1">Priority</h4>
                          <Badge variant={analysis.priority === 'urgent' ? 'destructive' : 'secondary'}>
                            {analysis.priority}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">Sentiment</h4>
                          <Badge variant={analysis.sentiment === 'positive' ? 'default' : 
                                         analysis.sentiment === 'negative' ? 'destructive' : 'secondary'}>
                            {analysis.sentiment}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">Recommended Tone</h4>
                          <p className="text-sm text-text-secondary">{analysis.responseTone}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium mb-1">Key Topics</h4>
                          <div className="flex flex-wrap gap-1">
                            {analysis.topics?.map((topic, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">Summary</h4>
                          <p className="text-sm text-text-secondary">{analysis.summary}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Lightbulb className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                      <p className="text-text-secondary">Click "Analyze Email" to get AI insights</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Response Generation */}
              <Card className="bg-surface/50 border-accent/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5" />
                      AI Response
                    </CardTitle>
                    <Button
                      onClick={() => generateResponse(selectedEmail)}
                      disabled={generating}
                      size="sm"
                      className="bg-gradient-primary hover:opacity-90"
                    >
                      {generating ? (
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {generating ? 'Generating...' : 'Generate Response'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {aiResponse ? (
                    <div className="space-y-4">
                      <Textarea
                        value={aiResponse}
                        onChange={(e) => setAiResponse(e.target.value)}
                        className="min-h-[200px] bg-background/50"
                        placeholder="AI-generated response will appear here..."
                      />
                      <div className="flex gap-2">
                        <Button className="bg-gradient-success hover:opacity-90">
                          <ArrowRight className="h-4 w-4 mr-2" />
                          Send Response
                        </Button>
                        <Button variant="outline" className="border-accent/30">
                          Copy to Clipboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Brain className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                      <p className="text-text-secondary">Click "Generate Response" to create an AI reply</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-surface/50 border-accent/20">
              <CardContent className="text-center py-16">
                <MessageSquare className="h-16 w-16 text-text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-2">Select an Email</h3>
                <p className="text-text-secondary">
                  Choose an email from the list to analyze and generate responses
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIResponses