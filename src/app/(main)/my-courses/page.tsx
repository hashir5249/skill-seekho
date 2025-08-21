"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { CourseCard } from "@/components/shared/CourseCard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BookOpen } from "lucide-react";

export default function MyCoursesPage() {
  const { user, purchases, courses } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  if (!user) {
    return null; // Or a loading spinner
  }

  const myPurchases = purchases.filter((p) => p.userId === user.id);
  const myCourses = myPurchases.map((p) => courses.find(c => c.id === p.courseId)).filter(Boolean);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">My Courses</h1>
      {myCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {myCourses.map((course) => (
            course && <CourseCard key={course.id} course={course} isPurchased={true} />
          ))}
        </div>
      ) : (
        <Alert>
          <BookOpen className="h-4 w-4" />
          <AlertTitle>No Courses Yet!</AlertTitle>
          <AlertDescription>
            You haven&apos;t purchased any courses. Once you purchase a course and an admin grants you access, it will appear here.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
