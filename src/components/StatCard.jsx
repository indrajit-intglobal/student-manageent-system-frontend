import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function StatCard({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  trendValue,
  className 
}) {
  const isPositiveTrend = trend === 'up'
  
  return (
    <Card className={cn("transition-all duration-200 hover:shadow-lg", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">
            {description}
          </p>
        )}
        {trend && trendValue && (
          <div className={cn(
            "flex items-center text-xs mt-2",
            isPositiveTrend ? "text-green-600" : "text-red-600"
          )}>
            <span className={cn(
              "inline-block w-0 h-0 mr-1",
              isPositiveTrend 
                ? "border-l-2 border-r-2 border-b-2 border-transparent border-b-green-600"
                : "border-l-2 border-r-2 border-t-2 border-transparent border-t-red-600"
            )} />
            {trendValue}% from last month
          </div>
        )}
      </CardContent>
    </Card>
  )
}

