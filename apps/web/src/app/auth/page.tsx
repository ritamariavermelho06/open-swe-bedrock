"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import GitHubAuthStatus from "@/components/github/GitHubAuthStatus";
import BitbucketAuthStatus from "@/components/bitbucket/BitbucketAuthStatus";

export default function AuthPage() {
  const [provider, setProvider] = useState<string | null>(null);

  useEffect(() => {
    const vcsProvider = Cookies.get("vcs_provider");
    if (vcsProvider) {
      setProvider(vcsProvider);
    }
  }, []);

  if (!provider) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {provider === "github" && <GitHubAuthStatus />}
      {provider === "bitbucket" && <BitbucketAuthStatus />}
    </div>
  );
}
