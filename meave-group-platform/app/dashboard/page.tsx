"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, Truck, Users, UserCheck, Car, DollarSign, TrendingUp, MapPin, Clock, Star, Package, Shield } from 'lucide-react'
import Link from "next/link"
import { DriverManagement } from "../components/driver-management"
import { TruckerManagement } from "../components/trucker-management"
import { CustomerPortal } from "../components/customer-portal"
import { LoadBoard } from "../components/load-board"
import { TuroRentalManagement } from "../components/turo-rental-management"
import { FinancialDashboard } from "../components/financial-dashboard"
import { AnalyticsDashboard } from "../components/analytics-dashboard"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const kpiData = [
    {
      title: "Active Trucks",
      value: "487",
      change: "+12%",
      icon: Truck,
      color: "text-blue-400"
    },
    {
      title: "Company Drivers",
      value: "342",
      change: "+5%",
      icon: UserCheck,
      color: "text-green-400"
    },
    {
      title: "Partner Truckers",
      value: "1,247",
      change: "+18%",
      icon: Users,
      color: "text-purple-400"
    },
    {
      title: "Rental Vehicles",
      value: "67",
      change: "+8%",
      icon: Car,
      color: "text-cyan-400"
    },
    {
      title: "Monthly Revenue",
      value: "$4.2M",
      change: "+15%",
      icon: DollarSign,
      color: "text-yellow-400"
    },
    {
      title: "Active Loads",
      value: "156",
      change: "+22%",
      icon: Package,
      color: "text-orange-400"
    },
    {
      title: "Safety Score",
      value: "99.8%",
      change: "+0.2%",
      icon: Shield,
      color: "text-emerald-400"
    },
    {
      title: "Customer Rating",
      value: "4.9/5",
      change: "+0.1",
      icon: Star,
      color: "text-pink-400"
    }
  ]

  const recentActivity = [
    { type: "Load Completed", description: "Houston to Dallas - Chemicals", time: "2 hours ago", status: "success" },
    { type: "New Trucker", description: "John Martinez joined network", time: "4 hours ago", status: "info" },
    { type: "Rental Booked", description: "Tesla Model S - 7 days", time: "6 hours ago", status: "success" },
    { type: "Maintenance Due", description: "Truck MEV-045 - Oil Change", time: "8 hours ago", status: "warning" },
    { type: "Payment Received", description: "$15,400 from ABC Logistics", time: "1 day ago", status: "success" }
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Meave Group LLC</span>
            </Link>
            <Badge variant="secondary" className="bg-slate-700 text-slate-300">
              Dashboard
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
              <MapPin className="w-4 h-4 mr-2" />
              Edinburg, TX
            </Button>
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" />
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-slate-800 border border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600">Overview</TabsTrigger>
            <TabsTrigger value="drivers" className="data-[state=active]:bg-blue-600">Drivers</TabsTrigger>
            <TabsTrigger value="truckers" className="data-[state=active]:bg-blue-600">Truckers</TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-blue-600">Customers</TabsTrigger>
            <TabsTrigger value="loads" className="data-[state=active]:bg-blue-600">Load Board</TabsTrigger>
            <TabsTrigger value="rentals" className="data-[state=active]:bg-blue-600">Rentals</TabsTrigger>
            <TabsTrigger value="financial" className="data-[state=active]:bg-blue-600">Financial</TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {kpiData.map((kpi, index) => (
                <Card key={index} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-400 text-sm">{kpi.title}</p>
                        <p className="text-2xl font-bold text-white">{kpi.value}</p>
                        <p className={`text-sm ${kpi.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {kpi.change} from last month
                        </p>
                      </div>
                      <kpi.icon className={`w-8 h-8 ${kpi.color}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Recent Activity</CardTitle>
                  <CardDescription className="text-slate-400">Latest updates across all divisions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-slate-700/50">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.status === 'success' ? 'bg-green-400' :
                          activity.status === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                        }`} />
                        <div className="flex-1">
                          <p className="text-white font-medium">{activity.type}</p>
                          <p className="text-slate-400 text-sm">{activity.description}</p>
                        </div>
                        <div className="text-slate-400 text-sm flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {activity.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                  <CardDescription className="text-slate-400">Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="bg-blue-600 hover:bg-blue-700 h-16 flex-col">
                      <Package className="w-6 h-6 mb-2" />
                      Post Load
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700 h-16 flex-col">
                      <UserCheck className="w-6 h-6 mb-2" />
                      Add Driver
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700 h-16 flex-col">
                      <Car className="w-6 h-6 mb-2" />
                      List Vehicle
                    </Button>
                    <Button className="bg-orange-600 hover:bg-orange-700 h-16 flex-col">
                      <BarChart3 className="w-6 h-6 mb-2" />
                      View Reports
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="drivers">
            <DriverManagement />
          </TabsContent>

          <TabsContent value="truckers">
            <TruckerManagement />
          </TabsContent>

          <TabsContent value="customers">
            <CustomerPortal />
          </TabsContent>

          <TabsContent value="loads">
            <LoadBoard />
          </TabsContent>

          <TabsContent value="rentals">
            <TuroRentalManagement />
          </TabsContent>

          <TabsContent value="financial">
            <FinancialDashboard />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
