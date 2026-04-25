"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MapPin, MessageSquare, Star } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for favorite providers
const favoriteProviders = [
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
  },
]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(favoriteProviders)

  const removeFromFavorites = (id: number) => {
    setFavorites(favorites.filter((provider) => provider.id !== id))
  }

  return (
    <DashboardLayout userType="elderly">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Favorite Providers</h1>
          <p className="text-muted-foreground mt-2">Quick access to your trusted service providers</p>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((provider) => (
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
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-rose-500"
                      onClick={() => removeFromFavorites(provider.id)}
                    >
                      <Heart className="fill-rose-500" />
                      <span className="sr-only">Remove from favorites</span>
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
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border rounded-lg bg-slate-50">
            <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No favorites yet</h3>
            <p className="text-muted-foreground mb-6">
              You haven't added any service providers to your favorites list.
            </p>
            <Button asChild>
              <a href="/dashboard/elderly/providers">Browse Providers</a>
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
