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
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-mesh"></div>
      <div className="fixed inset-0 bg-gradient-hero opacity-20 animate-pulse-slow"></div>
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/20 bg-background/40 backdrop-blur-2xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 animate-fade-in">
              <div className="w-10 h-10 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow animate-glow">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AI Email Magic
              </span>
            </div>
            <Button 
              onClick={handleGoogleSignIn} 
              disabled={isSigningIn}
              className="bg-gradient-primary hover:scale-105 transition-all duration-300 text-white border-0 shadow-glow hover:shadow-glow-lg"
            >
              {isSigningIn ? "Connecting..." : "✨ Get Started"}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative container mx-auto px-6 py-32">
        <div className="text-center max-w-6xl mx-auto">
          <div className="flex justify-center mb-8 animate-float">
            <div className="p-6 bg-gradient-primary rounded-3xl shadow-glow-lg animate-glow">
              <Brain className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black mb-8 bg-gradient-hero bg-clip-text text-transparent leading-none animate-slide-up">
            Email Magic
            <br />
            <span className="bg-gradient-secondary bg-clip-text text-transparent">Powered by AI</span>
          </h1>
          
          <p className="text-2xl text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            🚀 Transform your Gmail into an AI-powered productivity machine. 
            Get instant sentiment analysis, smart responses, and never miss 
            an important email again.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button
              size="lg"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="bg-gradient-primary hover:scale-110 transition-all duration-300 text-white text-xl px-12 py-6 h-auto border-0 shadow-glow-lg hover:shadow-xl rounded-2xl font-bold"
            >
              <Globe className="mr-3 w-6 h-6" />
              {isSigningIn ? "🔮 Connecting..." : "🎯 Connect Gmail"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-xl px-12 py-6 h-auto border-2 border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300 rounded-2xl font-semibold"
            >
              <MessageSquare className="mr-3 w-6 h-6" />
              ▶️ Watch Demo
            </Button>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-110 transition-all duration-300">
                <div className="p-6 bg-gradient-card rounded-3xl border border-primary/20 shadow-card hover:shadow-glow transition-all duration-300">
                  <div className="text-4xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative container mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black mb-6 bg-gradient-secondary bg-clip-text text-transparent">
            Supercharge Your 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Email Game</span>
          </h2>
          <p className="text-2xl text-foreground/70 max-w-3xl mx-auto">
            🔥 Experience the most advanced email AI on the planet
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group bg-gradient-card border border-primary/20 hover:border-primary/50 hover:shadow-glow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-2 rounded-3xl overflow-hidden">
              <CardHeader className="text-center pb-6 pt-8">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-glow">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-8">
                <CardDescription className="text-center leading-relaxed text-foreground/70">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="relative container mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black mb-6">
            Simple. <span className="bg-gradient-primary bg-clip-text text-transparent">Powerful.</span> 
            <span className="bg-gradient-secondary bg-clip-text text-transparent"> Magical.</span>
          </h2>
          <p className="text-2xl text-foreground/70">🪄 Transform your inbox in 3 magical steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center group">
            <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8 text-white text-3xl font-black shadow-glow-lg group-hover:scale-110 transition-all duration-300 animate-float">
              1
            </div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              🔗 Connect Gmail
            </h3>
            <p className="text-lg text-foreground/70 leading-relaxed">
              One-click secure connection with Google OAuth. We request permission to read 
              and analyze your emails with bank-level security.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-24 h-24 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-8 text-white text-3xl font-black shadow-glow-lg group-hover:scale-110 transition-all duration-300 animate-float" style={{animationDelay: '0.5s'}}>
              2
            </div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-secondary bg-clip-text text-transparent">
              🧠 AI Analysis
            </h3>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Our advanced AI instantly analyzes sentiment, urgency, and context. 
              Every email gets smart categorization and priority scoring.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-24 h-24 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-8 text-white text-3xl font-black shadow-glow-lg group-hover:scale-110 transition-all duration-300 animate-float" style={{animationDelay: '1s'}}>
              3
            </div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-success bg-clip-text text-transparent">
              ⚡ Smart Responses
            </h3>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Generate perfect, context-aware responses in seconds. 
              Edit, customize, and send professional replies effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative container mx-auto px-6 py-32">
        <Card className="bg-gradient-hero border-2 border-primary/30 text-white text-center p-16 shadow-glow-lg rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-mesh opacity-30"></div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-6xl font-black mb-8 text-white">
              🚀 Ready to Go Viral with AI?
            </CardTitle>
            <CardDescription className="text-white/90 text-2xl mb-12 max-w-3xl mx-auto">
              Join the email revolution! Thousands of professionals are already crushing their inbox game
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10">
            <Button
              size="lg"
              variant="secondary"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="bg-white text-primary hover:bg-white/90 hover:scale-110 transition-all duration-300 text-2xl px-16 py-8 h-auto font-black rounded-2xl shadow-xl"
            >
              <Users className="mr-3 w-8 h-8" />
              {isSigningIn ? "🔮 Connecting..." : "🎯 Start Your Journey"}
            </Button>
            <div className="flex items-center justify-center mt-8 space-x-8 text-white/90">
              <div className="flex items-center text-lg">
                <CheckCircle className="w-6 h-6 mr-3" />
                <span className="font-semibold">💯 Free Forever</span>
              </div>
              <div className="flex items-center text-lg">
                <Star className="w-6 h-6 mr-3 fill-current" />
                <span className="font-semibold">⭐ 5-Star Magic</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-primary/20 py-12 bg-gradient-card">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AI Email Magic
              </span>
            </div>
            <p className="text-foreground/60 font-medium">
              ✨ &copy; 2024 AI Email Magic. Crafted with 💜 for email wizards worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;