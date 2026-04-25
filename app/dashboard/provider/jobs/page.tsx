"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, DollarSign, MapPin, Search } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for available jobs
const availableJobs = [
  {
    id: 1,
    client: "John Doe",
    service: "Nursing",
    date: "May 10, 2025",
    time: "10:00 AM",
    duration: "2 hours",
    location: "123 Main St, Anytown",
    distance: "2.3 miles",
    rate: "$35/hour",
    description: "Need assistance with medication management and blood pressure monitoring.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    client: "Mary Smith",
    service: "Grocery Delivery",
    date: "May 11, 2025",
    time: "2:00 PM",
    duration: "1 hour",
    location: "456 Oak Ave, Anytown",
    distance: "1.5 miles",
    rate: "$25/hour",
    description: "Weekly grocery shopping for an elderly woman. List will be provided.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    client: "Robert Johnson",
    service: "Personal Driving",
    date: "May 12, 2025",
    time: "9:00 AM",
    duration: "3 hours",
    location: "789 Pine St, Anytown",
    distance: "3.1 miles",
    rate: "$30/hour",
    description: "Need transportation to doctor's appointment and then to the pharmacy.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    client: "Patricia Williams",
    service: "Housekeeping",
    date: "May 13, 2025",
    time: "1:00 PM",
    duration: "4 hours",
    location: "321 Elm St, Anytown",
    distance: "2.8 miles",
    rate: "$28/hour",
    description: "General cleaning, laundry, and meal preparation for an elderly couple.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    client: "James Brown",
    service: "Caretaking",
    date: "May 14, 2025",
    time: "10:00 AM",
    duration: "6 hours",
    location: "654 Maple Ave, Anytown",
    distance: "4.2 miles",
    rate: "$32/hour",
    description:
      "Companion care for elderly man with early-stage dementia. Help with daily activities and medication reminders.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [serviceFilter, setServiceFilter] = useState("all")

  // Filter jobs based on search term and service filter
  const filteredJobs = availableJobs.filter((job) => {
    const matchesSearch =
      job.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesService = serviceFilter === "all" || job.service.toLowerCase() === serviceFilter.toLowerCase()
    return matchesSearch && matchesService
  })

  return (
    <DashboardLayout userType="provider">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Available Jobs</h1>
          <p className="text-muted-foreground mt-2">Browse and apply for service requests in your area</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by client, location, or keywords..."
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

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={job.avatar || "/placeholder.svg"} alt={job.client} />
                        <AvatarFallback>{job.client.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">{job.client}</h3>
                        <Badge className="mt-1">{job.service}</Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                          <MapPin className="h-4 w-4" />
                          <span>{job.location}</span>
                          <span className="text-xs">({job.distance})</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:ml-auto grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Date & Time</p>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{job.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="h-4 w-4" />
                          <span>
                            {job.time} ({job.duration})
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground">Payment</p>
                        <div className="flex items-center gap-1 text-sm font-medium">
                          <DollarSign className="h-4 w-4" />
                          <span>{job.rate}</span>
                        </div>
                      </div>

                      <div className="col-span-2 md:col-span-1 flex items-end justify-end">
                        <Button>Apply Now</Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm">
                      <span className="font-medium">Job Description:</span> {job.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12 border rounded-lg bg-slate-50">
              <h3 className="text-lg font-medium mb-2">No jobs found</h3>
              <p className="text-muted-foreground mb-6">No jobs match your current search criteria.</p>
              <Button
                variant="outline"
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
