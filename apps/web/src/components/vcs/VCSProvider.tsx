"use client";

import { Button } from "@/components/ui/button";
import { GitHubSVG } from "@/components/icons/github";
import { ArrowRight } from "lucide-react";
import { LangGraphLogoSVG } from "../icons/langgraph";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function VCSProvider() {
  const router = useRouter();

  const handleSelectProvider = (provider: "github" | "bitbucket") => {
    Cookies.set("vcs_provider", provider);
    router.push("/auth");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <div className="animate-in fade-in-0 zoom-in-95 flex w-full max-w-3xl flex-col rounded-lg border shadow-lg">
        <div className="flex flex-col gap-4 border-b p-6">
          <div className="flex flex-col items-start gap-2">
            <LangGraphLogoSVG className="h-7" />
            <h1 className="text-xl font-semibold tracking-tight">
              Choose your provider
            </h1>
          </div>
          <p className="text-muted-foreground">
            Select your preferred version control system to get started.
          </p>
          <div className="flex gap-4">
            <Button onClick={() => handleSelectProvider("github")}>
              <GitHubSVG width="16" height="16" />
              Connect GitHub
            </Button>
            <Button onClick={() => handleSelectProvider("bitbucket")}>
              {/* <BitbucketSVG width="16" height="16" /> */}
              Connect Bitbucket
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
