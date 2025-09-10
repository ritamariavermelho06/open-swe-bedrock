"use client";

import { Button } from "@/components/ui/button";
import { LangGraphLogoSVG } from "../icons/langgraph";
import { useRouter } from "next/navigation";

export default function BitbucketAuthStatus() {
  const router = useRouter();
  const handleLogin = () => {
    window.location.href = "/api/auth/bitbucket/login";
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <div className="animate-in fade-in-0 zoom-in-95 flex w-full max-w-3xl flex-col rounded-lg border shadow-lg">
        <div className="flex flex-col gap-4 border-b p-6">
          <div className="flex flex-col items-start gap-2">
            <LangGraphLogoSVG className="h-7" />
            <h1 className="text-xl font-semibold tracking-tight">
              Get started
            </h1>
          </div>
          <p className="text-muted-foreground">
            Connect your Bitbucket account to get started with Open SWE.
          </p>
          <Button onClick={handleLogin}>
            {/* <BitbucketSVG width="16" height="16" /> */}
            Connect Bitbucket
          </Button>
        </div>
      </div>
    </div>
  );
}
