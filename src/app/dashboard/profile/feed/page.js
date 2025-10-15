"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  UserCircle, 
  Settings, 
  ArrowLeft,
  Heart,
  MessageCircle,
  Share,
  MoreHorizontal,
  Send,
  Image as ImageIcon,
  Link as LinkIcon,
  Smile,
  MapPin,
  Clock,
  Eye,
  Bookmark,
  Flag,
  Edit,
  Trash2,
  ThumbsUp,
  Reply,
  Zap
} from "lucide-react";

// Mock posts data
const mockPosts = [
  {
    id: 1,
    author: {
      name: "Alexandra Johnson",
      username: "@alexjohnson",
      avatar: "",
      role: "Senior Product Designer"
    },
    content: "Just shipped a major update to our design system! 🎉 The new component library includes 50+ updated components with improved accessibility and better TypeScript support. Huge thanks to the entire design team for making this happen.",
    images: [],
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    shares: 3,
    isLiked: true,
    isBookmarked: false,
    location: "San Francisco, CA",
    tags: ["design-system", "accessibility", "typescript"]
  },
  {
    id: 2,
    author: {
      name: "Michael Chen",
      username: "@mchen",
      avatar: "",
      role: "Frontend Developer"
    },
    content: "Amazing work on the design system update! The new components are so much cleaner and easier to implement. The documentation is fantastic too 👏",
    images: [],
    timestamp: "1 hour ago",
    likes: 12,
    comments: 3,
    shares: 1,
    isLiked: false,
    isBookmarked: true,
    isReply: true,
    replyTo: 1
  },
  {
    id: 3,
    author: {
      name: "Sarah Wilson",
      username: "@swilson",
      avatar: "",
      role: "UX Researcher"
    },
    content: "Conducting user interviews this week for our new mobile app feature. Always fascinating to see how users interact with our designs in real-world scenarios. The insights we're gathering will definitely shape our next iteration.",
    images: [],
    timestamp: "4 hours ago",
    likes: 18,
    comments: 5,
    shares: 2,
    isLiked: true,
    isBookmarked: false,
    tags: ["user-research", "mobile", "ux"]
  },
  {
    id: 4,
    author: {
      name: "Alexandra Johnson",
      username: "@alexjohnson",
      avatar: "",
      role: "Senior Product Designer"
    },
    content: "Mentoring session with our junior designers today focused on design thinking methodologies. It's incredible to see their creative problem-solving approaches - they often come up with solutions I wouldn't have thought of!",
    images: [],
    timestamp: "1 day ago",
    likes: 31,
    comments: 12,
    shares: 5,
    isLiked: true,
    isBookmarked: true,
    tags: ["mentoring", "design-thinking", "team"]
  }
];

// Mock comments data
const mockComments = {
  1: [
    {
      id: 1,
      author: { name: "David Kim", username: "@dkim", avatar: "" },
      content: "This is game-changing! Can't wait to start using the new components in our upcoming project.",
      timestamp: "1 hour ago",
      likes: 5,
      isLiked: true
    },
    {
      id: 2,
      author: { name: "Emma Rodriguez", username: "@erodriguez", avatar: "" },
      content: "The accessibility improvements are fantastic. This will make our products so much more inclusive.",
      timestamp: "45 minutes ago",
      likes: 3,
      isLiked: false
    }
  ],
  3: [
    {
      id: 3,
      author: { name: "Alex Thompson", username: "@athompson", avatar: "" },
      content: "User research is so valuable! Looking forward to seeing how these insights influence the design.",
      timestamp: "3 hours ago",
      likes: 2,
      isLiked: false
    }
  ]
};

