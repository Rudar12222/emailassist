import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { emailStats } from "@/data/mockEmails"
// Chart components will be implemented later
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Users,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Star
} from "lucide-react"

const weeklyData = [
  { day: "Mon", emails: 45, responses: 42, satisfaction: 4.2 },
  { day: "Tue", emails: 52, responses: 48, satisfaction: 4.5 },
  { day: "Wed", emails: 38, responses: 36, satisfaction: 4.3 },
  { day: "Thu", emails: 61, responses: 58, satisfaction: 4.7 },
  { day: "Fri", emails: 55, responses: 52, satisfaction: 4.4 },
  { day: "Sat", emails: 28, responses: 26, satisfaction: 4.6 },
  { day: "Sun", emails: 23, responses: 22, satisfaction: 4.8 }
]

const responseTimeData = [
  { hour: "9 AM", avgTime: 8 },
  { hour: "11 AM", avgTime: 12 },
  { hour: "1 PM", avgTime: 15 },
  { hour: "3 PM", avgTime: 18 },
  { hour: "5 PM", avgTime: 14 },
  { hour: "7 PM", avgTime: 10 }
]

const categoryData = [
  { name: "Technical Support", value: 35, color: "hsl(var(--ai-primary))" },
  { name: "Billing Queries", value: 25, color: "hsl(var(--ai-warning))" },
  { name: "Feature Requests", value: 20, color: "hsl(var(--ai-success))" },
  { name: "General Inquiries", value: 20, color: "hsl(var(--ai-secondary))" }
]

const aiPerformanceData = [
  { metric: "Response Accuracy", current: 94, target: 95 },
  { metric: "Sentiment Detection", current: 91, target: 90 },
  { metric: "Priority Classification", current: 88, target: 85 },
  { metric: "Auto-Resolution", current: 76, target: 80 }
]

const Analytics = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">📊 Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1">Comprehensive insights into email management performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Avg Response Time"
          value="12 min"
          icon={<Clock className="h-6 w-6 text-ai-primary" />}
          trend={{ value: "-2 min from last week", isPositive: true }}
          variant="primary"
        />
        <StatCard
          title="Resolution Rate"
          value="87%"
          icon={<CheckCircle2 className="h-6 w-6 text-ai-success" />}
          trend={{ value: "+5% improvement", isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Customer Satisfaction"
          value="4.8/5"
          icon={<Star className="h-6 w-6 text-ai-warning" />}
          trend={{ value: "+0.2 from last month", isPositive: true }}
          variant="warning"
        />
        <StatCard
          title="AI Accuracy"
          value="94%"
          icon={<Target className="h-6 w-6 text-ai-secondary" />}
          trend={{ value: "+1% this week", isPositive: true }}
        />
      </div>

      {/* Weekly Overview */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-ai-primary" />
            Weekly Email & Response Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center bg-gradient-card rounded-lg">
            <div className="text-center">
              <TrendingUp className="h-16 w-16 text-ai-primary mx-auto mb-4" />
              <p className="text-xl font-semibold text-foreground">Weekly Overview</p>
              <p className="text-sm text-muted-foreground">Advanced charts coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Time Trends */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-ai-warning" />
              Response Time Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] flex items-center justify-center bg-gradient-card rounded-lg">
              <div className="text-center">
                <Clock className="h-12 w-12 text-ai-warning mx-auto mb-2" />
                <p className="text-lg font-semibold text-foreground">Response Time Trends</p>
                <p className="text-sm text-muted-foreground">Chart visualization coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Email Categories */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-ai-secondary" />
              Email Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] space-y-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="flex-1 text-sm text-foreground">{item.name}</span>
                  <span className="text-sm font-medium text-foreground">{item.value}%</span>
                  <div className="w-24 bg-muted rounded-full h-2">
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

      {/* AI Performance Metrics */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-ai-primary" />
            AI Performance vs Targets
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {aiPerformanceData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-foreground">{item.metric}</span>
                  <span className="text-muted-foreground">{item.current}% / {item.target}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className="relative w-full h-3">
                    <div 
                      className="absolute top-0 left-0 h-3 bg-muted rounded-full"
                      style={{ width: `${item.target}%` }}
                    />
                    <div 
                      className="absolute top-0 left-0 h-3 bg-gradient-primary rounded-full"
                      style={{ width: `${item.current}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center">
              <Users className="h-8 w-8 text-ai-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">2,847</p>
              <p className="text-sm text-muted-foreground">Unique Customers Served</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center">
              <MessageCircle className="h-8 w-8 text-ai-success mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">98.2%</p>
              <p className="text-sm text-muted-foreground">First Contact Resolution</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-ai-warning mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">+23%</p>
              <p className="text-sm text-muted-foreground">Efficiency Improvement</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Analytics