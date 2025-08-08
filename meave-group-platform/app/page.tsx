"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, Car, Users, MapPin, Phone, Mail, Star, TrendingUp, Shield, Clock } from 'lucide-react'
import Link from "next/link"
import { FleetVisualization3D } from "./components/fleet-visualization-3d"

export default function HomePage() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      title: "Freight & Logistics",
      description: "Professional trucking and hauling services nationwide",
      icon: Truck,
      stats: "500+ Active Trucks",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Luxury Car Rentals",
      description: "Premium vehicle rentals through Turo platform",
      icon: Car,
      stats: "50+ Luxury Vehicles",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Independent Trucker Network",
      description: "Connect with qualified owner-operators",
      icon: Users,
      stats: "1000+ Partner Truckers",
      color: "from-green-600 to-emerald-600"
    }
  ]

  const stats = [
    { label: "Years in Business", value: "15+", icon: Clock },
    { label: "States Covered", value: "50", icon: MapPin },
    { label: "Safety Rating", value: "99.8%", icon: Shield },
    { label: "Customer Satisfaction", value: "4.9/5", icon: Star }
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Meave Group LLC</h1>
              <p className="text-xs text-slate-400">Logistics & Transportation</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                Dashboard
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-cyan-900/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-600/20 text-blue-400 border-blue-600/30">
                Nationwide Operations • All 50 States
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
                Professional Logistics Solutions
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Meave Group LLC delivers comprehensive transportation and logistics services from our headquarters in Edinburg, Texas. 
                Serving all 50 states with freight hauling, luxury rentals, and independent trucker networks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                  Get Quote
                </Button>
                <Button size="lg" variant="outline" className="border-slate-600 hover:bg-slate-800">
                  View Fleet
                </Button>
              </div>
            </div>
            <div className="h-96 lg:h-[500px]">
              <FleetVisualization3D />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Three specialized divisions working together to provide comprehensive logistics solutions
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-white">{service.title}</CardTitle>
                  <CardDescription className="text-slate-400">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                      {service.stats}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                      Learn More →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Meave Group LLC</h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Based in Edinburg, Texas, Meave Group LLC has been a trusted name in logistics and transportation for over 15 years. 
                Our comprehensive approach combines traditional freight services with modern luxury rentals and an extensive network of independent truckers.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-slate-300">Nationwide coverage across all 50 states</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-slate-300">99.8% safety rating with zero major incidents</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-slate-300">24/7 customer support and real-time tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-slate-300">Advanced technology and fleet management systems</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-600/30">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-2">$50M+</div>
                  <div className="text-slate-400">Annual Revenue</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-600/30">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <div className="text-2xl font-bold text-white mb-2">1500+</div>
                  <div className="text-slate-400">Network Partners</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-slate-400">Ready to streamline your logistics? Contact us today.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Headquarters</h3>
                <p className="text-slate-400">Edinburg, Texas</p>
                <p className="text-slate-400">United States</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                <p className="text-slate-400">24/7 Support Available</p>
                <Button variant="outline" className="mt-4 border-slate-600 hover:bg-slate-700">
                  Call Now
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Mail className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                <p className="text-slate-400">Get a quote within 24 hours</p>
                <Button variant="outline" className="mt-4 border-slate-600 hover:bg-slate-700">
                  Send Email
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Meave Group LLC</span>
              </div>
              <p className="text-slate-400 mb-4">
                Professional logistics and transportation services nationwide.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Freight & Logistics</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Luxury Car Rentals</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Trucker Network</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Load Board</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Insurance</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Meave Group LLC. All rights reserved. | Edinburg, Texas</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
