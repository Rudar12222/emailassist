import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Brain, 
  Mail, 
  Zap, 
  Shield, 
  BarChart3, 
  MessageSquare,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  Globe
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Landing = () => {
  const { signInWithGoogle } = useAuth();
  const { toast } = useToast();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      setIsSigningIn(true);
      await signInWithGoogle();
    } catch (error) {
      toast({
        title: "Sign-in failed",
        description: "There was an error signing in with Google. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced sentiment analysis and priority detection for every email"
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "Generate context-aware, professional responses in seconds"
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Comprehensive insights into your email patterns and productivity"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and privacy protection for your data"
    }
  ];

  const stats = [
    { value: "99.9%", label: "Uptime" },
    { value: "10M+", label: "Emails Processed" },
    { value: "50K+", label: "Happy Users" },
    { value: "2.5x", label: "Faster Responses" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-ai-primary/5">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-ai-primary to-ai-secondary bg-clip-text text-transparent">
                AI Email Assistant
              </span>
            </div>
            <Button 
              onClick={handleGoogleSignIn} 
              disabled={isSigningIn}
              className="bg-gradient-primary hover:opacity-90 text-white border-0"
            >
              {isSigningIn ? "Signing in..." : "Get Started"}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-primary rounded-2xl shadow-glow">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-ai-primary to-ai-secondary bg-clip-text text-transparent leading-tight">
            Transform Your Email
            <br />
            <span className="text-ai-primary">With AI Intelligence</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the future of email management with AI-powered sentiment analysis, 
            smart prioritization, and instant response generation. Handle support emails 
            effortlessly and boost your productivity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="bg-gradient-primary hover:opacity-90 text-white text-lg px-8 py-4 h-auto border-0 shadow-lg"
            >
              <Globe className="mr-2 w-5 h-5" />
              {isSigningIn ? "Connecting..." : "Sign in with Google"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 h-auto border-ai-primary/20 hover:bg-ai-primary/5"
            >
              <MessageSquare className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-ai-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Why Choose Our <span className="text-ai-primary">AI Assistant?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powered by cutting-edge AI technology to revolutionize how you handle email communications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple. <span className="text-ai-primary">Powerful.</span> Intelligent.
          </h2>
          <p className="text-xl text-muted-foreground">Get started in just 3 easy steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-glow">
              1
            </div>
            <h3 className="text-xl font-semibold mb-4">Connect Your Email</h3>
            <p className="text-muted-foreground">
              Securely connect your Gmail account with OAuth authentication. 
              We only access emails you give permission for.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-glow">
              2
            </div>
            <h3 className="text-xl font-semibold mb-4">AI Analysis</h3>
            <p className="text-muted-foreground">
              Our AI automatically analyzes sentiment, priority, and context of 
              incoming support emails in real-time.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-glow">
              3
            </div>
            <h3 className="text-xl font-semibold mb-4">Smart Responses</h3>
            <p className="text-muted-foreground">
              Generate professional, context-aware responses instantly. 
              Review, edit, and send with one click.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <Card className="bg-gradient-primary border-0 text-white text-center p-12 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-4xl font-bold mb-4">
              Ready to Transform Your Email Workflow?
            </CardTitle>
            <CardDescription className="text-white/90 text-xl mb-8">
              Join thousands of professionals who've already revolutionized their email management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              size="lg"
              variant="secondary"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="bg-white text-ai-primary hover:bg-white/90 text-lg px-8 py-4 h-auto font-semibold"
            >
              <Users className="mr-2 w-5 h-5" />
              {isSigningIn ? "Getting Started..." : "Start Free Today"}
            </Button>
            <div className="flex items-center justify-center mt-6 space-x-4 text-white/80">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                <span className="text-sm">No credit card required</span>
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-2 fill-current" />
                <span className="text-sm">5-star rated</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-6">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 AI Email Assistant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;