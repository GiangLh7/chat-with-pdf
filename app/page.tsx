import Providers from "@/components/client-provider";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import dynamic from "next/dynamic";
import Link from "next/link";

const FileUpload = dynamic(() =>  import('@/components/ui/file-upload'), {
  loading: () => <p>Loading...</p>
});

export default async function Home() {
  const { userId } = await auth();
  const isAuth = !!userId;

  return (
    <div className="relative container flex flex-col min-h-screen mx-auto">
      <main className="m-auto p-6 flex flex-col gap-6 items-center justify-center h-full w-full">
        <h1 className="text-4xl font-bold">Chat With PDF</h1>
        {isAuth ? (
          <Providers>
            <FileUpload />
          </Providers>
        ) : (
          <div>
            <Link href="/sign-in">
              <Button>Sign In</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}


