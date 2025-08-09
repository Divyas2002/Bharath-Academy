"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  getPersonalizedRecommendations,
  PersonalizedRecommendationsOutput,
} from "@/ai/flows/personalized-recommendations";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Lightbulb } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  studentId: z.string().min(1, "Student ID is required."),
  learningMaterial: z.string().min(1, "Learning material is required."),
  progressData: z
    .string()
    .min(10, "Please provide more details on your progress."),
  comprehensionLevel: z.enum(["Beginner", "Intermediate", "Advanced"]),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiTutor() {
  const [recommendations, setRecommendations] =
    useState<PersonalizedRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentId: "student-123",
      learningMaterial: "React Hooks",
      progressData: "Completed introduction and useState lessons. Scored 75% on the first quiz. Found useEffect a bit confusing.",
      comprehensionLevel: "Beginner",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await getPersonalizedRecommendations({
        ...data,
        comprehensionLevel: data.comprehensionLevel.toLowerCase(),
      });
      setRecommendations(result);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="mx-auto max-w-4xl">
        <Card className="overflow-hidden shadow-xl">
          <CardHeader className="bg-primary/10 p-6">
            <div className="flex items-center gap-4">
              <Sparkles className="w-8 h-8 text-primary" />
              <div>
                <CardTitle className="text-2xl font-headline">AI-Powered Tutoring Tool</CardTitle>
                <CardDescription>
                  Get personalized recommendations to boost your learning.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="studentId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., student-123" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="learningMaterial"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Learning Material</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., React Hooks" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="comprehensionLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comprehension Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your comprehension level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">
                            Intermediate
                          </SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="progressData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Progress & Doubts</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your progress, quiz scores, and any topics you find confusing."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <CardFooter className="px-0 pt-6 pb-0">
                  <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Get Recommendations
                      </>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </CardContent>
        </Card>

        {recommendations && recommendations.recommendations.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-center mb-8 font-headline">
              Your Personalized Plan
            </h2>
            <div className="grid gap-6">
              {recommendations.recommendations.map((rec, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                        <Lightbulb className="w-6 h-6 text-accent" />
                        <CardTitle className="font-headline">{rec.title}</CardTitle>
                       </div>
                       <span className="text-xs font-semibold uppercase text-primary bg-primary/20 px-2 py-1 rounded-full">{rec.type}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{rec.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="link" className="p-0 h-auto">
                      <Link href={rec.url} target="_blank" rel="noopener noreferrer">
                        Start this {rec.type}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
