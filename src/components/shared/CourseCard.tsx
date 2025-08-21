import Link from "next/link";
import Image from "next/image";
import type { Course } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CourseCardProps {
  course: Course;
  isPurchased?: boolean;
}

export function CourseCard({ course, isPurchased = false }: CourseCardProps) {
  const courseLink = isPurchased ? `/my-courses/${course.id}` : `/courses/${course.id}`;

  return (
    <Link href={courseLink}>
      <Card className="h-full flex flex-col overflow-hidden hover:border-primary transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              data-ai-hint="online course"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="secondary" className="mb-2">{course.category}</Badge>
          <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
        </CardContent>
        {!isPurchased && (
           <CardFooter className="p-4 pt-0">
            <p className="text-xl font-bold text-primary">PKR {course.price.toLocaleString()}</p>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
