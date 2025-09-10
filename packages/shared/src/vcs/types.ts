export interface VCS {
  authenticate(token: string): void;
  getUser(): Promise<{
    login: string;
    avatar_url: string;
    html_url: string;
    name: string | null;
  } | null>;
  getRepos(): Promise<any[]>;
  getRepo(owner: string, repo: string): Promise<any>;
  getBranches(owner: string, repo: string): Promise<any[]>;
  getBranch(owner: string, repo: string, branch: string): Promise<any>;
  getTree(owner: string, repo: string, sha: string): Promise<any>;
  getBlob(owner: string, repo: string, sha: string): Promise<any>;
}
