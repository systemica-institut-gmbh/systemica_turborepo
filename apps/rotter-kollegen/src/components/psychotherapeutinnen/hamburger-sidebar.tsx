"use client";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@repo/ui-shadcn/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { cn } from "@repo/utils";
import { Settings2 } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import { Logo3 } from "@/components/logo3";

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
    logo?: React.JSX.Element;
    logo2?: React.JSX.Element;
    logo3?: React.JSX.Element;
}

function HamburgerSidebar({ members, currentMemberId }: TeamMemberSidebarProps) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant={"ghost"}>
                    <Settings2 className={"text-primary"} />
                </Button>
            </SheetTrigger>
            <SheetContent
                side={"right"}
                className={"bg-primary border-primary text-primary-foreground w-full overflow-y-auto p-0"}
            >
                <SheetHeader className="p-4">
                    <SheetTitle>
                        <div className={"bg-primary h-fit w-fit"}>
                            <Link className={"bg-primary group flex-shrink-0"} href={"/"}>
                                <Logo2 />
                            </Link>
                        </div>
                    </SheetTitle>
                </SheetHeader>
                <div className={"mt-12 space-y-4 px-4 pb-4"}>
                    {members.map((member) => (
                        <Link
                            key={member.id}
                            href={`/psychotherapeutinnen/${member.id}`}
                            className={cn(
                                "block rounded-lg border p-3 transition-all duration-200 hover:shadow-md",
                                currentMemberId === member.id
                                    ? "bg-primary-foreground/10 border-primary-foreground/20 shadow-sm"
                                    : "border-primary-foreground/10 hover:border-primary-foreground/30 hover:bg-primary-foreground/5 bg-transparent"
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
                                            "text-md text-primary-foreground truncate font-medium leading-tight",
                                            currentMemberId === member.id && "font-semibold"
                                        )}
                                    >
                                        {member.namen}
                                    </h3>
                                    <p className={"text-primary-foreground/70 text-md mt-1 truncate"}>
                                        {member.location}
                                    </p>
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
