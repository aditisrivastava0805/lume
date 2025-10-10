import Link from 'next/link';
import { pitches, users } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Mic, Calendar, CircleDollarSign } from 'lucide-react';
import { formatDistanceToNowStrict } from 'date-fns';

export default function PitchRoomsPage() {

  const getBrand = (brandName: string) => {
    return users.find((user) => user.name === brandName);
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Pitch Rooms
          </h1>
          <p className="text-muted-foreground">Live creative matchmaking. Post a challenge, get ideas.</p>
        </div>
        <Button asChild>
          <Link href="/pitch-rooms/new">
            <PlusCircle className="mr-2" />
            Post a Challenge
          </Link>
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {pitches.map((pitch) => {
          const brand = getBrand(pitch.brandName);
          const endDate = new Date(pitch.endDate);
          const timeLeft = formatDistanceToNowStrict(endDate, { addSuffix: true });

          return (
            <Card key={pitch.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <Avatar>
                    <AvatarImage src={brand?.avatar} alt={brand?.name} />
                    <AvatarFallback>{brand?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="font-headline text-xl">{pitch.challengeTitle}</CardTitle>
                    <CardDescription>by {pitch.brandName}</CardDescription>
                  </div>
                </div>
                 <Badge variant="secondary" className="w-fit">{pitch.category}</Badge>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{pitch.challengeDescription}</p>
              </CardContent>
              <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
                 <div className="flex justify-between w-full text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <CircleDollarSign className="h-4 w-4"/>
                        <span className="font-semibold">${pitch.budget.toLocaleString()} Prize</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4"/>
                        <span>Pitch ends {timeLeft}</span>
                    </div>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/pitch-rooms/${pitch.id}`}>
                    <Mic className="mr-2" />
                    Pitch Your Idea
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
