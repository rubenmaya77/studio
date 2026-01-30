'use server';
/**
 * @fileOverview A personalized chess puzzle generator AI agent.
 *
 * - generatePuzzle - A function that generates a chess puzzle tailored to the user's skill level.
 * - GeneratePuzzleInput - The input type for the generatePuzzle function.
 * - GeneratePuzzleOutput - The return type for the generatePuzzle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePuzzleInputSchema = z.object({
  skillLevel: z
    .number()
    .describe('The ELO rating of the user, used to adjust the puzzle difficulty.'),
  puzzleTheme: z
    .string()
    .describe(
      'The theme of the puzzle, such as mate in 2, endgame, or tactical advantage.'
    ),
});
export type GeneratePuzzleInput = z.infer<typeof GeneratePuzzleInputSchema>;

const GeneratePuzzleOutputSchema = z.object({
  fen: z.string().describe('The FEN representation of the chess position.'),
  solution: z.string().describe('The sequence of moves that solve the puzzle.'),
  objective: z.string().describe('The objective of the puzzle (e.g., mate in 2).'),
  theme: z.string().describe('The theme of the puzzle (e.g., endgame strategy).'),
  explanation: z.string().describe('Explanation of why the solution works.'),
});
export type GeneratePuzzleOutput = z.infer<typeof GeneratePuzzleOutputSchema>;

export async function generatePuzzle(input: GeneratePuzzleInput): Promise<GeneratePuzzleOutput> {
  return generatePuzzleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePuzzlePrompt',
  input: {schema: GeneratePuzzleInputSchema},
  output: {schema: GeneratePuzzleOutputSchema},
  prompt: `You are an expert chess puzzle creator. You will generate a chess puzzle based on the user's skill level and desired puzzle theme.

Skill Level (ELO): {{{skillLevel}}}
Puzzle Theme: {{{puzzleTheme}}}

Generate a valid chess puzzle in FEN notation, provide the solution, the objective, and the puzzle's theme.  Also provide a short explanation of the puzzle and the solution.

Output the puzzle in JSON format according to the output schema. The difficulty of the puzzle should align with the provided skill level.
`,
});

const generatePuzzleFlow = ai.defineFlow(
  {
    name: 'generatePuzzleFlow',
    inputSchema: GeneratePuzzleInputSchema,
    outputSchema: GeneratePuzzleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
