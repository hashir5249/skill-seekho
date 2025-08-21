"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { UserCheck, UserX, Trash2 } from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Invalid email address."),
  courseId: z.string().min(1, "Please select a course."),
});

export default function AdminPermissionsPage() {
  const { courses, users, purchases, grantCourseAccess, revokeCourseAccess } = useAppContext();
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", courseId: "" },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const result = grantCourseAccess(values.email, values.courseId);
    if (result.success) {
      toast({
        title: "Success",
        description: result.message,
      });
      form.reset();
      setSelectedCourseId(values.courseId);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.message,
      });
    }
  };
  
  const usersWithAccess = purchases
    .filter(p => p.courseId === selectedCourseId)
    .map(p => users.find(u => u.id === p.userId))
    .filter(Boolean);

  const handleRevokeAccess = (userId: string, courseId: string) => {
    revokeCourseAccess(userId, courseId);
    toast({
        title: "Access Revoked",
        description: "User access to the course has been revoked.",
    });
    // We need to trigger a re-render, changing the state will do that.
    setSelectedCourseId(currentId => currentId);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Permissions</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Grant Course Access</CardTitle>
              <CardDescription>
                Select a course and enter a user's email to grant them access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="courseId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Course</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {courses.map((course) => (
                              <SelectItem key={course.id} value={course.id}>
                                {course.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>User Email</FormLabel>
                        <FormControl>
                          <Input placeholder="user@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit">Grant Access</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>User Access List</CardTitle>
                    <CardDescription>
                       Select a course to see who has access.
                    </CardDescription>
                    <Select onValueChange={setSelectedCourseId} value={selectedCourseId}>
                        <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select a course to view access" />
                        </SelectTrigger>
                        <SelectContent>
                            {courses.map((course) => (
                                <SelectItem key={course.id} value={course.id}>
                                {course.title}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </CardHeader>
                <CardContent>
                    {selectedCourseId ? (
                        usersWithAccess.length > 0 ? (
                             <div className="space-y-2">
                                {usersWithAccess.map(user => (
                                    user && <div key={user.id} className="flex items-center justify-between p-2 rounded-md border">
                                        <div className="flex items-center gap-2">
                                            <UserCheck className="h-5 w-5 text-green-500" />
                                            <div>
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                        <Button 
                                            variant="destructive" 
                                            size="icon" 
                                            className="h-8 w-8"
                                            onClick={() => handleRevokeAccess(user.id, selectedCourseId)}
                                        >
                                            <Trash2 className="h-4 w-4"/>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <UserX className="mx-auto h-8 w-8 text-muted-foreground mb-2"/>
                                <p className="text-muted-foreground">No users have access to this course yet.</p>
                            </div>
                        )
                    ) : (
                        <div className="text-center py-8">
                             <p className="text-muted-foreground">Please select a course to see the access list.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
