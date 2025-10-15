"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TypingAnimation from "@/components/magicui/typing-animation";
import { 
  Calendar as CalendarIcon, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Video,
  Phone,
  Coffee,
  Briefcase,
  User,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye
} from "lucide-react";

const initialEvents = [
  {
    id: 1,
    title: "Team Standup",
    description: "Daily team sync meeting",
    date: "2024-09-20",
    time: "09:00",
    duration: 30,
    type: "meeting",
    location: "Conference Room A",
    attendees: ["Alice Johnson", "Bob Smith", "Carol Davis"],
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Product Demo",
    description: "Quarterly product demonstration for stakeholders",
    date: "2024-09-21",
    time: "14:00",
    duration: 60,
    type: "presentation",
    location: "Main Auditorium",
    attendees: ["David Wilson", "Eva Brown", "Frank Miller"],
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "Client Meeting",
    description: "Discussion about new project requirements",
    date: "2024-09-22",
    time: "10:30",
    duration: 90,
    type: "meeting",
    location: "Zoom",
    attendees: ["Grace Lee", "Henry Taylor"],
    color: "bg-purple-500"
  },
  {
    id: 4,
    title: "Coffee Chat",
    description: "Informal catch-up with marketing team",
    date: "2024-09-23",
    time: "15:30",
    duration: 30,
    type: "social",
    location: "Cafeteria",
    attendees: ["Alice Johnson", "David Wilson"],
    color: "bg-orange-500"
  },
  {
    id: 5,
    title: "Sprint Planning",
    description: "Plan next sprint deliverables and timeline",
    date: "2024-09-24",
    time: "13:00",
    duration: 120,
    type: "planning",
    location: "Conference Room B",
    attendees: ["Bob Smith", "Eva Brown", "Grace Lee", "Henry Taylor"],
    color: "bg-red-500"
  }
];

const eventTypes = [
  { value: "meeting", label: "Meeting", icon: Users, color: "bg-blue-100 text-blue-800" },
  { value: "presentation", label: "Presentation", icon: Briefcase, color: "bg-green-100 text-green-800" },
  { value: "social", label: "Social", icon: Coffee, color: "bg-orange-100 text-orange-800" },
  { value: "planning", label: "Planning", icon: CalendarIcon, color: "bg-purple-100 text-purple-800" },
  { value: "personal", label: "Personal", icon: User, color: "bg-gray-100 text-gray-800" }
];

const timeSlots = Array.from({ length: 24 }, (_, i) => {
  const hour = i.toString().padStart(2, '0');
  return `${hour}:00`;
});

