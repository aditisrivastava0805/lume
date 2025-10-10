import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { users } from '@/lib/placeholder-data';
import { BadgeCheck, Edit } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProfilePage() {
  const user = users.find((u) => u.id === 'user-1');

  if (!user) {
    return <div>User not found</div>;
  }
  
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id) || PlaceHolderImages[0];
  }


  return (
    <div className="container mx-auto max-w-5xl p-4 md:p-6">
      <Card className="overflow-hidden">
        <div className="bg-muted/40 h-32 md:h-48" />
        <CardContent className="p-6">
          <div className="relative -mt-20 flex flex-col items-center md:-mt-24 md:flex-row md:items-end md:gap-6">
            <Avatar className="h-32 w-32 border-4 border-background md:h-40 md:w-40">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 flex-1 text-center md:text-left">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <h1 className="font-headline text-3xl font-bold">
                  {user.name}
                </h1>
                {user.isVerified && (
                  <BadgeCheck
                    className="h-7 w-7 text-primary"
                    aria-label="Verified User"
                  />
                )}
              </div>
              <p className="text-muted-foreground text-lg">{user.role}</p>
            </div>
            <Button variant="outline">
              <Edit className="mr-2" />
              Edit Profile
            </Button>
          </div>

          <Separator className="my-8" />

          <div className="grid gap-8">
            <div>
              <h2 className="font-headline text-2xl font-semibold">About</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {user.about}
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-semibold">Skills</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {user.skills?.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-semibold">
                Portfolio
              </h2>
              <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {user.portfolio?.map((item) => {
                  const portfolioImage = getImage(item.id);
                  return (
                  <Card key={item.id} className="overflow-hidden">
                    <Image
                      src={portfolioImage.imageUrl}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="aspect-video w-full object-cover"
                      data-ai-hint={portfolioImage.imageHint}
                    />
                    <CardHeader>
                      <CardTitle className="font-headline text-lg">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                )})}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
