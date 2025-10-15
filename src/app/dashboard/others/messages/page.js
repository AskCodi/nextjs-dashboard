"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  ArrowLeft,
  Send,
  Search,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Image,
  Mic,
  Check,
  CheckCheck,
  Clock,
  Pin,
  Star,
  Archive,
  Trash2,
  Users,
  MessageSquare,
  Circle,
  Plus,
  Settings
} from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat]);

  // Mock conversations data
  const conversations = [
    {
      id: 1,
      name: "Sarah Wilson",
      avatar: "/avatars/sarah.jpg",
      status: "online",
      lastMessage: "Thanks for your help with the project!",
      lastMessageTime: "2m ago",
      unreadCount: 2,
      isGroup: false,
      isPinned: true
    },
    {
      id: 2,
      name: "Development Team",
      avatar: null,
      status: "online",
      lastMessage: "John: The new feature is ready for testing",
      lastMessageTime: "15m ago",
      unreadCount: 5,
      isGroup: true,
      isPinned: true,
      participants: ["John", "Alice", "Mike", "+3 more"]
    },
    {
      id: 3,
      name: "Michael Chen",
      avatar: "/avatars/michael.jpg",
      status: "away",
      lastMessage: "Let's schedule a meeting for tomorrow",
      lastMessageTime: "1h ago",
      unreadCount: 0,
      isGroup: false,
      isPinned: false
    },
    {
      id: 4,
      name: "Design Team",
      avatar: null,
      status: "online",
      lastMessage: "Emily: New mockups are ready for review",
      lastMessageTime: "2h ago",
      unreadCount: 1,
      isGroup: true,
      isPinned: false,
      participants: ["Emily", "David", "Lisa"]
    },
    {
      id: 5,
      name: "Alex Johnson",
      avatar: "/avatars/alex.jpg",
      status: "offline",
      lastMessage: "Got it, thanks!",
      lastMessageTime: "1d ago",
      unreadCount: 0,
      isGroup: false,
      isPinned: false
    }
  ];

  // Mock messages data
  const messagesData = {
    1: [
      {
        id: 1,
        sender: "Sarah Wilson",
        content: "Hi! How's the project coming along?",
        timestamp: "10:30 AM",
        isOwn: false,
        status: "read",
        avatar: "/avatars/sarah.jpg"
      },
      {
        id: 2,
        sender: "You",
        content: "It's going well! I've finished the main components and now working on the integration.",
        timestamp: "10:32 AM",
        isOwn: true,
        status: "read"
      },
      {
        id: 3,
        sender: "Sarah Wilson",
        content: "That's great! Do you need any help with the API integration?",
        timestamp: "10:35 AM",
        isOwn: false,
        status: "read",
        avatar: "/avatars/sarah.jpg"
      },
      {
        id: 4,
        sender: "You",
        content: "Actually, yes! I'm having some trouble with the authentication flow. Could you take a look at it when you have time?",
        timestamp: "10:37 AM",
        isOwn: true,
        status: "read"
      },
      {
        id: 5,
        sender: "Sarah Wilson",
        content: "Of course! I'll review it this afternoon and get back to you.",
        timestamp: "10:40 AM",
        isOwn: false,
        status: "delivered",
        avatar: "/avatars/sarah.jpg"
      },
      {
        id: 6,
        sender: "Sarah Wilson",
        content: "Thanks for your help with the project!",
        timestamp: "Just now",
        isOwn: false,
        status: "delivered",
        avatar: "/avatars/sarah.jpg"
      }
    ],
    2: [
      {
        id: 1,
        sender: "John Smith",
        content: "Hey everyone! The new authentication feature is ready for testing.",
        timestamp: "9:00 AM",
        isOwn: false,
        status: "read",
        avatar: "/avatars/john.jpg"
      },
      {
        id: 2,
        sender: "Alice Brown",
        content: "Great work John! I'll start testing it right away.",
        timestamp: "9:05 AM",
        isOwn: false,
        status: "read",
        avatar: "/avatars/alice.jpg"
      },
      {
        id: 3,
        sender: "You",
        content: "Awesome! Can you share the test credentials?",
        timestamp: "9:07 AM",
        isOwn: true,
        status: "read"
      },
      {
        id: 4,
        sender: "John Smith",
        content: "Sure! I'll send them in a separate message for security.",
        timestamp: "9:10 AM",
        isOwn: false,
        status: "read",
        avatar: "/avatars/john.jpg"
      }
    ]
  };

  const currentConversation = conversations.find(conv => conv.id === selectedChat);
  const currentMessages = messagesData[selectedChat] || [];

  const getStatusIndicator = (status) => {
    const colors = {
      online: "bg-green-500",
      away: "bg-yellow-500",
      offline: "bg-gray-400"
    };
    return <Circle className={`h-3 w-3 ${colors[status]} fill-current`} />;
  };

  const getMessageStatus = (status) => {
    switch (status) {
      case "sent":
        return <Check className="h-4 w-4 text-gray-400" />;
      case "delivered":
        return <CheckCheck className="h-4 w-4 text-gray-400" />;
      case "read":
        return <CheckCheck className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnreadCount = conversations.reduce((total, conv) => total + conv.unreadCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/others">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <TypingAnimation 
              text="Messages" 
              className="text-3xl font-bold tracking-tight"
              duration={100}
            />
            <p className="text-muted-foreground mt-2">
              Stay connected with your team and collaborate in real-time.
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {totalUnreadCount > 0 && (
            <Badge variant="destructive">
              {totalUnreadCount} unread
            </Badge>
          )}
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Conversations</CardTitle>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedChat(conversation.id)}
                  className={`flex items-center space-x-3 p-4 hover:bg-muted cursor-pointer transition-colors ${
                    selectedChat === conversation.id ? 'bg-muted border-r-2 border-primary' : ''
                  }`}
                >
                  <div className="relative">
                    {conversation.isGroup ? (
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                    ) : (
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={conversation.avatar} />
                        <AvatarFallback>
                          {conversation.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    {!conversation.isGroup && (
                      <div className="absolute -bottom-1 -right-1">
                        {getStatusIndicator(conversation.status)}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-sm truncate">
                          {conversation.name}
                        </h3>
                        {conversation.isPinned && (
                          <Pin className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {conversation.lastMessageTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="destructive" className="h-5 min-w-5 text-xs">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                    {conversation.isGroup && conversation.participants && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {conversation.participants.join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 flex flex-col">
          {currentConversation ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      {currentConversation.isGroup ? (
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                      ) : (
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={currentConversation.avatar} />
                          <AvatarFallback>
                            {currentConversation.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      {!currentConversation.isGroup && (
                        <div className="absolute -bottom-1 -right-1">
                          {getStatusIndicator(currentConversation.status)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{currentConversation.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {currentConversation.isGroup 
                          ? `${currentConversation.participants?.length || 0} members`
                          : currentConversation.status
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex space-x-3 ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    {!message.isOwn && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={message.avatar} />
                        <AvatarFallback>
                          {message.sender.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div className={`max-w-xs lg:max-w-md ${message.isOwn ? 'order-first' : ''}`}>
                      <div
                        className={`rounded-lg p-3 ${
                          message.isOwn
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        {!message.isOwn && !currentConversation.isGroup && (
                          <p className="text-xs font-semibold mb-1">
                            {message.sender}
                          </p>
                        )}
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div className={`flex items-center space-x-2 mt-1 ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp}
                        </span>
                        {message.isOwn && getMessageStatus(message.status)}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <form onSubmit={handleSendMessage} className="space-y-3">
                  <div className="flex items-end space-x-2">
                    <div className="flex-1 relative">
                      <Textarea
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage(e);
                          }
                        }}
                        className="min-h-12 max-h-32 resize-none pr-12"
                        rows={1}
                      />
                      <div className="absolute right-2 bottom-2 flex items-center space-x-1">
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8">
                          <Smile className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <ShimmerButton 
                      type="submit" 
                      size="icon" 
                      disabled={!newMessage.trim()}
                      className="h-12 w-12"
                    >
                      <Send className="h-4 w-4" />
                    </ShimmerButton>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="font-semibold text-lg">Select a conversation</h3>
                  <p className="text-muted-foreground">
                    Choose a conversation from the list to start chatting
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
