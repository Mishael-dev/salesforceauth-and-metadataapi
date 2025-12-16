import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  console.log("what is going on")
  console.log(process.env.SUPABASE_URL)
  return (
    <div className=" w-screen h-screen flex items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-4">
        <h1 className="text-3xl">You Are Welcome!</h1>

        <div className="flex gap-4">
          <Button>
            <Link href={"/home"}>Visit Home Page</Link>
          </Button>
          <Button variant={"outline"}>
            <Link href={"/login"}>Go to Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
