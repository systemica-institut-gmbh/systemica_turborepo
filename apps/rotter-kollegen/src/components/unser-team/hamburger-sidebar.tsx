"use client";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@repo/ui-shadcn/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { cn } from "@repo/utils";
import { Settings2 } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface TeamMember {
    id: string;
    name: string;
    namen: string;
    title: string;
    image: string;
    location: string;
}

interface TeamMemberSidebarProps {
    members: TeamMember[];
    currentMemberId: string;
}

function HamburgerSidebar({ members, currentMemberId }: TeamMemberSidebarProps) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant={"ghost"}>
                    <Settings2 className={"text-primary"} />
                </Button>
            </SheetTrigger>

            <SheetContent side={"floating"} className={"text-secondary bg-background font-poppins gap-4 px-4 py-4"}>
                <SheetHeader>
                    <VisuallyHidden>
                        <SheetTitle>SideBar</SheetTitle>
                    </VisuallyHidden>
                </SheetHeader>
                <div className={"mt-12 space-y-2"}>
                    {members.map((member) => (
                        <Link
                            key={member.id}
                            href={`/unser-team/${member.id}`}
                            className={cn(
                                "block rounded-lg border p-2 transition-all duration-200 hover:shadow-md",
                                currentMemberId === member.id
                                    ? "bg-primary/5 border-primary shadow-sm"
                                    : "bg-background border-border hover:border-primary/50"
                            )}
                        >
                            <div className={"flex items-center gap-3"}>
                                <div className={"relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full"}>
                                    <Image
                                        src={member.image || "/placeholder.svg"}
                                        alt={member.name}
                                        fill
                                        className={"object-cover"}
                                        sizes={"48px"}
                                    />
                                </div>

                                <div className={"min-w-0 flex-1"}>
                                    <h3
                                        className={cn(
                                            "text-md truncate font-medium leading-tight",
                                            currentMemberId === member.id ? "text-primary" : "text-primary-text"
                                        )}
                                    >
                                        {member.namen}
                                    </h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    );
}

export { HamburgerSidebar };
