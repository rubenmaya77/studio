import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MoveHistoryProps {
  solution: string;
}

export default function MoveHistory({ solution }: MoveHistoryProps) {
    // Basic split for now, can be enhanced to format PGN nicely
  const moves = solution.split(' ');
  const movePairs: string[][] = [];

  for (let i = 0; i < moves.length; i += 2) {
    movePairs.push(moves.slice(i, i + 2));
  }
  
  return (
      <div className="font-code text-sm">
        <div className="grid grid-cols-[auto_1fr_1fr] gap-x-4 gap-y-1">
            {movePairs.map((pair, index) => (
                <React.Fragment key={index}>
                    <div className="text-muted-foreground font-semibold">{index + 1}.</div>
                    <div>{pair[0] || ''}</div>
                    <div>{pair[1] || ''}</div>
                </React.Fragment>
            ))}
        </div>
      </div>
  );
}
