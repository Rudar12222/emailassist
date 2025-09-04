import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Clock, User, AlertTriangle, Smile, Frown, Minus } from "lucide-react"

export interface Email {
  id: string
  sender: string
  subject: string
  body: string
  timestamp: string
  priority: "urgent" | "medium" | "low"
  sentiment: "positive" | "negative" | "neutral"
  aiResponse?: string
  extracted: {
    contactDetails?: string
    requirements?: string[]
    keywords?: string[]
  }
}

interface EmailCardProps {
  email: Email
  onGenerateResponse?: (id: string) => void
  onViewDetails?: (id: string) => void
  className?: string
}

export function EmailCard({ email, onGenerateResponse, onViewDetails, className }: EmailCardProps) {
  const priorityColors = {
    urgent: "border-l-priority-urgent bg-gradient-danger",
    medium: "border-l-priority-medium bg-gradient-warning", 
    low: "border-l-priority-low bg-gradient-success"
  }

  const sentimentIcons = {
    positive: <Smile className="h-4 w-4 text-sentiment-positive" />,
    negative: <Frown className="h-4 w-4 text-sentiment-negative" />,
    neutral: <Minus className="h-4 w-4 text-sentiment-neutral" />
  }

  return (
    <Card className={cn(
      "border-l-4 shadow-card transition-smooth hover:shadow-lg",
      priorityColors[email.priority],
      className
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">{email.sender}</span>
              <Badge variant="outline" className="ml-auto">
                {email.priority}
              </Badge>
            </div>
            <h3 className="font-semibold text-foreground leading-tight">{email.subject}</h3>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {email.timestamp}
          </div>
          <div className="flex items-center gap-1">
            {sentimentIcons[email.sentiment]}
            <span className="capitalize">{email.sentiment}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-foreground line-clamp-3">{email.body}</p>
        </div>

        {email.extracted.requirements && email.extracted.requirements.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Key Requirements:</h4>
            <div className="flex flex-wrap gap-1">
              {email.extracted.requirements.map((req, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {req}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {email.aiResponse && (
          <div className="bg-muted/50 rounded-lg p-3">
            <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-ai-primary" />
              AI Generated Response:
            </h4>
            <p className="text-sm text-muted-foreground line-clamp-2">{email.aiResponse}</p>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            size="sm" 
            onClick={() => onGenerateResponse?.(email.id)}
            className="bg-gradient-primary hover:opacity-90 transition-smooth"
          >
            Generate Response
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => onViewDetails?.(email.id)}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}