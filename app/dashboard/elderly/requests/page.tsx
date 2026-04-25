import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for service requests
const serviceRequests = {
  upcoming: [
    {
      id: 1,
      provider: "Sarah Johnson",
      service: "Nursing",
      date: "May 5, 2025",
      time: "10:00 AM",
      location: "Home",
      status: "Confirmed",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      provider: "Michael Brown",
      service: "Grocery Delivery",
      date: "May 7, 2025",
      time: "2:00 PM",
      location: "Home",
      status: "Confirmed",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ],
  pending: [
    {
      id: 3,
      provider: "Emily Davis",
      service: "Housekeeping",
      date: "May 10, 2025",
      time: "9:00 AM",
      location: "Home",
      status: "Pending",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ],
  past: [
    {
      id: 4,
      provider: "Sarah Johnson",
      service: "Nursing",
      date: "April 28, 2025",
      time: "10:00 AM",
      location: "Home",
      status: "Completed",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 5,
      provider: "Michael Brown",
      service: "Grocery Delivery",
      date: "April 25, 2025",
      time: "3:00 PM",
      location: "Home",
      status: "Completed",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 6,
      provider: "Robert Wilson",
      service: "Personal Driving",
      date: "April 22, 2025",
      time: "9:30 AM",
      location: "Doctor's Office",
      status: "Completed",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ],
}

export default function RequestsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Completed":
        return "bg-blue-100 text-blue-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const renderRequestList = (requests: typeof serviceRequests.upcoming) => {
    if (requests.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No service requests found.</p>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {requests.map((request) => (
          <Card key={request.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={request.avatar || "/placeholder.svg"} alt={request.provider} />
                    <AvatarFallback>{request.provider.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{request.provider}</h3>
                    <p className="text-sm text-muted-foreground">{request.service}</p>
                  </div>
                </div>

                <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{request.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{request.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{request.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <Button size="sm" variant="outline">
                  View Details
                </Button>
                {request.status === "Confirmed" && (
                  <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    Cancel
                  </Button>
                )}
                {request.status === "Completed" && (
                  <Button size="sm" variant="outline">
                    Leave Review
                  </Button>
                )}
                <Button size="sm" variant="outline">
                  Message Provider
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <DashboardLayout userType="elderly">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Service Requests</h1>
            <p className="text-muted-foreground mt-2">Manage your service requests and appointments</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/elderly/requests/new">New Request</Link>
          </Button>
        </div>

        <Tabs defaultValue="upcoming">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">Upcoming ({serviceRequests.upcoming.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({serviceRequests.pending.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({serviceRequests.past.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="mt-6">
            {renderRequestList(serviceRequests.upcoming)}
          </TabsContent>
          <TabsContent value="pending" className="mt-6">
            {renderRequestList(serviceRequests.pending)}
          </TabsContent>
          <TabsContent value="past" className="mt-6">
            {renderRequestList(serviceRequests.past)}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
