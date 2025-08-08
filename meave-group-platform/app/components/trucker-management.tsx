"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Search, Plus, MapPin, Star, Shield, DollarSign, Truck, Phone, Mail, Award, TrendingUp, Clock, Package } from 'lucide-react'

export function TruckerManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const truckers = [
    {
      id: "TRK-001",
      name: "Carlos Mendoza",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "Owner - Peterbilt 389",
      status: "active",
      location: "Phoenix, AZ",
      rating: 4.9,
      safetyScore: 97,
      cdlClass: "Class A",
      phone: "(555) 987-6543",
      email: "carlos.mendoza@gmail.com",
      currentLoad: "Steel Coils to Denver",
      completedLoads: 892,
      earnings: "$8,450",
      onTimeDelivery: 98.5,
      joinDate: "2022-03-15",
      specializations: ["Flatbed", "Heavy Haul"]
    },
    {
      id: "TRK-002",
      name: "Jennifer Williams",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "Owner - Kenworth W900",
      status: "active",
      location: "Atlanta, GA",
      rating: 4.8,
      safetyScore: 95,
      cdlClass: "Class A",
      phone: "(555) 876-5432",
      email: "jennifer.williams@gmail.com",
      currentLoad: "Electronics to Miami",
      completedLoads: 1456,
      earnings: "$12,200",
      onTimeDelivery: 97.8,
      joinDate: "2021-08-22",
      specializations: ["Dry Van", "Refrigerated"]
    },
    {
      id: "TRK-003",
      name: "Robert Thompson",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "Owner - Freightliner Classic",
      status: "available",
      location: "Chicago, IL",
      rating: 4.7,
      safetyScore: 93,
      cdlClass: "Class A",
      phone: "(555) 765-4321",
      email: "robert.thompson@gmail.com",
      currentLoad: "Available for Load",
      completedLoads: 2134,
      earnings: "$15,800",
      onTimeDelivery: 96.2,
      joinDate: "2020-11-10",
      specializations: ["Tanker", "Hazmat"]
    },
    {
      id: "TRK-004",
      name: "Maria Garcia",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "Owner - Mack Anthem",
      status: "active",
      location: "Los Angeles, CA",
      rating: 5.0,
      safetyScore: 99,
      cdlClass: "Class A",
      phone: "(555) 654-3210",
      email: "maria.garcia@gmail.com",
      currentLoad: "Produce to Seattle",
      completedLoads: 987,
      earnings: "$9,750",
      onTimeDelivery: 99.1,
      joinDate: "2022-01-05",
      specializations: ["Refrigerated", "Produce"]
    }
  ]

  const filteredTruckers = truckers.filter(trucker =>
    trucker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trucker.truck.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trucker.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-600'
      case 'available': return 'bg-blue-600'
      case 'maintenance': return 'bg-yellow-600'
      case 'offline': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Independent Trucker Network</h2>
          <p className="text-slate-400">Manage owner-operators and contractor relationships</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Invite Trucker
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search truckers, equipment, or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                All Status
              </Button>
              <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                Available
              </Button>
              <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                Top Rated
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trucker Cards */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredTruckers.map((trucker) => (
          <Card key={trucker.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={trucker.photo || "/placeholder.svg"} alt={trucker.name} />
                    <AvatarFallback className="bg-purple-600 text-white">
                      {trucker.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-white">{trucker.name}</CardTitle>
                    <CardDescription className="text-slate-400">{trucker.id}</CardDescription>
                  </div>
                </div>
                <Badge className={`${getStatusColor(trucker.status)} text-white`}>
                  {trucker.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Truck and Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-300 text-sm">{trucker.truck}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-green-400" />
                  <span className="text-slate-300 text-sm">{trucker.location}</span>
                </div>
              </div>

              {/* CDL and Specializations */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                  {trucker.cdlClass}
                </Badge>
                {trucker.specializations.map((spec, index) => (
                  <Badge key={index} variant="outline" className="border-purple-600 text-purple-400">
                    {spec}
                  </Badge>
                ))}
              </div>

              {/* Current Load */}
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Current Status</span>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 font-semibold">{trucker.earnings}</span>
                    <span className="text-slate-400 text-sm">this month</span>
                  </div>
                </div>
                <p className="text-white font-medium">{trucker.currentLoad}</p>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-white font-semibold">{trucker.rating}</span>
                  </div>
                  <p className="text-slate-400 text-xs">Rating</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Shield className="w-4 h-4 text-green-400 mr-1" />
                    <span className="text-white font-semibold">{trucker.safetyScore}%</span>
                  </div>
                  <p className="text-slate-400 text-xs">Safety</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Clock className="w-4 h-4 text-blue-400 mr-1" />
                    <span className="text-white font-semibold">{trucker.onTimeDelivery}%</span>
                  </div>
                  <p className="text-slate-400 text-xs">On-Time</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Package className="w-4 h-4 text-cyan-400 mr-1" />
                    <span className="text-white font-semibold">{trucker.completedLoads}</span>
                  </div>
                  <p className="text-slate-400 text-xs">Loads</p>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Performance Score</span>
                    <span className="text-white">{Math.round((trucker.rating * 20 + trucker.safetyScore + trucker.onTimeDelivery) / 3)}%</span>
                  </div>
                  <Progress value={Math.round((trucker.rating * 20 + trucker.safetyScore + trucker.onTimeDelivery) / 3)} className="h-2" />
                </div>
              </div>

              {/* Contact and Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Mail className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Award className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white">
                    Assign Load
                  </Button>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    View Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leaderboard */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Award className="w-5 h-5 mr-2 text-yellow-400" />
            Top Performers This Month
          </CardTitle>
          <CardDescription className="text-slate-400">
            Highest rated independent truckers in the network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {truckers
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 3)
              .map((trucker, index) => (
                <div key={trucker.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-600' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                    }`}>
                      {index + 1}
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={trucker.photo || "/placeholder.svg"} alt={trucker.name} />
                      <AvatarFallback className="bg-purple-600 text-white">
                        {trucker.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-white font-medium">{trucker.name}</p>
                      <p className="text-slate-400 text-sm">{trucker.completedLoads} loads completed</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-semibold">{trucker.rating}</span>
                    </div>
                    <p className="text-green-400 text-sm">{trucker.earnings}</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">1,247</div>
            <div className="text-slate-400 text-sm">Active Truckers</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-400">$2.1M</div>
            <div className="text-slate-400 text-sm">Monthly Earnings</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">4.8</div>
            <div className="text-slate-400 text-sm">Avg Rating</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">97.5%</div>
            <div className="text-slate-400 text-sm">On-Time Rate</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
