"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3, Calendar, Download, FileText, CreditCard, Wallet, Target } from 'lucide-react'

export function FinancialDashboard() {
  const [timeRange, setTimeRange] = useState("month")

  const financialMetrics = {
    totalRevenue: {
      current: 4200000,
      previous: 3850000,
      change: 9.1
    },
    netProfit: {
      current: 630000,
      previous: 577500,
      change: 9.1
    },
    operatingExpenses: {
      current: 3570000,
      previous: 3272500,
      change: 9.1
    },
    cashFlow: {
      current: 850000,
      previous: 720000,
      change: 18.1
    }
  }

  const revenueByDivision = [
    { name: "Freight & Logistics", revenue: 2520000, percentage: 60, color: "bg-blue-600" },
    { name: "Luxury Rentals", revenue: 1008000, percentage: 24, color: "bg-cyan-600" },
    { name: "Trucker Network", revenue: 672000, percentage: 16, color: "bg-purple-600" }
  ]

  const monthlyData = [
    { month: "Jan", revenue: 3800000, expenses: 3200000, profit: 600000 },
    { month: "Feb", revenue: 4200000, expenses: 3570000, profit: 630000 },
    { month: "Mar", revenue: 4100000, expenses: 3485000, profit: 615000 },
    { month: "Apr", revenue: 4350000, expenses: 3697500, profit: 652500 },
    { month: "May", revenue: 4500000, expenses: 3825000, profit: 675000 },
    { month: "Jun", revenue: 4200000, expenses: 3570000, profit: 630000 }
  ]

  const expenses = [
    { category: "Fuel & Maintenance", amount: 1428000, percentage: 40, color: "bg-red-500" },
    { category: "Driver Salaries", amount: 1071000, percentage: 30, color: "bg-orange-500" },
    { category: "Insurance", amount: 357000, percentage: 10, color: "bg-yellow-500" },
    { category: "Equipment Lease", amount: 357000, percentage: 10, color: "bg-green-500" },
    { category: "Operations", amount: 357000, percentage: 10, color: "bg-blue-500" }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Financial Dashboard</h2>
          <p className="text-slate-400">Revenue tracking and financial analytics</p>
        </div>
        <div className="flex items-center space-x-4">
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
          <Button className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(financialMetrics.totalRevenue.current)}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">{formatPercentage(financialMetrics.totalRevenue.change)}</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Net Profit</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(financialMetrics.netProfit.current)}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">{formatPercentage(financialMetrics.netProfit.change)}</span>
                </div>
              </div>
              <Target className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Operating Expenses</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(financialMetrics.operatingExpenses.current)}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 text-sm">{formatPercentage(financialMetrics.operatingExpenses.change)}</span>
                </div>
              </div>
              <CreditCard className="w-8 h-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Cash Flow</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(financialMetrics.cashFlow.current)}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">{formatPercentage(financialMetrics.cashFlow.change)}</span>
                </div>
              </div>
              <Wallet className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue by Division */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-blue-400" />
              Revenue by Division
            </CardTitle>
            <CardDescription className="text-slate-400">
              Breakdown of revenue across business units
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {revenueByDivision.map((division, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{division.name}</span>
                  <div className="text-right">
                    <span className="text-white font-semibold">{formatCurrency(division.revenue)}</span>
                    <span className="text-slate-400 text-sm ml-2">({division.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`${division.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${division.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-orange-400" />
              Expense Breakdown
            </CardTitle>
            <CardDescription className="text-slate-400">
              Operating expenses by category
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {expenses.map((expense, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{expense.category}</span>
                  <div className="text-right">
                    <span className="text-white font-semibold">{formatCurrency(expense.amount)}</span>
                    <span className="text-slate-400 text-sm ml-2">({expense.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`${expense.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${expense.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Monthly Performance */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-green-400" />
            Monthly Performance
          </CardTitle>
          <CardDescription className="text-slate-400">
            Revenue, expenses, and profit trends over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {monthlyData.map((month, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-semibold">{month.month} 2024</h4>
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-green-600 text-white">
                      Profit: {formatCurrency(month.profit)}
                    </Badge>
                    <Badge variant="outline" className="border-slate-600 text-slate-300">
                      Margin: {((month.profit / month.revenue) * 100).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400">Revenue</p>
                    <p className="text-green-400 font-semibold">{formatCurrency(month.revenue)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Expenses</p>
                    <p className="text-red-400 font-semibold">{formatCurrency(month.expenses)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Net Profit</p>
                    <p className="text-blue-400 font-semibold">{formatCurrency(month.profit)}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(month.profit / month.revenue) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Financial Reports */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="w-5 h-5 mr-2 text-cyan-400" />
            Financial Reports
          </CardTitle>
          <CardDescription className="text-slate-400">
            Generate and download financial statements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="border-slate-600 hover:bg-slate-700 h-16 flex-col">
              <FileText className="w-6 h-6 mb-2 text-blue-400" />
              <span>P&L Statement</span>
            </Button>
            <Button variant="outline" className="border-slate-600 hover:bg-slate-700 h-16 flex-col">
              <BarChart3 className="w-6 h-6 mb-2 text-green-400" />
              <span>Cash Flow Report</span>
            </Button>
            <Button variant="outline" className="border-slate-600 hover:bg-slate-700 h-16 flex-col">
              <PieChart className="w-6 h-6 mb-2 text-purple-400" />
              <span>Balance Sheet</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
