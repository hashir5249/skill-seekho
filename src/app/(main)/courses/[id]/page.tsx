"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WHATSAPP_LINK } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ShoppingCart } from "lucide-react";

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { courses, user } = useAppContext();
  const { toast } = useToast();

  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    return (
      <div className="container mx-auto py-8 text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <Button onClick={() => router.push('/')} className="mt-4">Go Home</Button>
      </div>
    );
  }

  const handlePurchase = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please log in or create an account to purchase a course.",
      });
      router.push('/login');
      return;
    }
    const message = encodeURIComponent(
      `Hi, I want to purchase the course "${course.title}" for PKR ${course.price}.`
    );
    const whatsappUrl = `${WHATSAPP_LINK}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Courses
      </Button>
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-video">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              data-ai-hint="online course"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <Badge variant="secondary" className="mb-2 w-fit">{course.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-muted-foreground text-lg mb-6 flex-grow">{course.description}</p>
            <div className="mt-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-4xl font-bold text-primary">PKR {course.price.toLocaleString()}</p>
              <Button size="lg" className="w-full sm:w-auto" onClick={handlePurchase}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Purchase Now
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
