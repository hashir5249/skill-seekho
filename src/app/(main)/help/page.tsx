
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WHATSAPP_LINK } from "@/lib/constants";
import { faqs } from "@/lib/mock-data";
import { MessageSquareQuote, Headset } from "lucide-react";

export default function HelpPage() {
    const handleContactClick = () => {
        const message = encodeURIComponent(
            "Hi, I want to ask some questions about Skills Seekho."
        );
        const whatsappUrl = `${WHATSAPP_LINK}?text=${message}`;
        window.open(whatsappUrl, "_blank");
    }

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <MessageSquareQuote className="mx-auto h-12 w-12 text-primary mb-4" />
          <h1 className="text-4xl font-bold">Help & Support</h1>
          <p className="text-muted-foreground mt-2">
            Find answers to common questions or get in touch with our support team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Frequently Asked Questions</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Accordion type="single" collapsible className="w-full">
                            {faqs.map((faq, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                    {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
        </div>

         <div className="mt-12">
            <Card className="bg-primary/10 border-primary/20">
                <CardHeader className="text-center">
                    <Headset className="mx-auto h-8 w-8 text-primary mb-2" />
                    <CardTitle>Still Have Questions?</CardTitle>
                    <CardDescription className="text-foreground/80">
                        Our support team is here to help. Contact us on WhatsApp for a quick response.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Button size="lg" onClick={handleContactClick}>
                        Contact us on WhatsApp
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
