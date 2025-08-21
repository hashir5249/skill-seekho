"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import type { Lecture } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, PlayCircle, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CourseViewerPage() {
  const params = useParams();
  const router = useRouter();
  const { user, purchases, courses } = useAppContext();
  const courseId = params.id as string;

  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  const course = courses.find((c) => c.id === courseId);
  const hasAccess = user && purchases.some(p => p.userId === user.id && p.courseId === courseId);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    } else if (course && !hasAccess) {
      router.replace("/my-courses");
    }
  }, [user, hasAccess, course, router]);
  
  useEffect(() => {
    if (course && course.lectures.length > 0) {
      setSelectedLecture(course.lectures[0]);
    }
  }, [course]);

  if (!user || !course) {
    return null; // Or a loading spinner
  }

  if (!hasAccess) {
    return (
       <div className="container mx-auto py-8 text-center">
        <Lock className="mx-auto h-12 w-12 text-destructive mb-4" />
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You do not have permission to view this course.</p>
        <Button onClick={() => router.push('/my-courses')} className="mt-4">Go to My Courses</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to My Courses
      </Button>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedLecture ? (
                <div className="space-y-4">
                  <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
                    <iframe
                      width="100%"
                      height="100%"
                      src={selectedLecture.videoUrl}
                      title={selectedLecture.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <h2 className="text-2xl font-semibold">{selectedLecture.title}</h2>
                </div>
              ) : (
                <Alert>
                  <PlayCircle className="h-4 w-4" />
                  <AlertTitle>No Lectures Available</AlertTitle>
                  <AlertDescription>
                    The instructor has not added any lectures to this course yet.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Course Lectures</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {course.lectures.map((lecture) => (
                    <Button
                      key={lecture.id}
                      variant="ghost"
                      onClick={() => setSelectedLecture(lecture)}
                      className={cn(
                        "w-full justify-start text-left h-auto",
                        selectedLecture?.id === lecture.id && "bg-accent text-accent-foreground"
                      )}
                    >
                      <PlayCircle className="mr-2 h-4 w-4 shrink-0" />
                      {lecture.title}
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
