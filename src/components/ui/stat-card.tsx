import { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  trend?: {
    value: string
    isPositive: boolean
  }
  className?: string
  variant?: "default" | "primary" | "success" | "warning" | "danger"
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  trend, 
  className,
  variant = "default" 
}: StatCardProps) {
  const variantStyles = {
    default: "bg-gradient-card border-border",
    primary: "bg-gradient-primary border-ai-primary shadow-glow",
    success: "bg-gradient-success border-ai-success",
    warning: "bg-gradient-warning border-ai-warning",
    danger: "bg-gradient-danger border-ai-danger"
  }

  return (
    <Card className={cn("shadow-card transition-smooth hover:shadow-lg", variantStyles[variant], className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className={cn(
              "text-sm font-medium",
              variant === "default" ? "text-muted-foreground" : "text-white/80"
            )}>
              {title}
            </p>
            <p className={cn(
              "text-3xl font-bold mt-1",
              variant === "default" ? "text-foreground" : "text-white"
            )}>
              {value}
            </p>
            {trend && (
              <p className={cn(
                "text-sm mt-2 flex items-center gap-1",
                trend.isPositive 
                  ? variant === "default" ? "text-ai-success" : "text-white/90"
                  : variant === "default" ? "text-ai-danger" : "text-white/90"
              )}>
                <span>{trend.isPositive ? "↗" : "↘"}</span>
                {trend.value}
              </p>
            )}
          </div>
          {icon && (
            <div className={cn(
              "flex h-12 w-12 items-center justify-center rounded-lg",
              variant === "default" ? "bg-muted" : "bg-white/20"
            )}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}