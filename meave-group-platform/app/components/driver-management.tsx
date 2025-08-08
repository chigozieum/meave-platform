"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Search, Plus, MapPin, Star, Shield, Clock, Truck, Phone, Mail, Calendar, Award } from 'lucide-react'

export function DriverManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const drivers = [
    {
      id: "DRV-001",
      name: "John Martinez",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "MEV-001 - Peterbilt 579",
      status: "active",
      location: "Houston, TX",
      rating: 4.9,
      safetyScore: 98,
      experience: "8 years",
      phone: "(555) 123-4567",
      email: "john.martinez@meavegroup.com",
      currentLoad: "Chemicals to Dallas",
      completedLoads: 1247,
      onTimeDelivery: 99.2,
      lastMaintenance: "2024-01-15"
    },
    {
      id: "DRV-002",
      name: "Sarah Johnson",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "MEV-002 - Freightliner Cascadia",
      status: "active",
      location: "San Antonio, TX",
      rating: 4.8,
      safetyScore: 96,
      experience: "12 years",
      phone: "(555) 234-5678",
      email: "sarah.johnson@meavegroup.com",
      currentLoad: "Electronics to Austin",
      completedLoads: 2156,
      onTimeDelivery: 98.8,
      lastMaintenance: "2024-01-20"
    },
    {
      id: "DRV-003",
      name: "Mike Rodriguez",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "MEV-003 - Kenworth T680",
      status: "maintenance",
      location: "Edinburg, TX",
      rating: 4.7,
      safetyScore: 94,
      experience: "5 years",
      phone: "(555) 345-6789",
      email: "mike.rodriguez@meavegroup.com",
      currentLoad: "Scheduled Maintenance",
      completedLoads: 892,
      onTimeDelivery: 97.5,
      lastMaintenance: "2024-01-25"
    },
    {
      id: "DRV-004",
      name: "Lisa Chen",
      photo: "/placeholder.svg?height=40&width=40",
      truck: "MEV-004 - Volvo VNL",
      status: "active",
      location: "Dallas, TX",
      rating: 5.0,
      safetyScore: 100,
      experience: "15 years",
      phone: "(555) 456-7890",
      email: "lisa.chen@meavegroup.com",
      currentLoad: "Machinery to Phoenix",
      completedLoads: 3421,
      onTimeDelivery: 99.8,
      lastMaintenance: "2024-01-10"
    }
  ]

  const filteredDrivers = drivers.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.truck.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-600'
      case 'maintenance': return 'bg-yellow-600'
      case 'idle': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Driver Management</h2>
          <p className="text-slate-400">Manage company drivers and fleet assignments</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Driver
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search drivers, trucks, or locations..."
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
                Active Only
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Cards */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredDrivers.map((driver) => (
          <Card key={driver.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={driver.photo || "/placeholder.svg"} alt={driver.name} />
                    <AvatarFallback className="bg-blue-600 text-white">
                      {driver.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-white">{driver.name}</CardTitle>
                    <CardDescription className="text-slate-400">{driver.id}</CardDescription>
                  </div>
                </div>
                <Badge className={`${getStatusColor(driver.status)} text-white`}>
                  {driver.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Truck and Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300 text-sm">{driver.truck}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-green-400" />
                  <span className="text-slate-300 text-sm">{driver.location}</span>
                </div>
              </div>

              {/* Current Load */}
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Current Load</span>
                  <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                    {driver.completedLoads} completed
                  </Badge>
                </div>
                <p className="text-white font-medium">{driver.currentLoad}</p>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-white font-semibold">{driver.rating}</span>
                  </div>
                  <p className="text-slate-400 text-xs">Rating</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Shield className="w-4 h-4 text-green-400 mr-1" />
                    <span className="text-white font-semibold">{driver.safetyScore}%</span>
                  </div>
                  <p className="text-slate-400 text-xs">Safety</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Clock className="w-4 h-4 text-blue-400 mr-1" />
                    <span className="text-white font-semibold">{driver.onTimeDelivery}%</span>
                  </div>
                  <p className="text-slate-400 text-xs">On-Time</p>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Safety Score</span>
                    <span className="text-white">{driver.safetyScore}%</span>
                  </div>
                  <Progress value={driver.safetyScore} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">On-Time Delivery</span>
                    <span className="text-white">{driver.onTimeDelivery}%</span>
                  </div>
                  <Progress value={driver.onTimeDelivery} className="h-2" />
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
                    <MapPin className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-400">342</div>
            <div className="text-slate-400 text-sm">Active Drivers</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">487</div>
            <div className="text-slate-400 text-sm">Fleet Vehicles</div>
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
            <div className="text-2xl font-bold text-purple-400">98.2%</div>
            <div className="text-slate-400 text-sm">Safety Score</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
