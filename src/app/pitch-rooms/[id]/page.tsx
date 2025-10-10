import { pitches, users, messages } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Calendar, CircleDollarSign, Send, FileText, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';


export default function PitchRoomPage({ params }: { params: { id: string } }) {
  const pitch = pitches.find((p) => p.id === params.id);
  
  if (!pitch) {
    return (
      <div className="flex-1 p-8 text-center">
        <h1 className="text-2xl font-bold">Pitch Room not found</h1>
        <p className="text-muted-foreground">This challenge may have been removed or the link is incorrect.</p>
      </div>
    )
  }

  const brand = users.find((user) => user.name === pitch.brandName);
  const endDate = new Date(pitch.endDate);
  const timeLeft = formatDistanceToNowStrict(endDate, { addSuffix: true });
  const currentUser = users.find(u => u.id === 'user-1'); // Placeholder for logged-in creative
  const otherUser = brand; // The brand is the other user in this chat context

  return (
    <div className="flex-1 grid lg:grid-cols-3 gap-8 p-4 md:p-6 lg:p-8">
      {/* Left Column: Challenge Details & Pitch Submission */}
      <div className="lg:col-span-1 flex flex-col gap-8">
        <Card>
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={brand?.avatar} alt={brand?.name} />
                  <AvatarFallback>{brand?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className='flex-1'>
                  <CardTitle className="font-headline text-2xl">{pitch.challengeTitle}</CardTitle>
                  <CardDescription>by {pitch.brandName}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Badge variant="secondary" className="w-fit">{pitch.category}</Badge>
              <p className="text-muted-foreground">{pitch.challengeDescription}</p>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CircleDollarSign className="h-4 w-4"/>
                    <span className="font-semibold">${pitch.budget.toLocaleString()} Prize</span>
                </div>
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4"/>
                    <span>Pitch ends {timeLeft} on {format(endDate, 'PPP')}</span>
                </div>
            </CardFooter>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Pitch Your Idea</CardTitle>
                <CardDescription>Submit your concept for this challenge.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea placeholder="Describe your campaign idea, approach, and why you're a great fit..." rows={5}/>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon"><ImageIcon /></Button>
                    <Button variant="outline" size="icon"><LinkIcon /></Button>
                    <Button variant="outline" size="icon"><FileText /></Button>
                </div>
                <Button className="w-full">
                    <Send className="mr-2"/>
                    Submit Pitch
                </Button>
            </CardContent>
        </Card>
      </div>

      {/* Right Column: Pitches & Chat */}
      <div className="lg:col-span-2 flex flex-col bg-muted/30 border rounded-lg">
        {/* This will eventually list all pitches. For now, it's a chat interface mockup. */}
        <div className="p-4 border-b bg-background/95 flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold">Feedback & Collaboration</h2>
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser?.avatar} alt={currentUser?.name} />
                </Avatar>
                <Avatar className="h-8 w-8 -ml-4 border-2 border-background rounded-full">
                    <AvatarImage src={brand?.avatar} alt={brand?.name} />
                </Avatar>
            </div>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="flex flex-col gap-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex items-end gap-3',
                  msg.senderId === currentUser?.id ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.senderId !== currentUser?.id && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={otherUser?.avatar} />
                    <AvatarFallback>{otherUser?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-sm rounded-2xl p-3 lg:max-w-md shadow-sm',
                    msg.senderId === currentUser?.id
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-background rounded-bl-none'
                  )}
                >
                  <p className="text-sm">{msg.text}</p>
                   <p className={cn(
                      "text-xs mt-2 text-right",
                      msg.senderId === currentUser?.id
                      ? 'text-primary-foreground/60'
                      : 'text-muted-foreground/60'
                  )}>{msg.timestamp}</p>
                </div>
              </div>
            ))}
             <div className="text-center text-xs text-muted-foreground py-4">
                This is a shared channel for feedback on your pitch.
            </div>
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background/95">
          <div className="relative">
            <Input placeholder="Type a message to refine the idea..." className="pr-12 h-11 rounded-full" />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 text-primary hover:bg-primary/10 rounded-full"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
