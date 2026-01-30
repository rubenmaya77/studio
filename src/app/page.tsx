import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrainCircuit, Puzzle, Trophy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-chess');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[60vh] md:h-[75vh] flex items-center justify-center text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative container px-4 md:px-6 z-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tighter text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Grandmaster AI Chess
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/90 md:text-xl">
              Elevate your game. Play against a world-class AI, solve personalized puzzles, and analyze your games like a pro.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/play">Play Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center text-center p-6">
                <BrainCircuit className="w-12 h-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold font-headline">Advanced AI Opponent</h3>
                <p className="mt-2 text-muted-foreground">
                  Challenge our AI with adjustable difficulty levels, from beginner to grandmaster strength.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center text-center p-6">
                <Puzzle className="w-12 h-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold font-headline">Personalized Puzzles</h3>
                <p className="mt-2 text-muted-foreground">
                  Sharpen your tactical vision with AI-generated puzzles tailored to your skill level and weaknesses.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center text-center p-6">
                <Trophy className="w-12 h-12 mb-4 text-primary" />
                <h3 className="text-xl font-bold font-headline">Track Your Progress</h3>
                <p className="mt-2 text-muted-foreground">
                  Monitor your ELO rating, review your game history, and unlock achievements as you improve.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p>&copy; {new Date().getFullYear()} Grandmaster AI Chess. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
