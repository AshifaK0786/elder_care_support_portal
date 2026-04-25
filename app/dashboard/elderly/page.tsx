import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, MessageSquare, Star, Users } from "lucide-react"
import Link from "next/link"
import DashboardLayout from "@/components/dashboard-layout"

export default function ElderlyDashboardPage() {
  // Mock data for upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      provider: "Sarah Johnson",
      service: "Nursing",
      date: "May 5, 2025",
      time: "10:00 AM",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      provider: "Michael Brown",
      service: "Grocery Delivery",
      date: "May 7, 2025",
      time: "2:00 PM",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  // Mock data for favorite providers
  const favoriteProviders = [
    {
      id: 1,
      name: "Sarah Johnson",
      service: "Nursing",
      rating: 4.9,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Michael Brown",
      service: "Grocery Delivery",
      rating: 4.7,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      name: "Emily Davis",
      service: "Housekeeping",
      rating: 4.8,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  // Mock data for recent messages
  const recentMessages = [
    {
      id: 1,
      sender: "Sarah Johnson",
      message: "I'll be there at 10 AM tomorrow as scheduled.",
      time: "2 hours ago",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      sender: "Michael Brown",
      message: "Do you need anything specific from the grocery store?",
      time: "Yesterday",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  return (
    <DashboardLayout userType="elderly">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, John</h1>
          <p className="text-muted-foreground mt-2">Here's what's happening with your care services today.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Find Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Browse and connect with trusted service providers.</p>
              <Link href="/dashboard/elderly/providers">
                <Button className="w-full">
                  <Users className="mr-2 h-4 w-4" />
                  Browse Providers
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Request Service</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Create a new service request for assistance.</p>
              <Link href="/dashboard/elderly/requests/new">
                <Button className="w-full">
                  <Calendar className="mr-2 h-4 w-4" />
                  New Request
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Check and respond to your messages.</p>
              <Link href="/dashboard/elderly/messages">
                <Button className="w-full">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  View Messages
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="mr-2 h-5 w-5" />
              Upcoming Appointments
            </CardTitle>
            <CardDescription>Your scheduled services for the coming days</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.provider} />
                        <AvatarFallback>{appointment.provider.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{appointment.provider}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.service}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <Calendar className="h-4 w-4" />
                        {appointment.date}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {appointment.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No upcoming appointments. Schedule a service to get started.
              </p>
            )}
            <div className="mt-4 text-center">
              <Link href="/dashboard/elderly/requests">
                <Button variant="outline">View All Appointments</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Favorite Providers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="mr-2 h-5 w-5" />
                Favorite Providers
              </CardTitle>
              <CardDescription>Your trusted service providers</CardDescription>
            </CardHeader>
            <CardContent>
              {favoriteProviders.length > 0 ? (
                <div className="space-y-4">
                  {favoriteProviders.map((provider) => (
                    <div key={provider.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={provider.avatar || "/placeholder.svg"} alt={provider.name} />
                          <AvatarFallback>{provider.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{provider.name}</h4>
                          <p className="text-sm text-muted-foreground">{provider.service}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{provider.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No favorite providers yet. Browse providers to add favorites.
                </p>
              )}
              <div className="mt-4 text-center">
                <Link href="/dashboard/elderly/favorites">
                  <Button variant="outline">View All Favorites</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recent Messages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                Recent Messages
              </CardTitle>
              <CardDescription>Stay in touch with your service providers</CardDescription>
            </CardHeader>
            <CardContent>
              {recentMessages.length > 0 ? (
                <div className="space-y-4">
                  {recentMessages.map((message) => (
                    <div key={message.id} className="border rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.sender} />
                          <AvatarFallback>{message.sender.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{message.sender}</h4>
                          <p className="text-xs text-muted-foreground">{message.time}</p>
                        </div>
                      </div>
                      <p className="text-sm">{message.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No recent messages. Start a conversation with a provider.
                </p>
              )}
              <div className="mt-4 text-center">
                <Link href="/dashboard/elderly/messages">
                  <Button variant="outline">View All Messages</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
