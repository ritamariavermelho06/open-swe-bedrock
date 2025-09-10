import { useState, useEffect } from "react";
import Cookies from "js-cookie";

export function useVCSProvider() {
  const [provider, setProvider] = useState<string | null>(null);

  useEffect(() => {
    const vcsProvider = Cookies.get("vcs_provider");
    if (vcsProvider) {
      setProvider(vcsProvider);
    }
  }, []);

  return provider;
}
