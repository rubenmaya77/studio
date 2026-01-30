import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, BarChart, Swords } from 'lucide-react';

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

    const gameHistory = [
        { id: 1, opponent: 'AI Level 5', result: 'Win', pgn: '1. e4 e5 2. Nf3 ...' },
        { id: 2, opponent: 'AI Level 6', result: 'Loss', pgn: '1. d4 d5 2. c4 ...' },
        { id: 3, opponent: 'AI Level 5', result: 'Draw', pgn: '1. e4 c5 2. Nf3 ...' },
    ];

    const achievements = [
        { icon: <Award className="h-6 w-6 text-yellow-500" />, name: 'First Win' },
        { icon: <Award className="h-6 w-6 text-slate-400" />, name: 'Puzzle Solver' },
        { icon: <Award className="h-6 w-6 text-amber-700" />, name: '10 Games Played' },
    ];
    
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader className="flex flex-col items-center text-center">
                            <Avatar className="h-24 w-24 mb-4">
                                {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />}
                                <AvatarFallback>GM</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-2xl font-headline">Magnus C.</CardTitle>
                            <p className="text-muted-foreground">Joined June 2024</p>
                        </CardHeader>
                        <CardContent className="text-center">
                            <Button>Edit Profile</Button>
                        </CardContent>
                    </Card>
                    <Card className="mt-8">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5"/> Achievements</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-4">
                                {achievements.map((ach, index) => (
                                    <div key={index} className="flex flex-col items-center gap-1" title={ach.name}>
                                        {ach.icon}
                                        <span className="text-xs text-muted-foreground">{ach.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">ELO Rating</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold font-headline text-primary">1580</p>
                                <p className="text-sm text-muted-foreground">Peak: 1620</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold flex items-center gap-2"><Swords className="h-5 w-5"/> Games</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-2xl font-bold font-headline">124</p>
                                <p className="text-sm text-muted-foreground">Played</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold flex items-center gap-2"><BarChart className="h-5 w-5"/> Record</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-lg font-bold font-headline">
                                    <span className="text-green-600">60</span>W - <span className="text-red-600">50</span>L - <span className="text-gray-500">14</span>D
                                </p>
                                <p className="text-sm text-muted-foreground">Win Rate: 52%</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Game History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Opponent</TableHead>
                                        <TableHead>Result</TableHead>
                                        <TableHead>Moves</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {gameHistory.map((game) => (
                                        <TableRow key={game.id}>
                                            <TableCell>{game.opponent}</TableCell>
                                            <TableCell className={
                                                game.result === 'Win' ? 'text-green-600' :
                                                game.result === 'Loss' ? 'text-red-600' : 'text-gray-500'
                                            }>{game.result}</TableCell>
                                            <TableCell className="font-code truncate max-w-[150px]">{game.pgn}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm">Review</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
