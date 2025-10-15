import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  BookOpen, 
  Clock, 
  Star, 
  Users, 
  Play,
  CheckCircle,
  Award,
  Download,
  Share2,
  ArrowLeft,
  PlayCircle,
  FileText,
  Video,
  HeadphonesIcon
} from "lucide-react";

// Mock data - in a real app, this would come from an API based on courseId
const courseData = {
  "react-fundamentals": {
    title: "React Fundamentals",
    description: "Learn the basics of React including components, props, state, and event handling. This comprehensive course will take you from a complete beginner to building your first React applications with confidence.",
    instructor: {
      name: "Sarah Johnson",
      bio: "Senior Frontend Developer with 8+ years of experience",
      avatar: "/api/placeholder/60/60"
    },
    duration: "6 hours",
    lessons: 24,
    students: 1250,
    rating: 4.8,
    reviews: 234,
    level: "Beginner",
    category: "Frontend",
    progress: 65,
    enrolled: true,
    completed: false,
    lastWatched: "Building Your First Component",
    curriculum: [
      {
        section: "Getting Started",
        lessons: [
          { id: 1, title: "Introduction to React", type: "video", duration: "15 min", completed: true },
          { id: 2, title: "Setting Up Your Environment", type: "video", duration: "20 min", completed: true },
          { id: 3, title: "Your First React App", type: "video", duration: "25 min", completed: true }
        ]
      },
      {
        section: "React Components",
        lessons: [
          { id: 4, title: "Understanding Components", type: "video", duration: "18 min", completed: true },
          { id: 5, title: "JSX Fundamentals", type: "video", duration: "22 min", completed: true },
          { id: 6, title: "Building Your First Component", type: "video", duration: "30 min", completed: false, current: true }
        ]
      },
      {
        section: "Props and State",
        lessons: [
          { id: 7, title: "Working with Props", type: "video", duration: "25 min", completed: false },
          { id: 8, title: "State Management", type: "video", duration: "35 min", completed: false },
          { id: 9, title: "Event Handling", type: "video", duration: "28 min", completed: false }
        ]
      },
      {
        section: "Advanced Concepts",
        lessons: [
          { id: 10, title: "Component Lifecycle", type: "video", duration: "40 min", completed: false },
          { id: 11, title: "Hooks Introduction", type: "video", duration: "45 min", completed: false },
          { id: 12, title: "Final Project", type: "assignment", duration: "2 hours", completed: false }
        ]
      }
    ],
    skills: ["React", "JavaScript", "ES6", "JSX", "Component Architecture"],
    requirements: ["Basic HTML/CSS knowledge", "JavaScript fundamentals", "Web browser"]
  }
};

const getTypeIcon = (type) => {
  switch (type) {
    case "video":
      return <Video className="h-4 w-4" />;
    case "audio":
      return <HeadphonesIcon className="h-4 w-4" />;
    case "assignment":
      return <FileText className="h-4 w-4" />;
    default:
      return <PlayCircle className="h-4 w-4" />;
  }
};

export default function CoursePage({ params }) {
  const course = courseData[params.courseId];
  
  if (!course) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Course Not Found</h2>
          <p className="text-muted-foreground mb-4">The course you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/dashboard/account/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const completedLessons = course.curriculum.reduce((total, section) => 
    total + section.lessons.filter(lesson => lesson.completed).length, 0
  );
  
  const totalLessons = course.curriculum.reduce((total, section) => 
    total + section.lessons.length, 0
  );

  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <Link 
        href="/dashboard/account/courses" 
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to All Courses
      </Link>

      {/* Course Header */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div>
            <TypingAnimation 
              text={course.title}
              className="text-3xl font-bold tracking-tight"
              duration={120}
            />
            <p className="text-muted-foreground mt-2 text-lg">
              {course.description}
            </p>
          </div>

          {/* Course Stats */}
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Star className="mr-1 h-4 w-4 text-yellow-500 fill-current" />
              <span>{course.rating} ({course.reviews} reviews)</span>
            </div>
            <div className="flex items-center">
              <Users className="mr-1 h-4 w-4" />
              <span>{course.students} students</span>
            </div>
            <div className="flex items-center">
              <Clock className="mr-1 h-4 w-4" />
              <span>{course.duration}</span>
            </div>
            <Badge>{course.level}</Badge>
          </div>

          {course.enrolled && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Your Progress</h3>
                    <p className="text-sm text-muted-foreground">
                      {completedLessons} of {totalLessons} lessons completed
                    </p>
                  </div>
                  <AnimatedGradientText>
                    {Math.round((completedLessons / totalLessons) * 100)}% Complete
                  </AnimatedGradientText>
                </div>
                <Progress value={(completedLessons / totalLessons) * 100} className="h-3" />
                {course.lastWatched && (
                  <p className="text-sm text-muted-foreground mt-3">
                    Last watched: {course.lastWatched}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Course Action Card */}
        <div>
          <Card className="sticky top-4">
            <CardContent className="p-0">
              {/* Course Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-t-lg flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-muted-foreground" />
              </div>
              
              <div className="p-6 space-y-4">
                {course.enrolled ? (
                  <div className="space-y-3">
                    <ShimmerButton className="w-full">
                      <Play className="mr-2 h-4 w-4" />
                      Continue Learning
                    </ShimmerButton>
                    {course.completed && (
                      <Button variant="outline" className="w-full">
                        <Award className="mr-2 h-4 w-4" />
                        Download Certificate
                      </Button>
                    )}
                  </div>
                ) : (
                  <ShimmerButton className="w-full">
                    Enroll Now
                  </ShimmerButton>
                )}
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>

                <Separator />

                {/* Course Details */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lessons:</span>
                    <span>{course.lessons}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Level:</span>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span>{course.category}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Course Content */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {/* Course Curriculum */}
          <Card>
            <CardHeader>
              <CardTitle>Course Curriculum</CardTitle>
              <CardDescription>
                {totalLessons} lessons • {course.duration} total
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.curriculum.map((section, sectionIndex) => (
                <div key={sectionIndex} className="space-y-2">
                  <h4 className="font-semibold text-base">{section.section}</h4>
                  <div className="space-y-2">
                    {section.lessons.map((lesson) => (
                      <div 
                        key={lesson.id} 
                        className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                          lesson.current 
                            ? 'bg-primary/10 border-primary' 
                            : 'hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          {lesson.completed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-muted-foreground"></div>
                          )}
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(lesson.type)}
                            <span className="font-medium">{lesson.title}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{lesson.duration}</span>
                          {course.enrolled && (
                            <Button variant="ghost" size="sm">
                              {lesson.completed ? 'Rewatch' : 'Start'}
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Instructor */}
          <Card>
            <CardHeader>
              <CardTitle>Instructor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {course.instructor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold">{course.instructor.name}</p>
                  <p className="text-sm text-muted-foreground">{course.instructor.bio}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What You'll Learn */}
          <Card>
            <CardHeader>
              <CardTitle>What You&apos;ll Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {course.skills.map((skill, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {course.requirements.map((req, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></div>
                    <span className="text-sm">{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
