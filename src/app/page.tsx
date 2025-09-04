import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import Logo from "@/components/logo";
import { BadgeCheckIcon, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="flex flex-row min-h-screen">
      <aside className="flex flex-col gap-8 lg:justify-between p-10 w-full max-w-[368px] shrink-0">
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-20">
            <div className="flex flex-row justify-between">
              <Logo />
              <ModeToggle />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h1> Helping founders <br />achieve  <em>greatness</em> </h1> 
                <h2> We collaborate with startups and visionaries to turn bold ideas into impactful, conversion-driven design. </h2>
              </div>
              <div className="flex gap-2">
                <Button size="lg"> Book a call</Button>
                <Button variant="secondary" size="icon" className="size-10">
                  <Mail />
                </Button>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Badge variant="secondary">

              <BadgeCheckIcon className="size-6" />
              Development

            </Badge>
            <Badge variant="secondary" >

              <BadgeCheckIcon className="size-6" />
              UI

            </Badge>
            <Badge variant="secondary">

              <BadgeCheckIcon />
              Motion

            </Badge>
            <Badge variant="secondary">

              <BadgeCheckIcon />
              Research

            </Badge>
            <Badge variant="secondary" >

              <BadgeCheckIcon />
              3D

            </Badge>

          </div>
        </div>
      </aside>
      <section className="flex flex-col gap-2 p-10 w-full max-w-7xl">
        <div className="flex flex-row gap-4 overflow-clip">
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
        </div>
        <div className="flex flex-row gap-4 overflow-clip">
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
        </div>
        <div className="flex flex-row gap-4 overflow-clip">
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
          <Image width="400" height="400" src="/Projects/Image.jpg" alt=""></Image>
        </div>
      </section>

    </main>
  );
}
