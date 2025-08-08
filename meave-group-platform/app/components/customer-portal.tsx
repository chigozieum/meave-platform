"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, MapPin, Star, DollarSign, Package, Phone, Mail, Calendar, TrendingUp, Clock, FileText, MessageSquare } from 'lucide-react'

export function CustomerPortal() {
  const [searchTerm, setSearchTerm] = useState("")

  const customers = [
    {
      id: "CUST-001",
      name: "ABC Logistics Corp",
      contact: "Sarah Johnson",
      email: "sarah@abclogistics.com",
      phone: "(555) 123-4567",
      photo: "/placeholder.svg?height=40&width=40",
      type: "Enterprise",
      location: "Houston, TX",
      rating: 4.9,
      totalShipments: 247,
      totalSpent: "$485,200",
      activeShipments: 8,
      lastOrder: "2024-02-14",
      creditLimit: "$50,000",
      paymentTerms: "Net 30",
      accountManager: "Mike Rodriguez",
      joinDate: "2022-03-15",
      preferredServices: ["Freight", "Expedited"]
    },
    {
      id: "CUST-002",
      name: "TechFlow Industries",
      contact: "David Chen",
      email: "david@techflow.com",
      phone: "(555) 234-5678",
      photo: "/placeholder.svg?height=40&width=40",
      type: "Corporate",
      location: "Austin, TX",
      rating: 4.8,
      totalShipments: 189,
      totalSpent: "$325,800",
      activeShipments: 5,
      lastOrder: "2024-02-13",
      creditLimit: "$35,000",
      paymentTerms: "Net 15",
      accountManager: "Lisa Chen",
      joinDate: "2021-08-22",
      preferredServices: ["Electronics", "White Glove"]
    },
    {
      id: "CUST-003",
      name: "Industrial Solutions LLC",
      contact: "Robert Thompson",
      email: "robert@industrialsolutions.com",
      phone: "(555) 345-6789",
      photo: "/placeholder.svg?height=40&width=40",
      type: "SMB",
      location: "Dallas, TX",
      rating: 4.7,
      totalShipments: 156,
      totalSpent: "$198,500",
      activeShipments: 3,
      lastOrder: "2024-02-12",
      creditLimit: "$25,000",
      paymentTerms: "Net 30",
      accountManager: "John Martinez",
      joinDate: "2023-01-10",
      preferredServices: ["Heavy Haul", "Machinery"]
    },
    {
      id: "CUST-004",
      name: "Fresh Foods Distribution",
      contact: "Maria Garcia",
      email: "maria@freshfoods.com",
      phone: "(555) 456-7890",
      photo: "/placeholder.svg?height=40&width=40",
      type: "Enterprise",
      location: "San Antonio, TX",
      rating: 4.9,
      totalShipments: 312,
      totalSpent: "$567,300",
      activeShipments: 12,
      lastOrder: "2024-02-15",
      creditLimit: "$75,000",
      paymentTerms: "Net 15",
      accountManager: "Sarah Johnson",
      joinDate: "2020-11-05",
      preferredServices: ["Refrigerated", "Food Grade"]
    }
  ]

  const recentQuotes = [
    {
      id: "QT-2024-001",
      customer: "ABC Logistics Corp",
      origin: "Houston, TX",
      destination: "Phoenix, AZ",
      commodity: "Electronics",
      weight: "25,000 lbs",
      requestDate: "2024-02-14",
      status: "pending",
      estimatedRate: "$3,200"
    },
    {
      id: "QT-2024-002",
      customer: "TechFlow Industries",
      origin: "Austin, TX",
      destination: "Denver, CO",
      commodity: "Computer Equipment",
      weight: "18,500 lbs",
      requestDate: "2024-02-13",
      status: "approved",
      estimatedRate: "$2,850"
    },
    {
      id: "QT-2024-003",
      customer: "Fresh Foods Distribution",
      origin: "San Antonio, TX",
      destination: "Atlanta, GA",
      commodity: "Frozen Foods",
      weight: "42,000 lbs",
      requestDate: "2024-02-12",
      status: "converted",
      estimatedRate: "$4,100"
    }
  ]

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Enterprise': return 'bg-purple-600'
      case 'Corporate': return 'bg-blue-600'
      case 'SMB': return 'bg-green-600'
      default: return 'bg-gray-600'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-600'
      case 'approved': return 'bg-blue-600'
      case 'converted': return 'bg-green-600'
      case 'declined': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Customer Portal</h2>
          <p className="text-slate-400">Manage client relationships and service requests</p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800 border border-slate-700">
          <TabsTrigger value="customers" className="data-[state=active]:bg-orange-600">Customers</TabsTrigger>
          <TabsTrigger value="quotes" className="data-[state=active]:bg-orange-600">Quote Requests</TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-orange-600">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="space-y-6">
          {/* Search and Filters */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search customers, contacts, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                    All Types
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                    Enterprise
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                    Active Only
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={customer.photo || "/placeholder.svg"} alt={customer.contact} />
                        <AvatarFallback className="bg-orange-600 text-white">
                          {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-white">{customer.name}</CardTitle>
                        <CardDescription className="text-slate-400">{customer.contact}</CardDescription>
                      </div>
                    </div>
                    <Badge className={`${getTypeColor(customer.type)} text-white`}>
                      {customer.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-blue-400" />
                      <span className="text-slate-300">{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-green-400" />
                      <span className="text-slate-300">{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-purple-400" />
                      <span className="text-slate-300">{customer.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-yellow-400" />
                      <span className="text-slate-300">Since {new Date(customer.joinDate).getFullYear()}</span>
                    </div>
                  </div>

                  {/* Business Metrics */}
                  <div className="bg-slate-700/50 p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-green-400">{customer.totalSpent}</p>
                        <p className="text-slate-400 text-sm">Total Spent</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-400">{customer.totalShipments}</p>
                        <p className="text-slate-400 text-sm">Shipments</p>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="flex items-center justify-center mb-1">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-white font-semibold">{customer.rating}</span>
                      </div>
                      <p className="text-slate-400 text-xs">Rating</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center mb-1">
                        <Package className="w-4 h-4 text-orange-400 mr-1" />
                        <span className="text-white font-semibold">{customer.activeShipments}</span>
                      </div>
                      <p className="text-slate-400 text-xs">Active</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center mb-1">
                        <Clock className="w-4 h-4 text-cyan-400 mr-1" />
                        <span className="text-white font-semibold">{Math.floor((new Date().getTime() - new Date(customer.lastOrder).getTime()) / (1000 * 60 * 60 * 24))}d</span>
                      </div>
                      <p className="text-slate-400 text-xs">Last Order</p>
                    </div>
                  </div>

                  {/* Account Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Credit Limit:</span>
                      <span className="text-white">{customer.creditLimit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Payment Terms:</span>
                      <span className="text-white">{customer.paymentTerms}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Account Manager:</span>
                      <span className="text-white">{customer.accountManager}</span>
                    </div>
                  </div>

                  {/* Preferred Services */}
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Preferred Services:</p>
                    <div className="flex flex-wrap gap-1">
                      {customer.preferredServices.map((service, index) => (
                        <Badge key={index} variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-orange-600 text-orange-400 hover:bg-orange-600 hover:text-white">
                        Create Quote
                      </Button>
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quotes" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Quote Requests</CardTitle>
              <CardDescription className="text-slate-400">
                Latest pricing requests from customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentQuotes.map((quote) => (
                  <div key={quote.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h4 className="text-white font-medium">{quote.id}</h4>
                        <Badge className={`${getStatusColor(quote.status)} text-white`}>
                          {quote.status}
                        </Badge>
                      </div>
                      <p className="text-slate-300 text-sm mb-1">{quote.customer}</p>
                      <div className="flex items-center space-x-4 text-sm text-slate-400">
                        <span>{quote.origin} → {quote.destination}</span>
                        <span>{quote.commodity}</span>
                        <span>{quote.weight}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 font-semibold text-lg">{quote.estimatedRate}</p>
                      <p className="text-slate-400 text-sm">{new Date(quote.requestDate).toLocaleDateString()}</p>
                    </div>
                    <div className="ml-4">
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-400">247</div>
                <div className="text-slate-400 text-sm">Total Customers</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-400">$1.6M</div>
                <div className="text-slate-400 text-sm">Total Revenue</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">4.8</div>
                <div className="text-slate-400 text-sm">Avg Rating</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">89%</div>
                <div className="text-slate-400 text-sm">Retention Rate</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
