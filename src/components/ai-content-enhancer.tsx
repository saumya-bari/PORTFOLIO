
"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { customizeContent } from '@/ai/flows/content-customization.flow';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, Check } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  content: z.string().min(10, 'Content must be at least 10 characters.'),
  theme: z.string().min(2, 'Theme is required.'),
  stylePreferences: z.string().min(2, 'Style preferences are required.'),
});

type AiContentEnhancerProps = {
  content: string;
  onUpdate: (newContent: string) => void;
  onOpenChange: (open: boolean) => void;
};

export function AiContentEnhancer({ content, onUpdate, onOpenChange }: AiContentEnhancerProps) {
  const [result, setResult] = useState<{ customizedContent: string; explanation: string } | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: content,
      theme: 'Creative Developer, Designer, and Gamer',
      stylePreferences: 'Cinematic, professional, and high-energy',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await customizeContent(values);
      setResult(response);
    } catch (error) {
      console.error('AI customization failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to enhance content. Please try again.',
      });
    }
  }
  
  const handleUseContent = () => {
    if (result) {
      onUpdate(result.customizedContent);
      onOpenChange(false);
      toast({
        title: 'Success',
        description: 'Content has been updated.',
      });
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.customizedContent);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>✨ Enhance Content with AI</DialogTitle>
          <DialogDescription>
            Refine your portfolio's narrative. Provide your content and let AI suggest improvements.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-4 flex-grow">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Original Content</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Your portfolio content..." className="h-40" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="theme"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Theme</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Professional, Playful" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stylePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style Preferences</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Concise, Story-driven" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate
              </Button>
            </form>
          </Form>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">AI Suggestion</h3>
            {form.formState.isSubmitting ? (
              <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
            ) : result ? (
              <div className="space-y-4 rounded-md border p-4 bg-secondary/50">
                <div className="relative">
                  <h4 className="font-semibold mb-2">Customized Content</h4>
                  <p className="text-sm text-muted-foreground">{result.customizedContent}</p>
                   <Button variant="ghost" size="icon" className="absolute top-0 right-0 h-7 w-7" onClick={handleCopy}>
                      {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                   </Button>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Explanation</h4>
                  <p className="text-sm text-muted-foreground">{result.explanation}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                Suggestions will appear here.
              </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleUseContent} disabled={!result}>Use This Content</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
