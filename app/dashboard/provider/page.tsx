import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, Clock, MessageSquare } from "lucide-react"
import Link from "next/link"
import DashboardLayout from "@/components/dashboard-layout"

export default function ProviderDashboardPage() {
  // Mock data for upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      client: "John Doe",
      service: "Nursing",
      date: "May 5, 2025",
      time: "10:00 AM",
      address: "123 Main St, Anytown",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      client: "Mary Smith",
      service: "Grocery Delivery",
      date: "May 7, 2025",
      time: "2:00 PM",
      address: "456 Oak Ave, Anytown",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  // Mock data for job requests
  const jobRequests = [
    {
      id: 1,
      client: "Robert Johnson",
      service: "Personal Driving",
      date: "May 10, 2025",
      time: "9:00 AM",
      status: "Pending",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      client: "Patricia Williams",
      service: "Housekeeping",
      date: "May 12, 2025",
      time: "1:00 PM",
      status: "Pending",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  // Mock data for recent messages
  const recentMessages = [
    {
      id: 1,
      sender: "John Doe",
      message: "Can you arrive 15 minutes earlier tomorrow?",
      time: "2 hours ago",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      sender: "Mary Smith",
      message: "Thank you for your help yesterday. Could you add milk to the grocery list?",
      time: "Yesterday",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  return (
    <DashboardLayout userType="provider">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, Sarah</h1>
          <p className="text-muted-foreground mt-2">Here's an overview of your service schedule and requests.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">This Month's Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,240</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Find Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Browse available job requests in your area.</p>
              <Link href="/dashboard/provider/jobs">
                <Button className="w-full">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Browse Jobs
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">My Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">View and manage your upcoming appointments.</p>
              <Link href="/dashboard/provider/schedule">
                <Button className="w-full">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Schedule
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Check and respond to client messages.</p>
              <Link href="/dashboard/provider/messages">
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
              Today's Schedule
            </CardTitle>
            <CardDescription>Your appointments for today</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.client} />
                        <AvatarFallback>{appointment.client.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{appointment.client}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.service}</p>
                        <p className="text-xs text-muted-foreground">{appointment.address}</p>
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
                      <Button size="sm" variant="outline" className="mt-2">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No appointments scheduled for today.</p>
            )}
            <div className="mt-4 text-center">
              <Link href="/dashboard/provider/schedule">
                <Button variant="outline">View Full Schedule</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Job Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="mr-2 h-5 w-5" />
                New Job Requests
              </CardTitle>
              <CardDescription>Pending service requests from clients</CardDescription>
            </CardHeader>
            <CardContent>
              {jobRequests.length > 0 ? (
                <div className="space-y-4">
                  {jobRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={request.avatar || "/placeholder.svg"} alt={request.client} />
                            <AvatarFallback>{request.client.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{request.client}</h4>
                            <p className="text-sm text-muted-foreground">{request.service}</p>
                          </div>
                        </div>
                        <Badge>{request.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {request.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {request.time}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No pending job requests at the moment.</p>
              )}
              <div className="mt-4 text-center">
                <Link href="/dashboard/provider/jobs">
                  <Button variant="outline">View All Requests</Button>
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
              <CardDescription>Stay in touch with your clients</CardDescription>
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
                      <div className="mt-2 text-right">
                        <Button size="sm" variant="outline">
                          Reply
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No recent messages from clients.</p>
              )}
              <div className="mt-4 text-center">
                <Link href="/dashboard/provider/messages">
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
