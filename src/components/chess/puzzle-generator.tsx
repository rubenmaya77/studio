'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generatePuzzleAction } from '@/app/play/actions';
import type { Puzzle } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { useState } from 'react';

const formSchema = z.object({
  skillLevel: z.number().min(400).max(3000).default(1200),
  puzzleTheme: z.string().min(2, 'Please select a theme.'),
});

type PuzzleGeneratorProps = {
  onPuzzleGenerated: (puzzle: Puzzle | null) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string | null) => void;
  isLoading: boolean;
};

const puzzleThemes = [
    "Mate in 1",
    "Mate in 2",
    "Endgame",
    "Tactical advantage",
    "Defensive move",
    "Opening trap",
    "Fork",
    "Pin",
    "Skewer",
];

export default function PuzzleGenerator({ onPuzzleGenerated, onLoading, onError, isLoading }: PuzzleGeneratorProps) {
  const { toast } = useToast();
  const [elo, setElo] = useState(1200);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skillLevel: 1200,
      puzzleTheme: 'Tactical advantage',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    onLoading(true);
    onError(null);
    onPuzzleGenerated(null);

    const result = await generatePuzzleAction(values);

    onLoading(false);

    if (result.error || !result.data) {
      onError(result.error || 'An unknown error occurred.');
      toast({
        title: 'Error',
        description: result.error || 'Failed to generate puzzle. Please try again.',
        variant: 'destructive',
      });
      return;
    }

    onPuzzleGenerated(result.data);
  }
  
  const handleSliderChange = (value: number[]) => {
    form.setValue('skillLevel', value[0]);
    setElo(value[0]);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate a New Puzzle</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="skillLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Skill Level (ELO): {elo}</FormLabel>
                  <FormControl>
                    <Slider
                      min={400}
                      max={3000}
                      step={50}
                      onValueChange={handleSliderChange}
                      defaultValue={[field.value]}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="puzzleTheme"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Puzzle Theme</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a puzzle theme" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {puzzleThemes.map(theme => (
                        <SelectItem key={theme} value={theme}>
                          {theme}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              <Wand2 className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Puzzle'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
