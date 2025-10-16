// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Detects environmental anomalies like litter accumulation from user-submitted photos.
 *
 * - detectEnvironmentalAnomalies - A function that handles the detection of environmental anomalies.
 * - DetectEnvironmentalAnomaliesInput - The input type for the detectEnvironmentalAnomalies function.
 * - DetectEnvironmentalAnomaliesOutput - The return type for the detectEnvironmentalAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectEnvironmentalAnomaliesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo taken on the trail, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  routeDescription: z.string().describe('The description of the route the user took.'),
});
export type DetectEnvironmentalAnomaliesInput = z.infer<
  typeof DetectEnvironmentalAnomaliesInputSchema
>;

const DetectEnvironmentalAnomaliesOutputSchema = z.object({
  anomalyDetected: z
    .boolean()
    .describe('Whether or not an environmental anomaly was detected.'),
  anomalyDescription: z
    .string()
    .describe('A description of the environmental anomaly detected.'),
});

export type DetectEnvironmentalAnomaliesOutput = z.infer<
  typeof DetectEnvironmentalAnomaliesOutputSchema
>;

export async function detectEnvironmentalAnomalies(
  input: DetectEnvironmentalAnomaliesInput
): Promise<DetectEnvironmentalAnomaliesOutput> {
  return detectEnvironmentalAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectEnvironmentalAnomaliesPrompt',
  input: {schema: DetectEnvironmentalAnomaliesInputSchema},
  output: {schema: DetectEnvironmentalAnomaliesOutputSchema},
  prompt: `You are an AI assistant specialized in detecting environmental anomalies in photos taken by tourists on trails.

  You will analyze the photo and its metadata to determine if there are any environmental anomalies, such as litter accumulation.

  Based on your analysis, you will set the anomalyDetected output field to true or false. If an anomaly is detected, you will provide a description of the anomaly in the anomalyDescription output field.
  Route Description: {{{routeDescription}}}
  Photo: {{media url=photoDataUri}}`,
});

const detectEnvironmentalAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectEnvironmentalAnomaliesFlow',
    inputSchema: DetectEnvironmentalAnomaliesInputSchema,
    outputSchema: DetectEnvironmentalAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
