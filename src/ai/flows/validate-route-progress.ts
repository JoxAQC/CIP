'use server';

/**
 * @fileOverview A flow to validate the user's route progress based on uploaded photos and metadata.
 *
 * - validateRouteProgress - A function that handles the route progress validation process.
 * - ValidateRouteProgressInput - The input type for the validateRouteProgress function.
 * - ValidateRouteProgressOutput - The return type for the validateRouteProgress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateRouteProgressInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo taken along the route, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  latitude: z.number().describe('The latitude of the photo taken.'),
  longitude: z.number().describe('The longitude of the photo taken.'),
  routeId: z.string().describe('The ID of the route the user is following.'),
  waypointId: z.string().describe('The ID of the waypoint the user is claiming to have reached.'),
});
export type ValidateRouteProgressInput = z.infer<typeof ValidateRouteProgressInputSchema>;

const ValidateRouteProgressOutputSchema = z.object({
  isValidProgress: z
    .boolean()
    .describe('Whether the photo and metadata confirm the user has reached the claimed waypoint.'),
  anomaliesDetected: z.array(z.string()).describe('A list of any anomalies detected in the image, such as litter.'),
  vicunaPointsAwarded: z.number().describe('The number of vicuña points awarded for reaching this waypoint.'),
});
export type ValidateRouteProgressOutput = z.infer<typeof ValidateRouteProgressOutputSchema>;

export async function validateRouteProgress(
  input: ValidateRouteProgressInput
): Promise<ValidateRouteProgressOutput> {
  return validateRouteProgressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateRouteProgressPrompt',
  input: {schema: ValidateRouteProgressInputSchema},
  output: {schema: ValidateRouteProgressOutputSchema},
  prompt: `You are an AI assistant that validates a user's progress along a pre-defined route.

The user has provided a photo, its GPS coordinates, the route ID, and the waypoint ID they are claiming to have reached.

Your task is to determine if the provided information confirms that the user has indeed reached the claimed waypoint on the specified route.

You should also analyze the photo for any anomalies, such as litter (basura), damage to the environment, or other issues.

Based on your validation, you will also award the user a certain number of Vicuña Points for reaching the waypoint.

Route ID: {{{routeId}}}
Waypoint ID: {{{waypointId}}}
Latitude: {{{latitude}}}
Longitude: {{{longitude}}}
Photo: {{media url=photoDataUri}}

Consider:
* Whether the location of the photo seems plausible for the waypoint, given the route.
* Whether the photo contains any visual evidence that confirms or denies the user's claim.
* Whether the photo reveals any anomalies that need to be reported.

Output a JSON object with the following keys:
* isValidProgress: true if the user's progress is validated, false otherwise.
* anomaliesDetected: An array of strings describing any anomalies detected in the photo. If no anomalies are detected, return an empty array.
* vicunaPointsAwarded: The number of Vicuña Points to award the user. Award between 1 and 10 points. A default, reasonable number of points if everything seems normal is 5.

Ensure the isValidProgress field is accurate. If the user is trying to cheat the system, set isValidProgress to false and set anomaliesDetected to a message saying that you have detected cheating.
`,
});

const validateRouteProgressFlow = ai.defineFlow(
  {
    name: 'validateRouteProgressFlow',
    inputSchema: ValidateRouteProgressInputSchema,
    outputSchema: ValidateRouteProgressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
