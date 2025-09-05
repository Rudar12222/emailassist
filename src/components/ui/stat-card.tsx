import { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  trend?: string
  description?: string
  className?: string
  variant?: "default" | "primary" | "success" | "warning" | "danger"
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  trend,
  description,
  className,
  variant = "default" 
}: StatCardProps) {
  const variantStyles = {
    default: "bg-gradient-card border-primary/20 hover:border-primary/40",
    primary: "bg-gradient-primary border-primary shadow-glow",
    success: "bg-gradient-success border-ai-success shadow-glow",
    warning: "bg-gradient-warning border-ai-warning shadow-glow",
    danger: "bg-gradient-danger border-ai-danger shadow-glow"
  }

  return (
    <Card className={cn(
      "shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-105 rounded-2xl border-2 group overflow-hidden",
      variantStyles[variant], 
      className
    )}>
      <CardContent className="p-6 relative">
        {/* Animated background effect */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
        
        <div className="relative z-10 flex items-start justify-between">
          <div className="space-y-2">
            <p className={cn(
              "text-sm font-semibold tracking-wide",
              variant === "default" ? "text-foreground/70" : "text-white/90"
            )}>
              {title}
            </p>
            <p className={cn(
              "text-4xl font-black tracking-tight",
              variant === "default" ? "bg-gradient-primary bg-clip-text text-transparent" : "text-white"
            )}>
              {value}
            </p>
            {trend && (
              <p className={cn(
                "text-sm font-medium flex items-center gap-1.5",
                variant === "default" ? "text-ai-success" : "text-white/80"
              )}>
                <span className="text-lg">📈</span>
                {trend}
              </p>
            )}
            {description && (
              <p className={cn(
                "text-xs",
                variant === "default" ? "text-foreground/60" : "text-white/70"
              )}>
                {description}
              </p>
            )}
          </div>
          {icon && (
            <div className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110",
              variant === "default" 
                ? "bg-gradient-primary/20 text-primary" 
                : "bg-white/20 text-white shadow-glow"
            )}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}