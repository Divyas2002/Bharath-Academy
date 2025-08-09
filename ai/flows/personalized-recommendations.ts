'use server';

/**
 * @fileOverview A personalized recommendation AI agent that analyzes a student's progress and comprehension
 * to provide personalized recommendations for lessons, quizzes, and assignments.
 *
 * - getPersonalizedRecommendations - A function that handles the personalized recommendations process.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  learningMaterial: z.string().describe('The learning material the student is currently studying.'),
  progressData: z.string().describe('The student\u2019s progress data, including completed lessons, quiz scores, and assignment grades.'),
  comprehensionLevel: z.string().describe('The student\u2019s comprehension level of the material (e.g., beginner, intermediate, advanced).'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      type: z.string().describe('The type of recommendation (e.g., lesson, quiz, assignment).'),
      title: z.string().describe('The title of the recommended resource.'),
      description: z.string().describe('A brief description of the recommended resource.'),
      url: z.string().describe('The URL of the recommended resource.'),
    })
  ).describe('A list of personalized recommendations for the student.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI tutoring tool that analyzes a student's progress and comprehension of the material.
  Based on the student's progress data, comprehension level, and the learning material they are currently studying, you will provide personalized recommendations for lessons, quizzes, and assignments that will help them improve.

  Student ID: {{{studentId}}}
  Learning Material: {{{learningMaterial}}}
  Progress Data: {{{progressData}}}
  Comprehension Level: {{{comprehensionLevel}}}

  Provide a list of personalized recommendations for the student. Each recommendation should include the type, title, description, and URL of the recommended resource.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
