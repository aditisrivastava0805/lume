import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { messages, users } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { BadgeCheck, Send, Search } from 'lucide-react';

export default function CollaborationPage() {
  const currentUser = users.find(u => u.id === 'user-1');
  const otherUser = users.find(u => u.id === 'user-4');

  if (!currentUser || !otherUser) return null;

  const contacts = users.filter(u => u.id !== currentUser.id && u.role === 'Brand');

  return (
    <div className="flex h-[calc(100vh-theme(spacing.14))] flex-1">
      <div className="w-1/3 border-r bg-background/95 flex flex-col">
        <div className="p-4 border-b">
          <h1 className="font-headline text-2xl font-bold">Chats</h1>
          <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search chats..." className="pl-8" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          {contacts.map((contact, index) => (
            <div key={contact.id}>
              <div className={cn(
                "p-4 flex items-center gap-4 cursor-pointer transition-colors",
                contact.id === otherUser.id ? "bg-accent" : "hover:bg-muted/50"
              )}>
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                  <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold truncate">{contact.name}</p>
                    {contact.isVerified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {messages[messages.length - 1].text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      <div className="w-2/3 flex flex-col bg-muted/30">
        <div className="p-4 border-b bg-background/95 flex items-center gap-4">
          <Avatar>
            <AvatarImage src={otherUser.avatar} alt={otherUser.name} />
            <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-semibold">{otherUser.name}</p>
              {otherUser.isVerified && <BadgeCheck className="h-4 w-4 text-primary" />}
            </div>
            <div className="flex items-center gap-1.5">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="flex flex-col gap-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex items-end gap-3',
                  msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.senderId !== currentUser.id && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={otherUser.avatar} />
                    <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-sm rounded-2xl p-3 lg:max-w-md shadow-sm',
                    msg.senderId === currentUser.id
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-background rounded-bl-none'
                  )}
                >
                  <p className="text-sm">{msg.text}</p>
                   <p className={cn(
                      "text-xs mt-2 text-right",
                      msg.senderId === currentUser.id
                      ? 'text-primary-foreground/60'
                      : 'text-muted-foreground/60'
                  )}>{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background/95">
          <div className="relative">
            <Input placeholder="Type a message..." className="pr-12 h-11 rounded-full" />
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
