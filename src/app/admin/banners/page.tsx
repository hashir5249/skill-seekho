
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import type { Banner } from "@/lib/types";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Trash2, Edit } from "lucide-react";

const bannerSchema = z.object({
  title: z.string().min(3, "Title is required."),
  imageUrl: z.any(),
  buttonText: z.string().min(1, "Button text is required."),
  buttonLink: z.string().min(1, "Button link is required."),
}).refine(data => {
    if (typeof data.imageUrl === 'string') return true;
    return data.imageUrl instanceof File;
}, {
    message: "Image is required.",
    path: ["imageUrl"],
});

export default function AdminBannersPage() {
  const { banners, addBanner, updateBanner, deleteBanner } = useAppContext();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof bannerSchema>>({
    resolver: zodResolver(bannerSchema),
    defaultValues: {
      title: "",
      imageUrl: undefined,
      buttonText: "",
      buttonLink: "/",
    },
  });

  const handleOpenDialog = (banner: Banner | null = null) => {
    setEditingBanner(banner);
    if (banner) {
      form.reset(banner);
      setImagePreview(banner.imageUrl);
    } else {
      form.reset({
        title: "",
        imageUrl: undefined,
        buttonText: "",
        buttonLink: "/",
      });
      setImagePreview(null);
    }
    setIsDialogOpen(true);
  };

  const onSubmit = (values: z.infer<typeof bannerSchema>) => {
    let imageUrl = editingBanner?.imageUrl ?? "";
    if (values.imageUrl instanceof File) {
        imageUrl = URL.createObjectURL(values.imageUrl);
    }

    if (editingBanner) {
      updateBanner({ ...editingBanner, ...values, imageUrl });
      toast({ title: "Banner Updated" });
    } else {
      addBanner({ ...values, imageUrl });
      toast({ title: "Banner Added" });
    }
    setIsDialogOpen(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("imageUrl", file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Manage Banners</h1>
        <Button onClick={() => handleOpenDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Banner
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banners.map((banner) => (
          <Card key={banner.id} className="overflow-hidden">
            <div className="relative w-full h-32">
                <Image src={banner.imageUrl} alt={banner.title} fill className="object-cover" />
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold truncate">{banner.title}</h3>
              <p className="text-sm text-muted-foreground truncate">
                Button: "{banner.buttonText}" &rarr; {banner.buttonLink}
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" onClick={() => handleOpenDialog(banner)}>
                  <Edit className="mr-1 h-3 w-3" /> Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => deleteBanner(banner.id)}>
                   <Trash2 className="mr-1 h-3 w-3" /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingBanner ? "Edit Banner" : "Add New Banner"}</DialogTitle>
            <DialogDescription>
              Fill in the details for the promotional banner.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="imageUrl" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Banner Image</FormLabel>
                        <FormControl>
                            <Input type="file" accept="image/*" onChange={handleImageChange} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                {imagePreview && (
                    <div className="relative aspect-video w-full rounded-md overflow-hidden">
                        <Image src={imagePreview} alt="Banner preview" fill className="object-cover" />
                    </div>
                )}
                <FormField control={form.control} name="buttonText" render={({ field }) => (
                    <FormItem><FormLabel>Button Text</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="buttonLink" render={({ field }) => (
                    <FormItem><FormLabel>Button Link</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                 <DialogFooter>
                    <Button type="submit">Save</Button>
                </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
