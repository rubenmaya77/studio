'use server';

import { generatePuzzle, GeneratePuzzleInput } from "@/ai/flows/personalized-chess-puzzles";
import { z } from "zod";

const puzzleInputSchema = z.object({
  skillLevel: z.coerce.number().min(400).max(3000),
  puzzleTheme: z.string().min(3),
});

export async function generatePuzzleAction(input: GeneratePuzzleInput) {
    const validatedInput = puzzleInputSchema.safeParse(input);

    if (!validatedInput.success) {
        return { error: 'Invalid input.', data: null };
    }

    try {
        const puzzle = await generatePuzzle(validatedInput.data);
        return { error: null, data: puzzle };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate puzzle. Please try again.', data: null };
    }
}
