"use client";

import { Toaster } from "@/components/ui/sonner";
import React from "react";
import VCSProvider from "@/components/vcs/VCSProvider";

export default function Page(): React.ReactNode {
  return (
    <React.Suspense fallback={<div>Loading (layout)...</div>}>
      <Toaster />
      <div className="w-full">
        <VCSProvider />
      </div>
    </React.Suspense>
  );
}
