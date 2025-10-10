import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/lib/placeholder-data';
import { PlusCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProjectsPage() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id) || PlaceHolderImages[0];
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Project Listings
        </h1>
        <Button>
          <PlusCircle className="mr-2" />
          List a Project
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const projectImage = getImage(project.id);
          return (
            <Card key={project.id} className="flex flex-col overflow-hidden">
              <CardHeader className="p-0">
                <Image
                  src={projectImage.imageUrl}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                  data-ai-hint={projectImage.imageHint}
                />
              </CardHeader>
              <CardContent className="flex-1 p-6">
                <Badge variant="secondary" className="mb-2">
                  {project.category}
                </Badge>
                <CardTitle className="font-headline text-xl">
                  {project.title}
                </CardTitle>
                <CardDescription className="mt-2 text-base">
                  by {project.brandName}
                </CardDescription>
                <p className="mt-4 font-bold text-lg">Budget: ${project.budget.toLocaleString()}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href="#">View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
