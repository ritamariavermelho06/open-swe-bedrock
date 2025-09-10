import { Octokit } from "@octokit/rest";
import { VCS } from "./types.js";

export class GithubVCS implements VCS {
  private octokit: Octokit;
  private installationId: string | undefined;

  constructor() {
    this.octokit = new Octokit();
  }

  authenticate(token: string): void {
    this.octokit = new Octokit({ auth: token });
  }

  setInstallationToken(token: string): void {
    this.authenticate(token);
  }

  setInstallationId(id: string): void {
    this.installationId = id;
  }

  async getUser(): Promise<{ login: string; avatar_url: string; html_url: string; name: string | null; } | null> {
    const { data } = await this.octokit.users.getAuthenticated();
    return data;
  }

  async getRepos(): Promise<any[]> {
    const { data } = await this.octokit.repos.listForAuthenticatedUser();
    return data;
  }

  async getRepo(owner: string, repo: string): Promise<any> {
    const { data } = await this.octokit.repos.get({ owner, repo });
    return data;
  }

  async getBranches(owner: string, repo: string): Promise<any[]> {
    const { data } = await this.octokit.repos.listBranches({ owner, repo });
    return data;
  }

  async getBranch(owner: string, repo: string, branch: string): Promise<any> {
    const { data } = await this.octokit.repos.getBranch({ owner, repo, branch });
    return data;
  }

  async getTree(owner: string, repo: string, sha: string): Promise<any> {
    const { data } = await this.octokit.git.getTree({ owner, repo, tree_sha: sha, recursive: "true" });
    return data;
  }

  async getBlob(owner: string, repo: string, sha: string): Promise<any> {
    const { data } = await this.octokit.git.getBlob({ owner, repo, file_sha: sha });
    return data;
  }

  async createPullRequest(options: { owner: string, repo: string, title: string, body: string, head: string, base: string, draft?: boolean }): Promise<any> {
    const { data } = await this.octokit.pulls.create(options);
    return data;
  }

  async getDefaultBranch(owner: string, repo: string): Promise<string> {
    const { data } = await this.getRepo(owner, repo);
    return data.default_branch;
  }

  async getIssue(options: { owner: string, repo: string, issueNumber: number }): Promise<any> {
    const { data } = await this.octokit.issues.get({ owner: options.owner, repo: options.repo, issue_number: options.issueNumber });
    return data;
  }

  async listIssueComments(options: { owner: string, repo: string, issueNumber: number }): Promise<any[]> {
    const { data } = await this.octokit.issues.listComments({ owner: options.owner, repo: options.repo, issue_number: options.issueNumber });
    return data;
  }

  async createIssueComment(options: { owner: string, repo: string, issueNumber: number, body: string }): Promise<any> {
    const { data } = await this.octokit.issues.createComment({ owner: options.owner, repo: options.repo, issue_number: options.issueNumber, body: options.body });
    return data;
  }

  async updateIssue(options: { owner: string, repo: string, issueNumber: number, title?: string, body?: string, state?: "open" | "closed" }): Promise<any> {
    const { data } = await this.octokit.issues.update({ owner: options.owner, repo: options.repo, issue_number: options.issueNumber, title: options.title, body: options.body, state: options.state });
    return data;
  }

  async updatePullRequest(options: { owner: string, repo: string, pullNumber: number, title?: string, body?: string, state?: "open" | "closed" }): Promise<any> {
    const { data } = await this.octokit.pulls.update({ owner: options.owner, repo: options.repo, pull_number: options.pullNumber, title: options.title, body: options.body, state: options.state });
    return data;
  }
}
