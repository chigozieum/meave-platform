"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, MapPin, DollarSign, Weight, Truck, Clock, Star, Filter, TrendingUp, Package, Route } from 'lucide-react'

export function LoadBoard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [equipmentFilter, setEquipmentFilter] = useState("all")
  const [sortBy, setSortBy] = useState("rate")

  const loads = [
    {
      id: "LD-4521",
      origin: "Houston, TX",
      destination: "Dallas, TX",
      pickupDate: "2024-02-15",
      deliveryDate: "2024-02-16",
      rate: 2850,
      weight: "45,000 lbs",
      commodity: "Chemicals",
      equipment: "Flatbed",
      distance: "239 miles",
      shipper: "ChemCorp Industries",
      shipperRating: 4.8,
      status: "available",
      urgency: "standard",
      requirements: ["HAZMAT", "Tarps Required"]
    },
    {
      id: "LD-4522",
      origin: "San Antonio, TX",
      destination: "Phoenix, AZ",
      pickupDate: "2024-02-16",
      deliveryDate: "2024-02-18",
      rate: 4200,
      weight: "38,500 lbs",
      commodity: "Electronics",
      equipment: "Dry Van",
      distance: "853 miles",
      shipper: "TechFlow Logistics",
      shipperRating: 4.9,
      status: "available",
      urgency: "high",
      requirements: ["Temperature Controlled", "High Value"]
    },
    {
      id: "LD-4523",
      origin: "Austin, TX",
      destination: "Denver, CO",
      pickupDate: "2024-02-17",
      deliveryDate: "2024-02-19",
      rate: 3650,
      weight: "42,000 lbs",
      commodity: "Machinery",
      equipment: "Flatbed",
      distance: "926 miles",
      shipper: "Industrial Solutions",
      shipperRating: 4.6,
      status: "pending",
      urgency: "standard",
      requirements: ["Crane Required", "Permits Needed"]
    },
    {
      id: "LD-4524",
      origin: "El Paso, TX",
      destination: "Los Angeles, CA",
      pickupDate: "2024-02-18",
      deliveryDate: "2024-02-20",
      rate: 5100,
      weight: "48,000 lbs",
      commodity: "Steel Coils",
      equipment: "Flatbed",
      distance: "712 miles",
      shipper: "SteelMax Corp",
      shipperRating: 4.7,
      status: "available",
      urgency: "high",
      requirements: ["Heavy Haul", "Specialized Equipment"]
    },
    {
      id: "LD-4525",
      origin: "Corpus Christi, TX",
      destination: "Atlanta, GA",
      pickupDate: "2024-02-19",
      deliveryDate: "2024-02-21",
      rate: 3900,
      weight: "35,000 lbs",
      commodity: "Food Products",
      equipment: "Refrigerated",
      distance: "1,089 miles",
      shipper: "Fresh Foods Inc",
      shipperRating: 4.9,
      status: "available",
      urgency: "standard",
      requirements: ["Temperature Controlled", "Food Grade"]
    }
  ]

  const filteredLoads = loads.filter(load => {
    const matchesSearch = load.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         load.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         load.commodity.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEquipment = equipmentFilter === "all" || load.equipment.toLowerCase() === equipmentFilter.toLowerCase()
    return matchesSearch && matchesEquipment
  })

  const sortedLoads = [...filteredLoads].sort((a, b) => {
    switch (sortBy) {
      case "rate":
        return b.rate - a.rate
      case "distance":
        return parseInt(a.distance) - parseInt(b.distance)
      case "pickup":
        return new Date(a.pickupDate).getTime() - new Date(b.pickupDate).getTime()
      default:
        return 0
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-600'
      case 'pending': return 'bg-yellow-600'
      case 'assigned': return 'bg-blue-600'
      case 'completed': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-400 border-red-400'
      case 'standard': return 'text-blue-400 border-blue-400'
      case 'low': return 'text-gray-400 border-gray-400'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Load Board</h2>
          <p className="text-slate-400">Available freight and load matching system</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Post Load
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search origin, destination, commodity..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Equipment Type" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Equipment</SelectItem>
                <SelectItem value="dry van">Dry Van</SelectItem>
                <SelectItem value="flatbed">Flatbed</SelectItem>
                <SelectItem value="refrigerated">Refrigerated</SelectItem>
                <SelectItem value="tanker">Tanker</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="rate">Highest Rate</SelectItem>
                <SelectItem value="distance">Shortest Distance</SelectItem>
                <SelectItem value="pickup">Earliest Pickup</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-slate-600 hover:bg-slate-700">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Market Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Average Rate/Mile</p>
                <p className="text-2xl font-bold text-green-400">$2.85</p>
                <p className="text-green-400 text-sm">+5.2% this week</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Available Loads</p>
                <p className="text-2xl font-bold text-blue-400">156</p>
                <p className="text-blue-400 text-sm">+12 today</p>
              </div>
              <Package className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Hot Lanes</p>
                <p className="text-2xl font-bold text-orange-400">TX → CA</p>
                <p className="text-orange-400 text-sm">High demand</p>
              </div>
              <Route className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Load Cards */}
      <div className="space-y-4">
        {sortedLoads.map((load) => (
          <Card key={load.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Load Details */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-xl font-bold text-white">{load.id}</h3>
                      <Badge className={`${getStatusColor(load.status)} text-white`}>
                        {load.status}
                      </Badge>
                      <Badge variant="outline" className={getUrgencyColor(load.urgency)}>
                        {load.urgency} priority
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-green-400" />
                        <span className="text-white font-medium">{load.origin}</span>
                      </div>
                      <div className="text-slate-400">→</div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-red-400" />
                        <span className="text-white font-medium">{load.destination}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Pickup: </span>
                        <span className="text-white">{new Date(load.pickupDate).toLocaleDateString()}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Delivery: </span>
                        <span className="text-white">{new Date(load.deliveryDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Weight className="w-4 h-4 text-blue-400" />
                        <span className="text-slate-400">Weight:</span>
                        <span className="text-white">{load.weight}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Truck className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-400">Equipment:</span>
                        <span className="text-white">{load.equipment}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Commodity and Requirements */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Commodity</h4>
                  <p className="text-slate-300 mb-4">{load.commodity}</p>
                  
                  <h4 className="text-white font-semibold mb-3">Requirements</h4>
                  <div className="space-y-2">
                    {load.requirements.map((req, index) => (
                      <Badge key={index} variant="secondary" className="bg-slate-700 text-slate-300 mr-2 mb-2">
                        {req}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-slate-400 text-sm">Shipper:</span>
                      <span className="text-white text-sm">{load.shipper}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-white text-sm">{load.shipperRating}</span>
                      <span className="text-slate-400 text-sm">rating</span>
                    </div>
                  </div>
                </div>

                {/* Rate and Actions */}
                <div className="flex flex-col justify-between">
                  <div className="text-center mb-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <DollarSign className="w-6 h-6 text-green-400" />
                      <span className="text-3xl font-bold text-green-400">${load.rate.toLocaleString()}</span>
                    </div>
                    <p className="text-slate-400 text-sm">${(load.rate / parseInt(load.distance)).toFixed(2)}/mile</p>
                    <p className="text-slate-400 text-sm">{load.distance}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      Book Load
                    </Button>
                    <Button variant="outline" className="w-full border-slate-600 hover:bg-slate-700">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-400">156</div>
            <div className="text-slate-400 text-sm">Available Loads</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">89</div>
            <div className="text-slate-400 text-sm">Pending Assignments</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">$2.85</div>
            <div className="text-slate-400 text-sm">Avg Rate/Mile</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">342</div>
            <div className="text-slate-400 text-sm">Completed Today</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