export default function ProfileFeedPage() {
  const [posts, setPosts] = useState(mockPosts);
  const [comments, setComments] = useState(mockComments);
  const [newPost, setNewPost] = useState("");
  const [newComment, setNewComment] = useState({});
  const [showComments, setShowComments] = useState({});
  const [filter, setFilter] = useState("all"); // all, my-posts, mentions

  const handleLike = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    );
  };

  const handleBookmark = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, isBookmarked: !post.isBookmarked } : post
      )
    );
  };

  const handleComment = (postId, commentText) => {
    if (!commentText.trim()) return;
    
    const newCommentObj = {
      id: Date.now(),
      author: { name: "Alexandra Johnson", username: "@alexjohnson", avatar: "" },
      content: commentText,
      timestamp: "Just now",
      likes: 0,
      isLiked: false
    };

    setComments(prev => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newCommentObj]
    }));

    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, comments: post.comments + 1 } : post
      )
    );

    setNewComment(prev => ({ ...prev, [postId]: "" }));
  };

  const handleCreatePost = () => {
    if (!newPost.trim()) return;

    const newPostObj = {
      id: Date.now(),
      author: {
        name: "Alexandra Johnson",
        username: "@alexjohnson",
        avatar: "",
        role: "Senior Product Designer"
      },
      content: newPost,
      images: [],
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isBookmarked: false
    };

    setPosts(prev => [newPostObj, ...prev]);
    setNewPost("");
  };

  const toggleComments = (postId) => {
    setShowComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const filteredPosts = posts.filter(post => {
    if (filter === "my-posts") {
      return post.author.username === "@alexjohnson";
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <TypingAnimation 
              text="News Feed" 
              className="text-3xl font-bold tracking-tight"
              duration={80}
            />
            <p className="text-muted-foreground mt-2">
              Share updates, engage with your team, and stay connected.
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Link href="/dashboard/profile/settings">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Feed Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Create Post */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                    AJ
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-4">
                  <Textarea
                    placeholder="What's on your mind, Alexandra?"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="min-h-[100px] resize-none border-0 shadow-none focus-visible:ring-0 text-base"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <ImageIcon className="h-4 w-4 mr-2" />
                        Photo
                      </Button>
                      <Button variant="ghost" size="sm">
                        <LinkIcon className="h-4 w-4 mr-2" />
                        Link
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Smile className="h-4 w-4 mr-2" />
                        Feeling
                      </Button>
                    </div>
                    <ShimmerButton 
                      onClick={handleCreatePost}
                      disabled={!newPost.trim()}
                      size="sm"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Post
                    </ShimmerButton>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filter Tabs */}
          <div className="flex items-center space-x-1 bg-muted p-1 rounded-lg w-fit">
            <Button
              variant={filter === "all" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              All Posts
            </Button>
            <Button
              variant={filter === "my-posts" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter("my-posts")}
            >
              My Posts
            </Button>
            <Button
              variant={filter === "mentions" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter("mentions")}
            >
              Mentions
            </Button>
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="pt-6">
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {post.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold">{post.author.name}</p>
                          <p className="text-sm text-muted-foreground">{post.author.username}</p>
                          <Badge variant="outline" className="text-xs">
                            {post.author.role}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            {post.timestamp}
                          </div>
                          {post.location && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1" />
                              {post.location}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <p className="text-sm leading-relaxed">{post.content}</p>
                    {post.tags && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center space-x-6">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLike(post.id)}
                        className={post.isLiked ? "text-red-500 hover:text-red-600" : ""}
                      >
                        <Heart className={`h-4 w-4 mr-2 ${post.isLiked ? "fill-current" : ""}`} />
                        {post.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleComments(post.id)}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        {post.comments}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="h-4 w-4 mr-2" />
                        {post.shares}
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleBookmark(post.id)}
                      className={post.isBookmarked ? "text-blue-500" : ""}
                    >
                      <Bookmark className={`h-4 w-4 ${post.isBookmarked ? "fill-current" : ""}`} />
                    </Button>
                  </div>

                  {/* Comments Section */}
                  {showComments[post.id] && (
                    <div className="mt-4 pt-4 border-t space-y-4">
                      {/* Existing Comments */}
                      {comments[post.id]?.map((comment) => (
                        <div key={comment.id} className="flex space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={comment.author.avatar} />
                            <AvatarFallback className="text-xs bg-gradient-to-br from-green-500 to-blue-600 text-white">
                              {comment.author.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="bg-muted rounded-lg p-3">
                              <div className="flex items-center space-x-2 mb-1">
                                <p className="font-medium text-sm">{comment.author.name}</p>
                                <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                              </div>
                              <p className="text-sm">{comment.content}</p>
                            </div>
                            <div className="flex items-center space-x-4 mt-2">
                              <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                                <ThumbsUp className="h-3 w-3 mr-1" />
                                {comment.likes}
                              </Button>
                              <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                                <Reply className="h-3 w-3 mr-1" />
                                Reply
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Add Comment */}
                      <div className="flex space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="" />
                          <AvatarFallback className="text-xs bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                            AJ
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex space-x-2">
                          <Input
                            placeholder="Write a comment..."
                            value={newComment[post.id] || ""}
                            onChange={(e) => setNewComment(prev => ({
                              ...prev,
                              [post.id]: e.target.value
                            }))}
                            className="flex-1"
                          />
                          <Button 
                            size="sm" 
                            onClick={() => handleComment(post.id, newComment[post.id])}
                            disabled={!newComment[post.id]?.trim()}
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Activity Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Activity Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Posts Today</span>
                <Badge variant="secondary">2</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Comments</span>
                <Badge variant="secondary">8</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Likes Received</span>
                <Badge variant="secondary">47</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Profile Views</span>
                <Badge variant="secondary">156</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard/profile">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <UserCircle className="h-4 w-4 mr-2" />
                  View Profile
                </Button>
              </Link>
              <Link href="/dashboard/profile/settings">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Settings
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Eye className="h-4 w-4 mr-2" />
                Saved Posts
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Zap className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Trending Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trending Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["design-system", "accessibility", "user-research", "mentoring", "typescript", "mobile", "ux"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
