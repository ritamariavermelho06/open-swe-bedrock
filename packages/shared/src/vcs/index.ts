import { GithubVCS } from "./github.js";
import { BitbucketVCS } from "./bitbucket.js";
import { VCS } from "./types.js";

export function getVCS(): VCS {
  const provider = process.env.VCS_PROVIDER || "github";

  if (provider === "bitbucket") {
    return new BitbucketVCS();
  }

  return new GithubVCS();
}

export { GithubVCS, BitbucketVCS, VCS };
