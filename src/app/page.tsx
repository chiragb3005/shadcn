import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-6xl font-bold tracking-normal md:text-7xl text-white">
        Chai aur shadCN
      </h1>
      <Button variant={"default"}>ShadCN Button</Button>
      <Button asChild variant="outline">
        <Link href="/accordion">Open Accordion</Link>
      </Button>
    </main>
  );
}
