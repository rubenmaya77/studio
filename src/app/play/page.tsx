'use client';

import { useState } from 'react';
import Chessboard from '@/components/chess/chessboard';
import MoveHistory from '@/components/chess/move-history';
import PuzzleGenerator from '@/components/chess/puzzle-generator';
import type { Puzzle } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// Default FEN for starting position
const STARTING_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export default function PlayPage() {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePuzzleGenerated = (newPuzzle: Puzzle | null) => {
    setPuzzle(newPuzzle);
    if(newPuzzle) {
      setError(null);
    }
  };

  const handleLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const handleError = (error: string | null) => {
    setError(error);
  };

  return (
    <div className="container mx-auto p-4 flex-grow">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="shadow-lg">
            <CardContent className="p-2 sm:p-4">
              <Chessboard fen={puzzle?.fen ?? STARTING_FEN} />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-4">
          <PuzzleGenerator
            onPuzzleGenerated={handlePuzzleGenerated}
            onLoading={handleLoading}
            onError={handleError}
            isLoading={isLoading}
          />

          {error && <Card className="border-destructive"><CardContent className="p-4 text-destructive">{error}</CardContent></Card>}

          {isLoading && (
            <Card>
              <CardContent className="p-4 text-center">
                <p>Generating new puzzle...</p>
              </CardContent>
            </Card>
          )}

          {puzzle && (
            <Card>
              <CardHeader>
                <CardTitle>{puzzle.theme}: {puzzle.objective}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="explanation">
                    <AccordionTrigger>Explanation</AccordionTrigger>
                    <AccordionContent>
                      {puzzle.explanation}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="solution">
                    <AccordionTrigger>Show Solution</AccordionTrigger>
                    <AccordionContent>
                        <MoveHistory solution={puzzle.solution} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
