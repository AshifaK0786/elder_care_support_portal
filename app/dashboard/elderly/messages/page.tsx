"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for conversations
const conversations = [
  {
    id: 1,
    provider: {
      id: 1,
      name: "Sarah Johnson",
      service: "Nursing",
      avatar: "/placeholder.svg?height=40&width=40",
      online: true,
    },
    messages: [
      {
        id: 1,
        sender: "provider",
        text: "Hello John, I'll be arriving at 10 AM tomorrow for your appointment. Is there anything specific you'd like me to bring?",
        timestamp: "Yesterday, 2:30 PM",
      },
      {
        id: 2,
        sender: "user",
        text: "Hi Sarah, that sounds good. Could you bring the blood pressure monitor? I'd like to check my readings.",
        timestamp: "Yesterday, 3:15 PM",
      },
      {
        id: 3,
        sender: "provider",
        text: "Of course, I'll bring the blood pressure monitor. Would you like me to bring anything else?",
        timestamp: "Yesterday, 3:20 PM",
      },
      {
        id: 4,
        sender: "user",
        text: "No, that's all. Thank you!",
        timestamp: "Yesterday, 3:25 PM",
      },
      {
        id: 5,
        sender: "provider",
        text: "Great! I'll see you tomorrow at 10 AM. Have a good evening!",
        timestamp: "Yesterday, 3:30 PM",
      },
    ],
  },
  {
    id: 2,
    provider: {
      id: 2,
      name: "Michael Brown",
      service: "Grocery Delivery",
      avatar: "/placeholder.svg?height=40&width=40",
      online: false,
    },
    messages: [
      {
        id: 1,
        sender: "provider",
        text: "Hi John, I'm at the grocery store now. Do you need anything specific besides what's on your list?",
        timestamp: "2 days ago, 10:15 AM",
      },
      {
        id: 2,
        sender: "user",
        text: "Could you add some bananas and a loaf of whole wheat bread?",
        timestamp: "2 days ago, 10:20 AM",
      },
      {
        id: 3,
        sender: "provider",
        text: "Sure thing! I'll add those to your order. I should be at your place in about an hour.",
        timestamp: "2 days ago, 10:25 AM",
      },
      {
        id: 4,
        sender: "user",
        text: "Perfect, thank you Michael!",
        timestamp: "2 days ago, 10:30 AM",
      },
    ],
  },
  {
    id: 3,
    provider: {
      id: 3,
      name: "Emily Davis",
      service: "Housekeeping",
      avatar: "/placeholder.svg?height=40&width=40",
      online: false,
    },
    messages: [
      {
        id: 1,
        sender: "user",
        text: "Hi Emily, are you available for housekeeping next Tuesday?",
        timestamp: "1 week ago, 9:00 AM",
      },
      {
        id: 2,
        sender: "provider",
        text: "Good morning John! Yes, I'm available next Tuesday. What time works best for you?",
        timestamp: "1 week ago, 9:30 AM",
      },
      {
        id: 3,
        sender: "user",
        text: "Would 10 AM work?",
        timestamp: "1 week ago, 9:45 AM",
      },
      {
        id: 4,
        sender: "provider",
        text: "10 AM works perfectly. I'll see you then!",
        timestamp: "1 week ago, 10:00 AM",
      },
    ],
  },
]

export default function MessagesPage() {
  const [activeConversation, setActiveConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    // In a real app, this would send the message to an API
    console.log("Sending message:", newMessage)

    // For demo purposes, we'll just update the local state
    const updatedConversations = conversations.map((conv) => {
      if (conv.id === activeConversation.id) {
        return {
          ...conv,
          messages: [
            ...conv.messages,
            {
              id: conv.messages.length + 1,
              sender: "user",
              text: newMessage,
              timestamp: "Just now",
            },
          ],
        }
      }
      return conv
    })

    // Update the active conversation
    setActiveConversation(updatedConversations.find((conv) => conv.id === activeConversation.id) || activeConversation)

    // Clear the input
    setNewMessage("")
  }

  return (
    <DashboardLayout userType="elderly">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
          <p className="text-muted-foreground mt-2">Stay in touch with your service providers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-16rem)]">
          {/* Conversation List */}
          <Card className="lg:col-span-1 overflow-hidden">
            <CardContent className="p-0">
              <div className="h-full flex flex-col">
                <div className="p-4 border-b">
                  <h2 className="font-semibold">Conversations</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {conversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-slate-50 border-b ${
                        activeConversation.id === conversation.id ? "bg-slate-50" : ""
                      }`}
                      onClick={() => setActiveConversation(conversation)}
                    >
                      <div className="relative">
                        <Avatar>
                          <AvatarImage
                            src={conversation.provider.avatar || "/placeholder.svg"}
                            alt={conversation.provider.name}
                          />
                          <AvatarFallback>{conversation.provider.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        {conversation.provider.online && (
                          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium truncate">{conversation.provider.name}</h3>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {conversation.messages[conversation.messages.length - 1].timestamp.split(",")[0]}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.messages[conversation.messages.length - 1].text}
                        </p>
                        <p className="text-xs text-muted-foreground">{conversation.provider.service}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <Card className="lg:col-span-2 overflow-hidden">
            <CardContent className="p-0">
              <div className="h-full flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b flex items-center gap-3">
                  <Avatar>
                    <AvatarImage
                      src={activeConversation.provider.avatar || "/placeholder.svg"}
                      alt={activeConversation.provider.name}
                    />
                    <AvatarFallback>{activeConversation.provider.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-semibold">{activeConversation.provider.name}</h2>
                    <p className="text-xs text-muted-foreground">{activeConversation.provider.service}</p>
                  </div>
                  <div className="ml-auto">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                        activeConversation.provider.online
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-100 text-slate-800"
                      }`}
                    >
                      {activeConversation.provider.online ? "Online" : "Offline"}
                    </span>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {activeConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-slate-100"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                    />
                    <Button onClick={handleSendMessage} size="icon">
                      <Send className="h-4 w-4" />
                      <span className="sr-only">Send</span>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
