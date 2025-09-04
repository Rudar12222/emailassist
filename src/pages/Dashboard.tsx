import { StatCard } from "@/components/ui/stat-card"
import { EmailCard } from "@/components/ui/email-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { mockEmails, emailStats } from "@/data/mockEmails"
import { 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Brain,
  Zap,
  Target
} from "lucide-react"
// Chart components will be added later

const emailTrendData = [
  { time: "00:00", emails: 12 },
  { time: "04:00", emails: 8 },
  { time: "08:00", emails: 23 },
  { time: "12:00", emails: 45 },
  { time: "16:00", emails: 38 },
  { time: "20:00", emails: 15 },
]

const sentimentData = [
  { name: "Positive", value: 45, color: "hsl(var(--sentiment-positive))" },
  { name: "Neutral", value: 35, color: "hsl(var(--sentiment-neutral))" },
  { name: "Negative", value: 20, color: "hsl(var(--sentiment-negative))" }
]

const Dashboard = () => {
  const urgentEmails = mockEmails.filter(email => email.priority === "urgent")
  const recentEmails = mockEmails.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Email Assistant</h1>
          <p className="text-muted-foreground mt-1">Intelligent email management and automation</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-gradient-primary text-white border-ai-primary">
            <Brain className="h-3 w-3 mr-1" />
            AI Active
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Emails"
          value={emailStats.totalEmails}
          icon={<Mail className="h-6 w-6 text-ai-primary" />}
          trend={{ value: "+12% vs last week", isPositive: true }}
        />
        <StatCard
          title="Last 24 Hours"
          value={emailStats.last24Hours}
          icon={<Clock className="h-6 w-6 text-ai-warning" />}
          trend={{ value: "+5 from yesterday", isPositive: true }}
          variant="primary"
        />
        <StatCard
          title="Resolved"
          value={emailStats.emailsResolved}
          icon={<CheckCircle className="h-6 w-6 text-ai-success" />}
          trend={{ value: "95% resolution rate", isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Pending"
          value={emailStats.emailsPending}
          icon={<MessageSquare className="h-6 w-6 text-ai-danger" />}
          trend={{ value: "-2 from yesterday", isPositive: true }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-ai-primary" />
              Email Volume Trend (24h)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center bg-gradient-card rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-ai-primary mx-auto mb-2" />
                <p className="text-lg font-semibold text-foreground">Email Trend Chart</p>
                <p className="text-sm text-muted-foreground">Charts will be implemented with proper data</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-ai-secondary" />
              Sentiment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] space-y-3">
              {sentimentData.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="flex-1 text-sm text-foreground">{item.name}</span>
                  <span className="text-sm font-medium text-foreground">{item.value}%</span>
                  <div className="w-20 bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full" 
                      style={{ 
                        width: `${item.value}%`, 
                        backgroundColor: item.color 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-ai-warning" />
            AI Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Response Accuracy</span>
                <span className="font-medium">94%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Auto-Resolution Rate</span>
                <span className="font-medium">87%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Customer Satisfaction</span>
                <span className="font-medium">96%</span>
              </div>
              <Progress value={96} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-ai-danger">🚨 Urgent Emails</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {urgentEmails.length > 0 ? (
              urgentEmails.map((email) => (
                <EmailCard 
                  key={email.id} 
                  email={email}
                  className="border-l-priority-urgent"
                />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">No urgent emails 🎉</p>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>📧 Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentEmails.map((email) => (
              <EmailCard key={email.id} email={email} />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard