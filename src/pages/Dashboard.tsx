import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { BarChart3, TrendingUp, Mail, Clock, AlertTriangle, CheckCircle, Users, MessageSquare, RefreshCw } from "lucide-react";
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
      title: "Total Emails",
      value: emailStats.total.toString(),
      icon: <Mail className="h-6 w-6 text-ai-primary" />,
      trend: { value: "+12% vs last week", isPositive: true },
    },
    {
      title: "Pending Responses", 
      value: emailStats.pending.toString(),
      icon: <Clock className="h-6 w-6 text-ai-warning" />,
      trend: { value: "-8% from yesterday", isPositive: true },
    },
    {
      title: "Urgent Priority",
      value: emailStats.urgent.toString(),
      icon: <AlertTriangle className="h-6 w-6 text-priority-urgent" />,
      trend: { value: "+2 new urgent", isPositive: false },
    },
    {
      title: "Resolved Today",
      value: emailStats.resolved.toString(),
      icon: <CheckCircle className="h-6 w-6 text-ai-success" />,
      trend: { value: "+15% efficiency", isPositive: true },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-ai-primary to-ai-secondary bg-clip-text text-transparent">
            Welcome back, {user?.user_metadata?.full_name || user?.email}
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor your email management performance and AI assistance metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={fetchEmailStats}
            disabled={loading}
            className="border-ai-primary/20 hover:bg-ai-primary/5"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button className="bg-gradient-primary hover:opacity-90 text-white">
            <BarChart3 className="mr-2 h-4 w-4" />
            View Full Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Performance Chart Placeholder */}
        <Card className="col-span-2 bg-gradient-card border-ai-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-ai-primary" />
              Email Response Performance
            </CardTitle>
            <CardDescription>
              Track your AI-assisted email response efficiency over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg border-2 border-dashed border-ai-primary/30">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-2 text-ai-primary/50" />
                <p>Performance Chart</p>
                <p className="text-sm">Real-time analytics coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-card border-ai-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-ai-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription>Manage your email workflow efficiently</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full bg-gradient-primary hover:opacity-90 text-white" size="sm">
              Connect Gmail Account
            </Button>
            <Button variant="outline" className="w-full border-ai-primary/20 hover:bg-ai-primary/5" size="sm">
              View Pending Emails
            </Button>
            <Button variant="outline" className="w-full border-ai-primary/20 hover:bg-ai-primary/5" size="sm">
              Generate AI Responses
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Additional Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-gradient-card border-ai-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-ai-primary" />
              AI Performance Metrics
            </CardTitle>
            <CardDescription>AI assistance impact on productivity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Average Response Time</span>
                <span className="font-semibold text-ai-success">2.3 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">AI Accuracy Rate</span>
                <span className="font-semibold text-ai-success">94.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Customer Satisfaction</span>
                <span className="font-semibold text-ai-success">4.8/5</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-ai-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-priority-urgent" />
              Getting Started
            </CardTitle>
            <CardDescription>Complete your setup to unlock AI features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-ai-primary/10 border border-ai-primary/20 rounded-lg">
                <p className="text-sm font-medium">Connect your email account</p>
                <p className="text-xs text-muted-foreground mt-1">Enable Gmail integration to start managing emails</p>
              </div>
              <div className="p-3 bg-ai-secondary/10 border border-ai-secondary/20 rounded-lg">
                <p className="text-sm font-medium">Set up AI preferences</p>
                <p className="text-xs text-muted-foreground mt-1">Customize response templates and settings</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard