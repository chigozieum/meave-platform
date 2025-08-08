"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Search, Plus, Car, Star, DollarSign, Calendar, MapPin, Settings, TrendingUp, Users, Clock, Fuel } from 'lucide-react'

export function TuroRentalManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const vehicles = [
    {
      id: "MEV-R001",
      make: "Tesla",
      model: "Model S Plaid",
      year: 2024,
      category: "luxury",
      image: "/placeholder.svg?height=200&width=300",
      dailyRate: 299,
      weeklyRate: 1799,
      monthlyRate: 6999,
      status: "available",
      location: "Edinburg, TX",
      rating: 4.9,
      totalTrips: 87,
      revenue: "$25,430",
      utilization: 78,
      nextBooking: "2024-02-20",
      features: ["Autopilot", "Supercharging", "Premium Interior"],
      mileage: 12450,
      lastService: "2024-01-15"
    },
    {
      id: "MEV-R002",
      make: "BMW",
      model: "M5 Competition",
      year: 2024,
      category: "luxury",
      image: "/placeholder.svg?height=200&width=300",
      dailyRate: 249,
      weeklyRate: 1499,
      monthlyRate: 5799,
      status: "rented",
      location: "Houston, TX",
      rating: 4.8,
      totalTrips: 64,
      revenue: "$18,920",
      utilization: 85,
      nextBooking: "2024-02-18",
      features: ["M Performance", "Carbon Fiber", "Harman Kardon"],
      mileage: 8920,
      lastService: "2024-01-20"
    },
    {
      id: "MEV-R003",
      make: "Mercedes-Benz",
      model: "AMG GT 63 S",
      year: 2023,
      category: "luxury",
      image: "/placeholder.svg?height=200&width=300",
      dailyRate: 399,
      weeklyRate: 2399,
      monthlyRate: 9199,
      status: "maintenance",
      location: "San Antonio, TX",
      rating: 4.9,
      totalTrips: 45,
      revenue: "$22,150",
      utilization: 72,
      nextBooking: "2024-02-25",
      features: ["AMG Performance", "Burmester Audio", "Panoramic Roof"],
      mileage: 6750,
      lastService: "2024-02-01"
    },
    {
      id: "MEV-R004",
      make: "Porsche",
      model: "911 Turbo S",
      year: 2024,
      category: "sports",
      image: "/placeholder.svg?height=200&width=300",
      dailyRate: 449,
      weeklyRate: 2699,
      monthlyRate: 10399,
      status: "available",
      location: "Austin, TX",
      rating: 5.0,
      totalTrips: 32,
      revenue: "$19,680",
      utilization: 68,
      nextBooking: "2024-02-22",
      features: ["Sport Chrono", "PASM", "Bose Audio"],
      mileage: 4320,
      lastService: "2024-01-25"
    },
    {
      id: "MEV-R005",
      make: "Cadillac",
      model: "Escalade ESV",
      year: 2024,
      category: "suv",
      image: "/placeholder.svg?height=200&width=300",
      dailyRate: 199,
      weeklyRate: 1199,
      monthlyRate: 4599,
      status: "available",
      location: "Dallas, TX",
      rating: 4.7,
      totalTrips: 78,
      revenue: "$16,890",
      utilization: 82,
      nextBooking: "2024-02-19",
      features: ["Super Cruise", "AKG Audio", "Magnetic Ride"],
      mileage: 15670,
      lastService: "2024-01-10"
    }
  ]

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || vehicle.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-600'
      case 'rented': return 'bg-blue-600'
      case 'maintenance': return 'bg-yellow-600'
      case 'offline': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'luxury': return 'text-purple-400 border-purple-400'
      case 'sports': return 'text-red-400 border-red-400'
      case 'suv': return 'text-blue-400 border-blue-400'
      case 'electric': return 'text-green-400 border-green-400'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Turo Rental Management</h2>
          <p className="text-slate-400">Luxury vehicle fleet and booking management</p>
        </div>
        <Button className="bg-cyan-600 hover:bg-cyan-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Vehicle
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search vehicles, make, model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Vehicle Category" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="luxury">Luxury</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="suv">SUV</SelectItem>
                <SelectItem value="electric">Electric</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-slate-600 hover:bg-slate-700">
              <Settings className="w-4 h-4 mr-2" />
              Manage Pricing
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Fleet Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-green-400">$103K</p>
                <p className="text-green-400 text-sm">+12% this month</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Bookings</p>
                <p className="text-2xl font-bold text-blue-400">23</p>
                <p className="text-blue-400 text-sm">+3 today</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Fleet Utilization</p>
                <p className="text-2xl font-bold text-purple-400">77%</p>
                <p className="text-purple-400 text-sm">Above target</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Customer Rating</p>
                <p className="text-2xl font-bold text-yellow-400">4.8</p>
                <p className="text-yellow-400 text-sm">Excellent</p>
              </div>
              <Star className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vehicle Cards */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Vehicle Image and Basic Info */}
                <div>
                  <div className="relative mb-4">
                    <img 
                      src={vehicle.image || "/placeholder.svg"} 
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Badge className={`${getStatusColor(vehicle.status)} text-white`}>
                        {vehicle.status}
                      </Badge>
                      <Badge variant="outline" className={getCategoryColor(vehicle.category)}>
                        {vehicle.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </h3>
                    <p className="text-slate-400">{vehicle.id}</p>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 text-blue-400" />
                        <span className="text-slate-300">{vehicle.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-white">{vehicle.rating}</span>
                        <span className="text-slate-400">({vehicle.totalTrips} trips)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance and Pricing */}
                <div className="space-y-4">
                  {/* Pricing Tiers */}
                  <div className="bg-slate-700/50 p-4 rounded-lg">
                    <h4 className="text-white font-semibold mb-3">Pricing</h4>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-slate-400 text-xs">Daily</p>
                        <p className="text-white font-bold">${vehicle.dailyRate}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs">Weekly</p>
                        <p className="text-white font-bold">${vehicle.weeklyRate}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs">Monthly</p>
                        <p className="text-white font-bold">${vehicle.monthlyRate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Utilization</span>
                      <span className="text-white font-semibold">{vehicle.utilization}%</span>
                    </div>
                    <Progress value={vehicle.utilization} className="h-2" />
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Revenue: </span>
                        <span className="text-green-400 font-semibold">{vehicle.revenue}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Mileage: </span>
                        <span className="text-white">{vehicle.mileage.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-white font-semibold mb-2">Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {vehicle.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Next Booking */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span className="text-slate-400">Next booking:</span>
                    </div>
                    <span className="text-white">{new Date(vehicle.nextBooking).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-700">
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Settings className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Calendar className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                    <Users className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="border-cyan-600 text-cyan-400 hover:bg-cyan-600 hover:text-white">
                    Edit Listing
                  </Button>
                  <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Performers */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-cyan-400" />
            Top Performing Vehicles
          </CardTitle>
          <CardDescription className="text-slate-400">
            Highest revenue generators this month
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehicles
              .sort((a, b) => parseInt(b.revenue.replace(/[$,]/g, '')) - parseInt(a.revenue.replace(/[$,]/g, '')))
              .slice(0, 3)
              .map((vehicle, index) => (
                <div key={vehicle.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-600' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                    }`}>
                      {index + 1}
                    </div>
                    <img 
                      src={vehicle.image || "/placeholder.svg"} 
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="text-white font-medium">{vehicle.make} {vehicle.model}</p>
                      <p className="text-slate-400 text-sm">{vehicle.totalTrips} trips • {vehicle.utilization}% utilization</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-semibold">{vehicle.revenue}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-white text-sm">{vehicle.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
