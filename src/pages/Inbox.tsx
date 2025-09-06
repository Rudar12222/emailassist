import { useState, useEffect } from "react"
import { EmailCard } from "@/components/ui/email-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, RefreshCw, Mail, Plus } from "lucide-react"
import { supabase } from "@/integrations/supabase/client"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/hooks/use-toast"

const Inbox = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [sentimentFilter, setSentimentFilter] = useState<string>("all")
  const [emails, setEmails] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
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

      if (error) throw error
      setEmails(data || [])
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

  const syncGmailEmails = async () => {
    if (!user) return
    
    setSyncing(true)
    try {
      // Request Gmail permissions and get access token
      const provider = 'google'
      const scopes = 'https://www.googleapis.com/auth/gmail.readonly'
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          scopes,
          redirectTo: `${window.location.origin}/inbox`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      })

      if (error) throw error

      toast({
        title: "Gmail Sync Started",
        description: "Please authorize Gmail access to sync your emails",
      })
    } catch (error) {
      console.error('Error syncing Gmail:', error)
      toast({
        title: "Sync Error",
        description: "Failed to start Gmail sync",
        variant: "destructive",
      })
    } finally {
      setSyncing(false)
    }
  }

  useEffect(() => {
    fetchEmails()
  }, [user])

  const filteredEmails = emails.filter(email => {
    const matchesSearch = email.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.sender_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.body?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesPriority = priorityFilter === "all" || email.priority === priorityFilter
    const matchesSentiment = sentimentFilter === "all" || email.sentiment === sentimentFilter

    return matchesSearch && matchesPriority && matchesSentiment
  })

  const handleGenerateResponse = async (emailId: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('analyze-email', {
        body: { emailId, action: 'generate_response' }
      })

      if (error) throw error

      toast({
        title: "Response Generated",
        description: "AI response has been generated for this email",
      })
      
      // Refresh emails to show the new response
      fetchEmails()
    } catch (error) {
      console.error('Error generating response:', error)
      toast({
        title: "Error",
        description: "Failed to generate AI response",
        variant: "destructive",
      })
    }
  }

  const handleViewDetails = (emailId: string) => {
    // Navigate to AI response page with email ID
    window.location.href = `/ai-responses?emailId=${emailId}`
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ai-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">📬 Email Inbox</h1>
          <p className="text-muted-foreground mt-1">Manage and respond to incoming support emails</p>
        </div>
        <Button 
          onClick={syncGmailEmails}
          disabled={syncing}
          className="bg-gradient-primary hover:opacity-90 transition-smooth"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Syncing...' : 'Sync Gmail'}
        </Button>
      </div>

      {/* Filters & Search */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search emails by sender, subject, or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sentiments</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="flex gap-4 flex-wrap">
        <Badge variant="outline" className="px-3 py-1">
          <Mail className="h-3 w-3 mr-1" />
          Total: {filteredEmails.length}
        </Badge>
        <Badge variant="destructive" className="px-3 py-1">
          Urgent: {filteredEmails.filter(e => e.priority === "urgent").length}
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          Medium: {filteredEmails.filter(e => e.priority === "medium").length}
        </Badge>
        <Badge variant="outline" className="px-3 py-1">
          Low: {filteredEmails.filter(e => e.priority === "low").length}
        </Badge>
      </div>

      {/* Email List */}
      <div className="space-y-4">
        {filteredEmails.length > 0 ? (
          filteredEmails
            .sort((a, b) => {
              // Sort by priority: urgent > medium > low
              const priorityOrder = { urgent: 3, medium: 2, low: 1 }
              return priorityOrder[b.priority] - priorityOrder[a.priority]
            })
            .map((email) => (
              <EmailCard
                key={email.id}
                email={{
                  id: email.id,
                  sender: email.sender_email,
                  subject: email.subject,
                  body: email.body,
                  timestamp: new Date(email.received_at).toLocaleDateString(),
                  priority: email.priority,
                  sentiment: email.sentiment,
                  aiResponse: email.ai_response,
                  extracted: {
                    contactDetails: email.sender_email,
                    requirements: ["Email support"],
                    keywords: []
                  }
                }}
                onGenerateResponse={() => handleGenerateResponse(email.id)}
                onViewDetails={() => handleViewDetails(email.id)}
                className="hover-scale"
              />
            ))
        ) : (
          <Card className="bg-surface/30 border-accent/20">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Mail className="h-12 w-12 text-text-secondary mb-4" />
              <h3 className="text-lg font-medium mb-2">No emails found</h3>
              <p className="text-text-secondary text-center">
                {emails.length === 0 
                  ? "Connect your Gmail account to start managing your emails with AI assistance."
                  : "Try adjusting your filters to find the emails you're looking for."
                }
              </p>
              {emails.length === 0 && (
                <Button 
                  onClick={syncGmailEmails}
                  disabled={syncing}
                  className="mt-4 bg-gradient-primary hover:opacity-90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Connect Gmail
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Inbox