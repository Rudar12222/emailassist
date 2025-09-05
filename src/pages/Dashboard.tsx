import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { BarChart3, TrendingUp, Mail, Clock, AlertTriangle, CheckCircle, Users, MessageSquare, RefreshCw, Inbox, AlertCircle, Zap, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmailStats {
  total: number;
  pending: number;
  urgent: number;
  resolved: number;
}

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [emailStats, setEmailStats] = useState<EmailStats>({
    total: 0,
    pending: 0,
    urgent: 0,
    resolved: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchEmailStats = async () => {
    if (!user) return;

    try {
      setLoading(true);

      // Get total emails
      const { count: totalCount } = await supabase
        .from('emails')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      // Get pending emails
      const { count: pendingCount } = await supabase
        .from('emails')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'pending');

      // Get urgent emails
      const { count: urgentCount } = await supabase
        .from('emails')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('priority', 'urgent');

      // Get resolved emails
      const { count: resolvedCount } = await supabase
        .from('emails')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'responded');

      setEmailStats({
        total: totalCount || 0,
        pending: pendingCount || 0,
        urgent: urgentCount || 0,
        resolved: resolvedCount || 0
      });
    } catch (error) {
      console.error('Error fetching email stats:', error);
      toast({
        title: "Error",
        description: "Failed to load email statistics",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmailStats();
  }, [user]);

  const stats = [
    {
      title: "📧 Total Emails",
      value: emailStats.total.toString(),
      icon: <Mail className="h-8 w-8" />,
      trend: "+12% vs last week",
      description: "All time magic"
    },
    {
      title: "⏳ Pending Responses", 
      value: emailStats.pending.toString(),
      icon: <Clock className="h-8 w-8" />,
      trend: "-8% from yesterday",
      description: "Needs attention"
    },
    {
      title: "🚨 Urgent Priority",
      value: emailStats.urgent.toString(),
      icon: <AlertTriangle className="h-8 w-8" />,
      trend: "+2 new urgent",
      description: "High priority items"
    },
    {
      title: "✅ Resolved Today",
      value: emailStats.resolved.toString(),
      icon: <CheckCircle className="h-8 w-8" />,
      trend: "+15% efficiency",
      description: "Victory count"
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-mesh">
        <div className="text-center p-12 bg-gradient-card rounded-3xl border-2 border-primary/20 shadow-glow-lg animate-fade-in">
          <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 animate-glow">
            <BarChart3 className="w-8 h-8 text-white animate-pulse" />
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            🚀 Loading Your Dashboard
          </h2>
          <p className="text-foreground/70 text-lg">Crunching your email analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <div className="p-6 space-y-8">
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <h1 className="text-5xl font-black tracking-tight bg-gradient-hero bg-clip-text text-transparent mb-3">
              🎯 Welcome back, {user?.user_metadata?.full_name || 'Email Wizard'}!
            </h1>
            <p className="text-foreground/70 text-xl">
              🧠 Monitor your AI-powered email empire and productivity metrics
            </p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={fetchEmailStats}
              disabled={loading}
              className="border-2 border-primary/30 hover:bg-primary/10 hover:scale-105 transition-all duration-300 text-lg px-6 py-3"
            >
              <RefreshCw className={`mr-2 h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              🔄 Sync
            </Button>
            <Button className="bg-gradient-primary hover:scale-105 transition-all duration-300 text-white text-lg px-8 py-3 shadow-glow">
              <BarChart3 className="mr-2 h-5 w-5" />
              📊 Full Report
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-slide-up">
          {stats.map((stat, index) => (
            <div key={stat.title} className="animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
              <StatCard
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                trend={stat.trend}
                description={stat.description}
              />
            </div>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Performance Chart */}
          <Card className="col-span-2 bg-gradient-card border-2 border-primary/20 shadow-glow hover:shadow-glow-lg transition-all duration-300 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-primary/10 border-b border-primary/20">
              <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                <div className="w-8 h-8 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                📈 Email Performance Magic
              </CardTitle>
              <CardDescription className="text-lg text-foreground/70">
                Track your AI-assisted email wizardry and response efficiency
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="h-[320px] flex items-center justify-center bg-gradient-mesh rounded-2xl border-2 border-dashed border-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
                <div className="text-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 animate-float shadow-glow">
                    <BarChart3 className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-3">
                    📊 Performance Analytics
                  </h3>
                  <p className="text-foreground/60 text-lg">Real-time magic coming soon!</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-gradient-card border-2 border-ai-secondary/20 shadow-glow hover:shadow-glow-lg transition-all duration-300 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-secondary/10 border-b border-ai-secondary/20">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-secondary rounded-xl flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                ⚡ Quick Actions
              </CardTitle>
              <CardDescription className="text-foreground/70">Supercharge your workflow</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <Button className="w-full bg-gradient-primary hover:scale-105 transition-all duration-300 text-white py-3 rounded-xl shadow-glow text-lg font-semibold">
                <Mail className="mr-2 h-5 w-5" />
                🔗 Connect Gmail
              </Button>
              <Button variant="outline" className="w-full border-2 border-primary/30 hover:bg-primary/10 hover:scale-105 transition-all duration-300 py-3 rounded-xl font-semibold">
                <Inbox className="mr-2 h-5 w-5" />
                📬 View Pending
              </Button>
              <Button variant="outline" className="w-full border-2 border-ai-secondary/30 hover:bg-ai-secondary/10 hover:scale-105 transition-all duration-300 py-3 rounded-xl font-semibold">
                <Target className="mr-2 h-5 w-5" />
                🎯 AI Responses
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Additional Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="bg-gradient-card border-2 border-ai-success/20 shadow-glow hover:shadow-glow-lg transition-all duration-300 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-success/10 border-b border-ai-success/20">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-success rounded-xl flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                🎯 AI Performance Metrics
              </CardTitle>
              <CardDescription className="text-foreground/70">AI magic impact on your productivity</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-gradient-primary/10 rounded-2xl border border-primary/20">
                  <span className="font-semibold text-foreground/80">⚡ Avg Response Time</span>
                  <span className="text-2xl font-black bg-gradient-success bg-clip-text text-transparent">2.3hrs</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-secondary/10 rounded-2xl border border-ai-secondary/20">
                  <span className="font-semibold text-foreground/80">🎯 AI Accuracy Rate</span>
                  <span className="text-2xl font-black bg-gradient-success bg-clip-text text-transparent">94.2%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-success/10 rounded-2xl border border-ai-success/20">
                  <span className="font-semibold text-foreground/80">⭐ Satisfaction Score</span>
                  <span className="text-2xl font-black bg-gradient-success bg-clip-text text-transparent">4.8/5</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-2 border-ai-warning/20 shadow-glow hover:shadow-glow-lg transition-all duration-300 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-warning/10 border-b border-ai-warning/20">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-warning rounded-xl flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                🚀 Getting Started
              </CardTitle>
              <CardDescription className="text-foreground/70">Complete setup to unlock full AI magic</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="p-4 bg-gradient-primary/10 border-2 border-primary/20 rounded-2xl group hover:scale-105 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <Mail className="w-3 h-3 text-white" />
                    </div>
                    <p className="font-bold text-foreground">🔗 Connect Gmail Account</p>
                  </div>
                  <p className="text-sm text-foreground/60">Enable Gmail integration to start managing emails with AI magic</p>
                </div>
                <div className="p-4 bg-gradient-secondary/10 border-2 border-ai-secondary/20 rounded-2xl group hover:scale-105 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 bg-gradient-secondary rounded-lg flex items-center justify-center">
                      <Target className="w-3 h-3 text-white" />
                    </div>
                    <p className="font-bold text-foreground">⚙️ Set AI Preferences</p>
                  </div>
                  <p className="text-sm text-foreground/60">Customize response templates and AI behavior settings</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard