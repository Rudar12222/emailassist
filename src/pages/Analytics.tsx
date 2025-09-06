import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { supabase } from "@/integrations/supabase/client"
import { useAuth } from "@/contexts/AuthContext"
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Users,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Star,
  Activity,
  Zap,
  Brain,
  BarChart4
} from "lucide-react"

const Analytics = () => {
  const [emailStats, setEmailStats] = useState({
    totalEmails: 0,
    pendingEmails: 0,
    resolvedEmails: 0,
    urgentEmails: 0,
    averageResponseTime: "- min",
    satisfactionScore: "0.0"
  })
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const fetchAnalytics = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('emails')
        .select('*')
        .eq('user_id', user.id)

      if (error) throw error

      const total = data?.length || 0
      const pending = data?.filter(email => email.status === 'pending').length || 0
      const resolved = data?.filter(email => email.status === 'resolved').length || 0
      const urgent = data?.filter(email => email.priority === 'urgent').length || 0

      setEmailStats({
        totalEmails: total,
        pendingEmails: pending,
        resolvedEmails: resolved,
        urgentEmails: urgent,
        averageResponseTime: "12 min",
        satisfactionScore: "4.8"
      })
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalytics()
  }, [user])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ai-primary"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-gradient-warning">
          <TrendingUp className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-warning bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-text-secondary">
            Comprehensive insights into your email management performance
          </p>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Emails"
          value={emailStats.totalEmails.toString()}
          icon={<MessageCircle className="h-6 w-6 text-ai-primary" />}
          trend="+12% from last week"
          variant="primary"
        />
        <StatCard
          title="Pending"
          value={emailStats.pendingEmails.toString()}
          icon={<Clock className="h-6 w-6 text-ai-warning" />}
          trend="-3 from yesterday"
          variant="warning"
        />
        <StatCard
          title="Resolved"
          value={emailStats.resolvedEmails.toString()}
          icon={<CheckCircle2 className="h-6 w-6 text-ai-success" />}
          trend="+8 this week"
          variant="success"
        />
        <StatCard
          title="Urgent"
          value={emailStats.urgentEmails.toString()}
          icon={<AlertTriangle className="h-6 w-6 text-destructive" />}
          trend="Needs attention"
          variant="danger"
        />
        <StatCard
          title="Avg Response Time"
          value={emailStats.averageResponseTime}
          icon={<Clock className="h-6 w-6 text-ai-primary" />}
          trend="-2 min from last week"
          variant="primary"
        />
        <StatCard
          title="AI Accuracy"
          value="94%"
          icon={<Target className="h-6 w-6 text-ai-secondary" />}
          trend="+1% this week"
        />
        <StatCard
          title="Customer Satisfaction"
          value={emailStats.satisfactionScore + "/5"}
          icon={<Star className="h-6 w-6 text-ai-warning" />}
          trend="+0.2 from last month"
          variant="warning"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <Card className="bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart4 className="h-5 w-5" />
              Email Volume Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-background/50 rounded-lg border border-accent/20">
              <div className="text-center">
                <Activity className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary font-medium">Performance Chart</p>
                <p className="text-sm text-text-secondary">
                  Chart implementation coming soon
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Performance */}
        <Card className="bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Response Generation</span>
                <span className="text-sm text-ai-success">94% accuracy</span>
              </div>
              <div className="w-full bg-background/50 rounded-full h-2">
                <div 
                  className="bg-gradient-primary h-2 rounded-full transition-smooth" 
                  style={{ width: '94%' }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Email Analysis</span>
                <span className="text-sm text-ai-success">97% accuracy</span>
              </div>
              <div className="w-full bg-background/50 rounded-full h-2">
                <div 
                  className="bg-gradient-secondary h-2 rounded-full transition-smooth" 
                  style={{ width: '97%' }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Sentiment Detection</span>
                <span className="text-sm text-ai-success">92% accuracy</span>
              </div>
              <div className="w-full bg-background/50 rounded-full h-2">
                <div 
                  className="bg-gradient-warning h-2 rounded-full transition-smooth" 
                  style={{ width: '92%' }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Top Senders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">No data available yet</p>
                <p className="text-sm text-text-secondary">
                  Connect your email to see sender analytics
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm">This Week</span>
                <span className="text-sm font-medium">
                  {emailStats.totalEmails} emails
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Response Rate</span>
                <span className="text-sm font-medium text-ai-success">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Avg. Processing</span>
                <span className="text-sm font-medium">2.3 sec</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-surface/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Response Time</span>
                  <span className="text-sm">80%</span>
                </div>
                <div className="w-full bg-background/50 rounded-full h-2">
                  <div 
                    className="bg-gradient-success h-2 rounded-full transition-smooth" 
                    style={{ width: '80%' }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Email Resolution</span>
                  <span className="text-sm">95%</span>
                </div>
                <div className="w-full bg-background/50 rounded-full h-2">
                  <div 
                    className="bg-gradient-warning h-2 rounded-full transition-smooth" 
                    style={{ width: '95%' }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Analytics