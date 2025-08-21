
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter, useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import Image from "next/image";

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  price: z.coerce.number().min(0, "Price must be a positive number."),
  thumbnail: z.any(),
  category: z.string().min(1, "Category is required."),
}).refine(data => {
    if(typeof data.thumbnail === 'string' && data.thumbnail.startsWith('blob:')) return true;
    if(typeof data.thumbnail === 'string' && data.thumbnail.startsWith('https://placehold.co')) return true;
    return data.thumbnail instanceof File;
}, {
    message: "Thumbnail is required.",
    path: ["thumbnail"],
});

export default function EditCoursePage() {
  const router = useRouter();
  const params = useParams();
  const { courses, updateCourse } = useAppContext();
  const { toast } = useToast();
  const courseId = params.id as string;
  const course = courses.find(c => c.id === courseId);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      thumbnail: undefined,
      category: "",
    },
  });

  useEffect(() => {
    if (course) {
      form.reset({
        title: course.title,
        description: course.description,
        price: course.price,
        category: course.category,
        thumbnail: course.thumbnail,
      });
      setThumbnailPreview(course.thumbnail);
    }
  }, [course, form]);
  
  if (!course) {
    return <div>Course not found.</div>;
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    let thumbnail = course!.thumbnail;
    if (values.thumbnail instanceof File) {
        thumbnail = URL.createObjectURL(values.thumbnail);
    }
    updateCourse({ ...course!, ...values, thumbnail });
    toast({ title: "Course Updated", description: "The course has been updated successfully." });
    router.push("/admin/courses");
  }

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("thumbnail", file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };


  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Edit Course</h1>
      <div className="max-w-2xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (PKR)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="thumbnail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thumbnail</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" onChange={handleThumbnailChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            {thumbnailPreview && (
                <div className="relative aspect-video w-48 rounded-md overflow-hidden">
                    <Image src={thumbnailPreview} alt="Thumbnail preview" fill className="object-cover" />
                </div>
            )}
            <div className="flex gap-2">
              <Button type="submit">Save Changes</Button>
              <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
