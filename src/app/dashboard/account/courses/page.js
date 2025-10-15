import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  BookOpen, 
  Search, 
  Filter, 
  Clock, 
  Star, 
  Users, 
  Play,
  CheckCircle,
  Award,
  TrendingUp
} from "lucide-react";

const courses = [
  {
    id: "react-fundamentals",
    title: "React Fundamentals",
    description: "Learn the basics of React including components, props, state, and event handling.",
    instructor: "Sarah Johnson",
    duration: "6 hours",
    lessons: 24,
    students: 1250,
    rating: 4.8,
    level: "Beginner",
    category: "Frontend",
    image: "/api/placeholder/300/200",
    progress: 65,
    enrolled: true,
    completed: false
  },
  {
    id: "advanced-javascript",
    title: "Advanced JavaScript",
    description: "Deep dive into JavaScript concepts like closures, async/await, and ES6+ features.",
    instructor: "Mike Chen",
    duration: "8 hours",
    lessons: 32,
    students: 890,
    rating: 4.9,
    level: "Advanced",
    category: "JavaScript",
    image: "/api/placeholder/300/200",
    progress: 100,
    enrolled: true,
    completed: true
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Principles",
    description: "Master the fundamentals of user interface and user experience design.",
    instructor: "Emily Davis",
    duration: "10 hours",
    lessons: 40,
    students: 2100,
    rating: 4.7,
    level: "Intermediate",
    category: "Design",
    image: "/api/placeholder/300/200",
    progress: 25,
    enrolled: true,
    completed: false
  },
  {
    id: "node-js-backend",
    title: "Node.js Backend Development",
    description: "Build robust backend applications with Node.js, Express, and MongoDB.",
    instructor: "David Wilson",
    duration: "12 hours",
    lessons: 48,
    students: 756,
    rating: 4.6,
    level: "Intermediate",
    category: "Backend",
    image: "/api/placeholder/300/200",
    progress: 0,
    enrolled: false,
    completed: false
  },
  {
    id: "python-data-science",
    title: "Python for Data Science",
    description: "Learn Python programming with focus on data analysis and machine learning.",
    instructor: "Lisa Zhang",
    duration: "15 hours",
    lessons: 60,
    students: 1800,
    rating: 4.9,
    level: "Intermediate",
    category: "Data Science",
    image: "/api/placeholder/300/200",
    progress: 40,
    enrolled: true,
    completed: false
  },
  {
    id: "aws-cloud-computing",
    title: "AWS Cloud Computing",
    description: "Master Amazon Web Services and cloud architecture fundamentals.",
    instructor: "Robert Brown",
    duration: "20 hours",
    lessons: 75,
    students: 920,
    rating: 4.8,
    level: "Advanced",
    category: "Cloud",
    image: "/api/placeholder/300/200",
    progress: 0,
    enrolled: false,
    completed: false
  }
];

const categories = ["All", "Frontend", "Backend", "JavaScript", "Design", "Data Science", "Cloud"];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

const getLevelColor = (level) => {
  switch (level) {
    case "Beginner":
      return "bg-green-100 text-green-800";
    case "Intermediate":
      return "bg-yellow-100 text-yellow-800";
    case "Advanced":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getProgressColor = (progress) => {
  if (progress === 100) return "bg-green-500";
  if (progress >= 50) return "bg-blue-500";
  if (progress > 0) return "bg-yellow-500";
  return "bg-gray-300";
};

export default function CoursesPage() {
  const enrolledCourses = courses.filter(course => course.enrolled);
  const completedCourses = courses.filter(course => course.completed);
  const inProgressCourses = courses.filter(course => course.enrolled && !course.completed);

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="All Courses" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Explore and continue your learning journey with our comprehensive courses.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📚 {enrolledCourses.length} Enrolled
          </AnimatedGradientText>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            <p className="text-xs text-muted-foreground">Active learning</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCourses.length}</div>
            <p className="text-xs text-muted-foreground">Certificates earned</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCourses.length}</div>
            <p className="text-xs text-muted-foreground">Continue learning</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">Total hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search courses..." className="pl-8" />
            </div>
            
            <div className="flex items-center space-x-2">
              <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="group hover:shadow-lg transition-shadow duration-200">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-t-lg flex items-center justify-center">
                <BookOpen className="h-12 w-12 text-muted-foreground" />
              </div>
              
              {course.enrolled && (
                <div className="absolute top-2 right-2">
                  {course.completed ? (
                    <Badge className="bg-green-500">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      Completed
                    </Badge>
                  ) : (
                    <Badge className="bg-blue-500">Enrolled</Badge>
                  )}
                </div>
              )}
              
              <div className="absolute top-2 left-2">
                <Badge className={getLevelColor(course.level)}>
                  {course.level}
                </Badge>
              </div>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline">{course.category}</Badge>
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <span className="text-sm text-muted-foreground">{course.rating}</span>
                </div>
              </div>
              
              <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                <Link href={`/dashboard/account/courses/${course.id}`}>
                  {course.title}
                </Link>
              </CardTitle>
              
              <CardDescription className="line-clamp-2">
                {course.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Clock className="mr-1 h-3 w-3" />
                  {course.duration}
                </span>
                <span className="flex items-center">
                  <Users className="mr-1 h-3 w-3" />
                  {course.students}
                </span>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>By {course.instructor}</p>
                <p>{course.lessons} lessons</p>
              </div>
              
              {course.enrolled && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress 
                    value={course.progress} 
                    className={`h-2 ${getProgressColor(course.progress)}`}
                  />
                </div>
              )}
              
              <div className="flex space-x-2">
                {course.enrolled ? (
                  <Link href={`/dashboard/account/courses/${course.id}`} className="flex-1">
                    <Button className="w-full">
                      {course.completed ? (
                        <>
                          <Award className="mr-2 h-4 w-4" />
                          View Certificate
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Continue Learning
                        </>
                      )}
                    </Button>
                  </Link>
                ) : (
                  <ShimmerButton className="w-full">
                    Enroll Now
                  </ShimmerButton>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
