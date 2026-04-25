"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, MapPin, MessageSquare, Search, Star } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for service providers
const providers = [
  {
    id: 1,
    name: "Sarah Johnson",
    service: "Nursing",
    rating: 4.9,
    reviews: 124,
    location: "Anytown, 2.3 miles away",
    experience: "5 years",
    availability: "Mon-Fri, 9AM-5PM",
    bio: "Certified nurse with specialization in elder care. Compassionate and patient-focused approach.",
    avatar: "/placeholder.svg?height=80&width=80",
    isFavorite: true,
  },
  {
    id: 2,
    name: "Michael Brown",
    service: "Grocery Delivery",
    rating: 4.7,
    reviews: 89,
    location: "Anytown, 1.5 miles away",
    experience: "3 years",
    availability: "Mon-Sat, 8AM-6PM",
    bio: "Reliable grocery delivery service with attention to detail. Always on time and careful with special requests.",
    avatar: "/placeholder.svg?height=80&width=80",
    isFavorite: true,
  },
  {
    id: 3,
    name: "Emily Davis",
    service: "Housekeeping",
    rating: 4.8,
    reviews: 112,
    location: "Anytown, 3.1 miles away",
    experience: "7 years",
    availability: "Tue-Sat, 9AM-3PM",
    bio: "Professional housekeeper with experience in maintaining clean and organized living spaces for seniors.",
    avatar: "/placeholder.svg?height=80&width=80",
    isFavorite: false,
  },
  {
    id: 4,
    name: "Robert Wilson",
    service: "Personal Driving",
    rating: 4.9,
    reviews: 78,
    location: "Anytown, 2.8 miles away",
    experience: "4 years",
    availability: "Mon-Sun, 7AM-8PM",
    bio: "Safe and courteous driver specializing in senior transportation to appointments, shopping, and social events.",
    avatar: "/placeholder.svg?height=80&width=80",
    isFavorite: false,
  },
  {
    id: 5,
    name: "Jennifer Martinez",
    service: "Caretaking",
    rating: 5.0,
    reviews: 156,
    location: "Anytown, 4.2 miles away",
    experience: "8 years",
    availability: "Mon-Fri, 8AM-7PM",
    bio: "Compassionate caretaker dedicated to providing personalized care and companionship to elderly clients.",
    avatar: "/placeholder.svg?height=80&width=80",
    isFavorite: false,
  },
]

export default function ProvidersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [serviceFilter, setServiceFilter] = useState("all")

  // Filter providers based on search term and service filter
  const filteredProviders = providers.filter((provider) => {
    const matchesSearch =
      provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.bio.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesService = serviceFilter === "all" || provider.service.toLowerCase() === serviceFilter.toLowerCase()
    return matchesSearch && matchesService
  })

  return (
    <DashboardLayout userType="elderly">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Find Service Providers</h1>
          <p className="text-muted-foreground mt-2">Browse and connect with trusted service providers in your area</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or keywords..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={serviceFilter} onValueChange={setServiceFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Service Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="nursing">Nursing</SelectItem>
              <SelectItem value="grocery delivery">Grocery Delivery</SelectItem>
              <SelectItem value="housekeeping">Housekeeping</SelectItem>
              <SelectItem value="personal driving">Personal Driving</SelectItem>
              <SelectItem value="caretaking">Caretaking</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.length > 0 ? (
            filteredProviders.map((provider) => (
              <Card key={provider.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={provider.avatar || "/placeholder.svg"} alt={provider.name} />
                        <AvatarFallback>{provider.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{provider.name}</CardTitle>
                        <CardDescription>{provider.service}</CardDescription>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-rose-500">
                      <Heart className={provider.isFavorite ? "fill-rose-500" : ""} />
                      <span className="sr-only">
                        {provider.isFavorite ? "Remove from favorites" : "Add to favorites"}
                      </span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{provider.rating}</span>
                    <span className="text-muted-foreground text-sm">({provider.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{provider.location}</span>
                  </div>
                  <div className="space-y-2 mt-4">
                    <p className="text-sm">
                      <span className="font-medium">Experience:</span> {provider.experience}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Availability:</span> {provider.availability}
                    </p>
                    <p className="text-sm mt-2">{provider.bio}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button className="flex-1">Request Service</Button>
                  <Button variant="outline" className="flex-1">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No providers found matching your criteria.</p>
              <Button
                variant="link"
                onClick={() => {
                  setSearchTerm("")
                  setServiceFilter("all")
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