function CalendarGrid({ currentDate, events, onEventClick, onDateClick }) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  
  const days = [];
  const currentDateObj = new Date(startDate);
  
  for (let i = 0; i < 42; i++) {
    days.push(new Date(currentDateObj));
    currentDateObj.setDate(currentDateObj.getDate() + 1);
  }
  
  const getDayEvents = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateStr);
  };
  
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };
  
  const isCurrentMonth = (date) => {
    return date.getMonth() === month;
  };

  return (
    <div className="grid grid-cols-7 gap-1 p-4">
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
        <div key={day} className="p-2 text-center font-semibold text-muted-foreground">
          {day}
        </div>
      ))}
      
      {days.map((date, index) => {
        const dayEvents = getDayEvents(date);
        const isCurrentMonthDay = isCurrentMonth(date);
        const isTodayDate = isToday(date);
        
        return (
          <div
            key={index}
            className={`min-h-24 p-1 border rounded-lg cursor-pointer hover:bg-accent transition-colors ${
              isCurrentMonthDay ? 'bg-background' : 'bg-muted/30'
            } ${isTodayDate ? 'ring-2 ring-primary' : ''}`}
            onClick={() => onDateClick(date)}
          >
            <div className={`text-sm font-medium mb-1 ${
              isCurrentMonthDay ? 'text-foreground' : 'text-muted-foreground'
            } ${isTodayDate ? 'text-primary font-bold' : ''}`}>
              {date.getDate()}
            </div>
            
            <div className="space-y-1">
              {dayEvents.slice(0, 2).map(event => (
                <div
                  key={event.id}
                  className={`text-xs p-1 rounded text-white cursor-pointer hover:opacity-80 ${event.color}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEventClick(event);
                  }}
                >
                  <div className="font-medium truncate">{event.title}</div>
                  <div className="flex items-center text-white/80">
                    <Clock className="h-2 w-2 mr-1" />
                    {event.time}
                  </div>
                </div>
              ))}
              {dayEvents.length > 2 && (
                <div className="text-xs text-muted-foreground p-1">
                  +{dayEvents.length - 2} more
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function EventDialog({ event, open, onOpenChange, onSave, onDelete }) {
  const [formData, setFormData] = useState({
    title: event?.title || '',
    description: event?.description || '',
    date: event?.date || '',
    time: event?.time || '09:00',
    duration: event?.duration || 60,
    type: event?.type || 'meeting',
    location: event?.location || '',
    attendees: event?.attendees?.join(', ') || ''
  });

  const handleSave = () => {
    const eventData = {
      ...event,
      ...formData,
      id: event?.id || Date.now(),
      attendees: formData.attendees.split(',').map(a => a.trim()).filter(Boolean),
      color: eventTypes.find(type => type.value === formData.type)?.color?.includes('blue') ? 'bg-blue-500' :
             eventTypes.find(type => type.value === formData.type)?.color?.includes('green') ? 'bg-green-500' :
             eventTypes.find(type => type.value === formData.type)?.color?.includes('purple') ? 'bg-purple-500' :
             eventTypes.find(type => type.value === formData.type)?.color?.includes('orange') ? 'bg-orange-500' :
             'bg-gray-500'
    };
    onSave(eventData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{event ? 'Edit Event' : 'Create New Event'}</DialogTitle>
          <DialogDescription>
            {event ? 'Update event details' : 'Add a new event to your calendar'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter event title"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter event description"
              rows={3}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Select value={formData.time} onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map(slot => (
                    <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select 
                value={formData.duration.toString()} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, duration: parseInt(value) }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="90">1.5 hours</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Event Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center">
                        <type.icon className="h-4 w-4 mr-2" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="Enter location or meeting link"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="attendees">Attendees (comma-separated)</Label>
            <Input
              id="attendees"
              value={formData.attendees}
              onChange={(e) => setFormData(prev => ({ ...prev, attendees: e.target.value }))}
              placeholder="John Doe, Jane Smith, ..."
            />
          </div>
        </div>
        
        <DialogFooter className="flex justify-between">
          <div>
            {event && (
              <Button variant="destructive" onClick={() => onDelete(event.id)}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            )}
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {event ? 'Update' : 'Create'} Event
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function EventDetails({ event, open, onOpenChange, onEdit }) {
  if (!event) return null;
  
  const eventType = eventTypes.find(type => type.value === event.type);
  const IconComponent = eventType?.icon || CalendarIcon;
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <IconComponent className="h-5 w-5" />
            <span>{event.title}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Badge className={eventType?.color || "bg-gray-100 text-gray-800"}>
              {eventType?.label || 'Event'}
            </Badge>
          </div>
          
          {event.description && (
            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{event.description}</p>
            </div>
          )}
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(event.date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{event.time} ({event.duration} minutes)</span>
            </div>
            
            {event.location && (
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{event.location}</span>
              </div>
            )}
          </div>
          
          {event.attendees && event.attendees.length > 0 && (
            <div>
              <h4 className="font-medium mb-2 flex items-center">
                <Users className="h-4 w-4 mr-1" />
                Attendees ({event.attendees.length})
              </h4>
              <div className="flex flex-wrap gap-1">
                {event.attendees.map((attendee, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {attendee}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => onEdit(event)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Event
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventDialogOpen, setEventDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setDetailsDialogOpen(true);
  };

  const handleDateClick = (date) => {
    setEditingEvent(null);
    setSelectedEvent({ 
      date: date.toISOString().split('T')[0],
      time: '09:00',
      duration: 60,
      type: 'meeting'
    });
    setEventDialogOpen(true);
  };

  const handleEditEvent = (event) => {
    setDetailsDialogOpen(false);
    setEditingEvent(event);
    setSelectedEvent(event);
    setEventDialogOpen(true);
  };

  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      setEvents(prev => prev.map(event => 
        event.id === eventData.id ? eventData : event
      ));
    } else {
      setEvents(prev => [...prev, eventData]);
    }
    setEventDialogOpen(false);
    setEditingEvent(null);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    setEventDialogOpen(false);
    setDetailsDialogOpen(false);
    setEditingEvent(null);
    setSelectedEvent(null);
  };

  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <TypingAnimation 
          text="Calendar" 
          className="text-3xl font-bold tracking-tight"
          duration={80}
        />
        <p className="text-muted-foreground mt-2">
          Schedule and manage your events with our interactive calendar.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5" />
                  <span>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="icon" onClick={() => navigateMonth(-1)}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentDate(new Date())}>
                    Today
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => navigateMonth(1)}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <Button onClick={() => {
                    setEditingEvent(null);
                    setSelectedEvent({
                      date: new Date().toISOString().split('T')[0],
                      time: '09:00',
                      duration: 60,
                      type: 'meeting'
                    });
                    setEventDialogOpen(true);
                  }}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Event
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <CalendarGrid
                currentDate={currentDate}
                events={events}
                onEventClick={handleEventClick}
                onDateClick={handleDateClick}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
              <CardDescription>Your next scheduled events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map(event => {
                  const eventType = eventTypes.find(type => type.value === event.type);
                  const IconComponent = eventType?.icon || CalendarIcon;
                  
                  return (
                    <div 
                      key={event.id} 
                      className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                      onClick={() => handleEventClick(event)}
                    >
                      <div className={`p-2 rounded-lg ${eventType?.color || 'bg-gray-100'}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })} at {event.time}
                        </p>
                        {event.location && (
                          <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            {event.location}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No upcoming events
                </p>
              )}
            </CardContent>
          </Card>

          {/* Event Types Legend */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Event Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {eventTypes.map(type => {
                const IconComponent = type.icon;
                return (
                  <div key={type.value} className="flex items-center space-x-2">
                    <div className={`p-1 rounded ${type.color}`}>
                      <IconComponent className="h-3 w-3" />
                    </div>
                    <span className="text-sm">{type.label}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Event Dialog */}
      <EventDialog
        event={editingEvent || selectedEvent}
        open={eventDialogOpen}
        onOpenChange={setEventDialogOpen}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
      />

      {/* Event Details Dialog */}
      <EventDetails
        event={selectedEvent}
        open={detailsDialogOpen}
        onOpenChange={setDetailsDialogOpen}
        onEdit={handleEditEvent}
      />
    </div>
  );
}
