
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, PlayCircle, PlusCircle, Trash2, Film } from "lucide-react";
import { useState } from "react";

const lectureFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  video: z.any().refine((file) => file instanceof File, "Video is required."),
});

export default function ManageClassesPage() {
  const router = useRouter();
  const params = useParams();
  const { courses, addLecture } = useAppContext();
  const { toast } = useToast();
  const courseId = params.id as string;
  const course = courses.find((c) => c.id === courseId);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof lectureFormSchema>>({
    resolver: zodResolver(lectureFormSchema),
    defaultValues: {
      title: "",
      video: undefined,
    },
  });

  if (!course) {
    return <div>Course not found.</div>;
  }

  function onSubmit(values: z.infer<typeof lectureFormSchema>) {
    const videoUrl = URL.createObjectURL(values.video);
    addLecture(courseId, { title: values.title, videoUrl });
    toast({
      title: "Lecture Added",
      description: "The new lecture has been added to the course.",
    });
    form.reset();
    setVideoFileName(null);
  }

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("video", file);
      setVideoFileName(file.name);
    }
  };

  return (
    <div>
       <Button variant="ghost" onClick={() => router.push('/admin/courses')} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Courses
      </Button>
      <h1 className="text-3xl font-bold mb-2">Manage Classes</h1>
      <p className="text-muted-foreground mb-8">For: {course.title}</p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5"/> Add New Lecture</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lecture Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Introduction to SEO" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="video"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lecture Video</FormLabel>
                        <FormControl>
                          <Input type="file" accept="video/*" onChange={handleVideoChange} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {videoFileName && (
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                        <Film className="h-4 w-4" />
                        <span>{videoFileName}</span>
                    </div>
                  )}
                  <Button type="submit">Add Lecture</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div>
           <Card>
            <CardHeader>
                <CardTitle>Existing Lectures</CardTitle>
                <CardDescription>{course.lectures.length} lectures in this course.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {course.lectures.length > 0 ? course.lectures.map(lecture => (
                        <div key={lecture.id} className="flex items-center justify-between p-2 rounded-md border">
                            <div className="flex items-center gap-2">
                                <PlayCircle className="h-4 w-4 text-muted-foreground"/>
                                <span>{lecture.title}</span>
                            </div>
                             <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" disabled>
                                <Trash2 className="h-4 w-4"/>
                            </Button>
                        </div>
                    )) : <p className="text-sm text-muted-foreground">No lectures have been added yet.</p>}
                </div>
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
