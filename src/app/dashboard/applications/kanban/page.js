"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import TypingAnimation from "@/components/magicui/typing-animation";
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { 
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Columns3, Plus, MoreHorizontal, User, Calendar, AlertCircle, CheckCircle2, Clock, Flame } from "lucide-react";

const initialColumns = {
  'todo': {
    id: 'todo',
    title: 'To Do',
    color: 'bg-slate-100 border-slate-200',
    tasks: [
      {
        id: 'task-1',
        title: 'Design landing page wireframes',
        description: 'Create initial wireframes for the new product landing page',
        priority: 'high',
        assignee: 'John Doe',
        dueDate: '2024-09-25',
        labels: ['Design', 'UI/UX']
      },
      {
        id: 'task-2',
        title: 'Set up authentication system',
        description: 'Implement user authentication with JWT tokens',
        priority: 'medium',
        assignee: 'Jane Smith',
        dueDate: '2024-09-28',
        labels: ['Backend', 'Security']
      }
    ]
  },
  'in-progress': {
    id: 'in-progress',
    title: 'In Progress',
    color: 'bg-blue-50 border-blue-200',
    tasks: [
      {
        id: 'task-3',
        title: 'Database schema optimization',
        description: 'Optimize queries and add proper indexing',
        priority: 'high',
        assignee: 'Mike Johnson',
        dueDate: '2024-09-22',
        labels: ['Database', 'Performance']
      }
    ]
  },
  'review': {
    id: 'review',
    title: 'Under Review',
    color: 'bg-yellow-50 border-yellow-200',
    tasks: [
      {
        id: 'task-4',
        title: 'API documentation update',
        description: 'Update API docs with new endpoints',
        priority: 'low',
        assignee: 'Sarah Wilson',
        dueDate: '2024-09-30',
        labels: ['Documentation']
      }
    ]
  },
  'done': {
    id: 'done',
    title: 'Done',
    color: 'bg-green-50 border-green-200',
    tasks: [
      {
        id: 'task-5',
        title: 'User profile component',
        description: 'Completed user profile React component',
        priority: 'medium',
        assignee: 'Alex Brown',
        dueDate: '2024-09-20',
        labels: ['Frontend', 'React']
      }
    ]
  }
};

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
};

const priorityIcons = {
  low: Clock,
  medium: AlertCircle,
  high: Flame
};

