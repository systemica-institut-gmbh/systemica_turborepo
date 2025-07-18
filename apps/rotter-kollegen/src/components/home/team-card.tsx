import React from "react";
import Image from "next/image";
import { Card, CardHeader, CardContent } from "@repo/ui-shadcn/card";

interface TeamCardProps {
  name: string;
  title: string;
  location: string;
  email: string;
  image: string;
}

function TeamCard(person: TeamCardProps) {
  return (
    <Card className="overflow-hidden rounded-none border-0 shadow-none">
      <div className="w-full h-80 relative">
        <Image
          src={person.image}
          alt={person.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardContent className="py-6 px-0 space-y-2 flex flex-col items-start shadow-none bg-background">
        <h3 className="uppercase font-bold text-foreground">{person.name}</h3>
        <p className="text-sm text-foreground">{person.title}</p>
        <p className="text-sm text-muted-foreground">{person.location}</p>
        <p className="text-sm text-primary hover:underline">
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </p>
      </CardContent>
    </Card>
  );
}

export { TeamCard };
