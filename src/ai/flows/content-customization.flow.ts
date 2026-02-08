'use server';

/**
 * @fileOverview An AI-powered tool that suggests improvements and customizations to portfolio content.
 *
 * - customizeContent - A function that handles the content customization process.
 * - CustomizeContentInput - The input type for the customizeContent function.
 * - CustomizeContentOutput - The return type for the customizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeContentInputSchema = z.object({
  content: z.string().describe('The portfolio content to be customized.'),
  theme: z.string().describe('The overall theme of the portfolio.'),
  stylePreferences: z.string().describe('Specific style preferences for the content.'),
});
export type CustomizeContentInput = z.infer<typeof CustomizeContentInputSchema>;

const CustomizeContentOutputSchema = z.object({
  customizedContent: z.string().describe('The AI-customized portfolio content.'),
  explanation: z.string().describe('Explanation of the AI customizations applied.'),
});
export type CustomizeContentOutput = z.infer<typeof CustomizeContentOutputSchema>;

export async function customizeContent(input: CustomizeContentInput): Promise<CustomizeContentOutput> {
  return customizeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeContentPrompt',
  input: {schema: CustomizeContentInputSchema},
  output: {schema: CustomizeContentOutputSchema},
  prompt: `You are an AI assistant specializing in enhancing portfolio content.  Given the original content, desired theme, and style preferences, provide an improved version of the content along with a clear explanation of the changes you made. The goal is to make the content more engaging and effective for potential employers or clients.

Original Content: {{{content}}}
Theme: {{{theme}}}
Style Preferences: {{{stylePreferences}}}

Customized Content (remember to rewrite the original content incorporating the theme and style preferences provided, so that the person sounds like a creative professional):

Explanation of Customizations: `,
});

const customizeContentFlow = ai.defineFlow(
  {
    name: 'customizeContentFlow',
    inputSchema: CustomizeContentInputSchema,
    outputSchema: CustomizeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
