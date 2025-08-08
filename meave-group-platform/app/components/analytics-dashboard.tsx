"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingUp, TrendingDown, Users, Truck, MapPin, Clock, Star, Target, Activity, Zap, Award } from 'lucide-react'

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("month")
  const [division, setDivision] = useState("all")

  const kpiMetrics = [
    {
      title: "Fleet Utilization",
      value: "87.3%",
      change: "+5.2%",
      target: "85%",
      status: "above",
      icon: Truck,
      color: "text-blue-400"
    },
    {
      title: "On-Time Delivery",
      value: "98.7%",
      change: "+1.1%",
      target: "95%",
      status: "above",
      icon: Clock,
      color: "text-green-400"
    },
    {
      title: "Customer Satisfaction",
      value: "4.8/5",
      change: "+0.2",
      target: "4.5",
      status: "above",
      icon: Star,
      color: "text-yellow-400"
    },
    {
      title: "Safety Score",
      value: "99.2%",
      change: "+0.5%",
      target: "98%",
      status: "above",
      icon: Award,
      color: "text-purple-400"
    }
  ]

  const operationalMetrics = [
    { metric: "Average Load Time", value: "2.3 hrs", benchmark: "2.5 hrs", performance: 108 },
    { metric: "Fuel Efficiency", value: "6.8 MPG", benchmark: "6.5 MPG", performance: 105 },
    { metric: "Driver Retention", value: "94.2%", benchmark: "85%", performance: 111 },
    { metric: "Equipment Uptime", value: "97.8%", benchmark: "95%", performance: 103 },
    { metric: "Cost per Mile", value: "$1.85", benchmark: "$2.00", performance: 108 },
    { metric: "Revenue per Truck", value: "$12,450", benchmark: "$11,000", performance: 113 }
  ]

  const marketAnalysis = [
    {
      route: "TX → CA",
      demand: "High",
      avgRate: "$2.95/mi",
      volume: "1,247 loads",
      trend: "up",
      change: "+12%"
    },
    {
      route: "TX → FL",
      demand: "Medium",
      avgRate: "$2.45/mi",
      volume: "892 loads",
      trend: "up",
      change: "+8%"
    },
    {
      route: "TX → CO",
      demand: "High",
      avgRate: "$2.75/mi",
      volume: "1,089 loads",
      trend: "up",
      change: "+15%"
    },
    {
      route: "TX → AZ",
      demand: "Medium",
      avgRate: "$2.35/mi",
      volume: "756 loads",
      trend: "down",
      change: "-3%"
    }
  ]

  const customerInsights = [
    {
      segment: "Enterprise",
      count: 45,
      revenue: "$2.1M",
      growth: "+18%",
      retention: "96%",
      satisfaction: 4.9
    },
    {
      segment: "Corporate",
      count: 128,
      revenue: "$1.4M",
      growth: "+12%",
      retention: "89%",
      satisfaction: 4.7
    },
    {
      segment: "SMB",
      count: 234,
      revenue: "$0.8M",
      growth: "+8%",
      retention: "82%",
      satisfaction: 4.5
    }
  ]

  const getPerformanceColor = (performance: number) => {
    if (performance >= 110) return "text-green-400"
    if (performance >= 100) return "text-blue-400"
    if (performance >= 90) return "text-yellow-400"
    return "text-red-400"
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? TrendingUp : TrendingDown
  }

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-400" : "text-red-400"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Analytics Dashboard</h2>
          <p className="text-slate-400">Business intelligence and performance metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={division} onValueChange={setDivision}>
            <SelectTrigger className="bg-slate-700 border-slate-600 text-white w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="all">All Divisions</SelectItem>
              <SelectItem value="freight">Freight & Logistics</SelectItem>
              <SelectItem value="rentals">Luxury Rentals</SelectItem>
              <SelectItem value="truckers">Trucker Network</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="bg-slate-700 border-slate-600 text-white w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiMetrics.map((kpi, index) => (
          <Card key={index} className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <kpi.icon className={`w-8 h-8 ${kpi.color}`} />
                <Badge className={`${kpi.status === 'above' ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                  {kpi.status === 'above' ? 'Above Target' : 'Below Target'}
                </Badge>
              </div>
              <div>
                <p className="text-slate-400 text-sm">{kpi.title}</p>
                <p className="text-2xl font-bold text-white">{kpi.value}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-sm ${kpi.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {kpi.change} vs target
                  </span>
                  <span className="text-slate-400 text-sm">Target: {kpi.target}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Operational Excellence */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-400" />
            Operational Excellence
          </CardTitle>
          <CardDescription className="text-slate-400">
            Performance metrics vs industry benchmarks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operationalMetrics.map((metric, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-white font-medium">{metric.metric}</h4>
                  <Badge variant="outline" className={`border-slate-600 ${getPerformanceColor(metric.performance)}`}>
                    {metric.performance}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Current:</span>
                    <span className="text-white font-semibold">{metric.value}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Benchmark:</span>
                    <span className="text-slate-400">{metric.benchmark}</span>
                  </div>
                  <Progress value={metric.performance} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Market Analysis */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-green-400" />
            Market Analysis
          </CardTitle>
          <CardDescription className="text-slate-400">
            Hot lanes and market trends
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketAnalysis.map((route, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{route.route}</h4>
                    <div className="flex items-center space-x-4 text-sm">
                      <Badge className={`${route.demand === 'High' ? 'bg-red-600' : 'bg-yellow-600'} text-white`}>
                        {route.demand} Demand
                      </Badge>
                      <span className="text-slate-400">{route.volume}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold text-lg">{route.avgRate}</p>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(route.trend) === TrendingUp ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-sm ${getTrendColor(route.trend)}`}>
                      {route.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Insights */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="w-5 h-5 mr-2 text-purple-400" />
            Customer Insights
          </CardTitle>
          <CardDescription className="text-slate-400">
            Customer segmentation and performance analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {customerInsights.map((segment, index) => (
              <div key={index} className="p-6 bg-slate-700/50 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-semibold text-lg">{segment.segment}</h4>
                  <Badge className="bg-purple-600 text-white">
                    {segment.count} customers
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Revenue:</span>
                    <span className="text-green-400 font-semibold">{segment.revenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Growth:</span>
                    <span className="text-blue-400 font-semibold">{segment.growth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Retention:</span>
                    <span className="text-white font-semibold">{segment.retention}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Satisfaction:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-semibold">{segment.satisfaction}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">87.3%</div>
            <div className="text-slate-400 text-sm">Overall Efficiency</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-400">+15.2%</div>
            <div className="text-slate-400 text-sm">YoY Growth</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">4.8/5</div>
            <div className="text-slate-400 text-sm">Customer Rating</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">99.2%</div>
            <div className="text-slate-400 text-sm">Safety Score</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