function TaskCard({ task, isDragging }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const PriorityIcon = priorityIcons[task.priority];

  return (
    <Card 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-sm font-medium leading-tight">{task.title}</CardTitle>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <MoreHorizontal className="h-3 w-3" />
          </Button>
        </div>
        {task.description && (
          <CardDescription className="text-xs">{task.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        <div className="flex flex-wrap gap-1">
          {task.labels.map((label) => (
            <Badge key={label} variant="secondary" className="text-xs">
              {label}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Badge className={`text-xs ${priorityColors[task.priority]}`}>
              <PriorityIcon className="h-3 w-3 mr-1" />
              {task.priority}
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground flex items-center">
            <Calendar className="h-3 w-3 mr-1" />
            {task.dueDate}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <User className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{task.assignee}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function KanbanColumn({ column, tasks }) {
  return (
    <Card className={`w-80 ${column.color}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">{column.title}</CardTitle>
          <Badge variant="outline" className="text-xs">
            {tasks.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 max-h-96 overflow-y-auto">
        <SortableContext items={tasks.map(task => task.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
        <Button variant="outline" className="w-full text-xs h-8">
          <Plus className="h-3 w-3 mr-1" />
          Add Task
        </Button>
      </CardContent>
    </Card>
  );
}

function AddTaskDialog({ columns, onAddTask }) {
  const [open, setOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    columnId: 'todo',
    labels: []
  });

  const handleSubmit = () => {
    if (newTask.title.trim()) {
      const task = {
        ...newTask,
        id: `task-${Date.now()}`,
        labels: newTask.labels.length > 0 ? newTask.labels.split(',').map(l => l.trim()) : []
      };
      onAddTask(task);
      setNewTask({
        title: '',
        description: '',
        priority: 'medium',
        assignee: '',
        dueDate: '',
        columnId: 'todo',
        labels: []
      });
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Add a new task to your kanban board.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              value={newTask.title}
              onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter task title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={newTask.description}
              onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter task description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={newTask.priority} onValueChange={(value) => setNewTask(prev => ({ ...prev, priority: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="column">Column</Label>
              <Select value={newTask.columnId} onValueChange={(value) => setNewTask(prev => ({ ...prev, columnId: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(columns).map((column) => (
                    <SelectItem key={column.id} value={column.id}>
                      {column.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="assignee">Assignee</Label>
            <Input
              id="assignee"
              value={newTask.assignee}
              onChange={(e) => setNewTask(prev => ({ ...prev, assignee: e.target.value }))}
              placeholder="Enter assignee name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="labels">Labels (comma-separated)</Label>
            <Input
              id="labels"
              value={newTask.labels}
              onChange={(e) => setNewTask(prev => ({ ...prev, labels: e.target.value }))}
              placeholder="e.g. Frontend, React, Bug"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function KanbanPage() {
  const [columns, setColumns] = useState(initialColumns);
  const [activeId, setActiveId] = useState(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeTaskId = active.id;
    const overTaskId = over.id;

    // Find source and destination columns
    let sourceColumn = null;
    let destColumn = null;
    let activeTask = null;

    for (const [columnId, column] of Object.entries(columns)) {
      const taskIndex = column.tasks.findIndex(task => task.id === activeTaskId);
      if (taskIndex !== -1) {
        sourceColumn = columnId;
        activeTask = column.tasks[taskIndex];
        break;
      }
    }

    // Check if dropping on a column or task
    for (const [columnId, column] of Object.entries(columns)) {
      if (column.id === overTaskId || column.tasks.some(task => task.id === overTaskId)) {
        destColumn = columnId;
        break;
      }
    }

    if (!sourceColumn || !destColumn || !activeTask) return;

    setColumns(prev => {
      const newColumns = { ...prev };
      
      // Remove task from source column
      newColumns[sourceColumn] = {
        ...newColumns[sourceColumn],
        tasks: newColumns[sourceColumn].tasks.filter(task => task.id !== activeTaskId)
      };

      if (sourceColumn === destColumn) {
        // Reordering within the same column
        const tasks = [...prev[sourceColumn].tasks];
        const activeIndex = tasks.findIndex(task => task.id === activeTaskId);
        const overIndex = tasks.findIndex(task => task.id === overTaskId);
        
        if (activeIndex !== overIndex) {
          const newTasks = arrayMove(tasks, activeIndex, overIndex);
          newColumns[sourceColumn] = {
            ...newColumns[sourceColumn],
            tasks: newTasks
          };
        }
      } else {
        // Moving to a different column
        newColumns[destColumn] = {
          ...newColumns[destColumn],
          tasks: [...newColumns[destColumn].tasks, activeTask]
        };
      }

      return newColumns;
    });
  };

  const handleAddTask = (newTask) => {
    setColumns(prev => ({
      ...prev,
      [newTask.columnId]: {
        ...prev[newTask.columnId],
        tasks: [...prev[newTask.columnId].tasks, newTask]
      }
    }));
  };

  const activeTask = activeId ? 
    Object.values(columns).flatMap(col => col.tasks).find(task => task.id === activeId) : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <TypingAnimation 
            text="Kanban Board" 
            className="text-3xl font-bold tracking-tight"
            duration={80}
          />
          <p className="text-muted-foreground mt-2">
            Drag and drop tasks to manage your workflow efficiently.
          </p>
        </div>
        <AddTaskDialog columns={columns} onAddTask={handleAddTask} />
      </div>

      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {Object.values(columns).map((column) => (
            <KanbanColumn 
              key={column.id} 
              column={column} 
              tasks={column.tasks}
            />
          ))}
        </div>
        
        <DragOverlay>
          {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
