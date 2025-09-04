import { useState } from "react"
import { EmailCard } from "@/components/ui/email-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockEmails } from "@/data/mockEmails"
import { Search, Filter, RefreshCw, Mail } from "lucide-react"

const Inbox = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [sentimentFilter, setSentimentFilter] = useState<string>("all")

  const filteredEmails = mockEmails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.body.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesPriority = priorityFilter === "all" || email.priority === priorityFilter
    const matchesSentiment = sentimentFilter === "all" || email.sentiment === sentimentFilter

    return matchesSearch && matchesPriority && matchesSentiment
  })

  const handleGenerateResponse = (emailId: string) => {
    console.log("Generating response for email:", emailId)
    // This would trigger AI response generation
  }

  const handleViewDetails = (emailId: string) => {
    console.log("Viewing details for email:", emailId)
    // This would open email details modal/page
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">📬 Email Inbox</h1>
          <p className="text-muted-foreground mt-1">Manage and respond to incoming support emails</p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 transition-smooth">
          <RefreshCw className="h-4 w-4 mr-2" />
          Sync Emails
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
                email={email}
                onGenerateResponse={handleGenerateResponse}
                onViewDetails={handleViewDetails}
              />
            ))
        ) : (
          <Card className="shadow-card">
            <CardContent className="text-center py-12">
              <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No emails found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or filters
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Inbox