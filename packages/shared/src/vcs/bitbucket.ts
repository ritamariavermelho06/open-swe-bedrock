import axios from "axios";
import { VCS } from "./index.js";

export class BitbucketVCS implements VCS {
  private token: string | null = null;

  authenticate(token: string): void {
    this.token = token;
  }

  async getUser(): Promise<{ login: string; avatar_url: string; html_url: string; name: string | null; } | null> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get("https://api.bitbucket.org/2.0/user", {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      const user = response.data;
      return {
        login: user.username,
        avatar_url: user.links.avatar.href,
        html_url: user.links.html.href,
        name: user.display_name,
      };
    } catch (error) {
      console.error("Failed to get Bitbucket user:", error);
      return null;
    }
  }

  async getRepos(): Promise<any[]> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get("https://api.bitbucket.org/2.0/repositories", {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
        params: {
          role: "member",
        }
      });

      return response.data.values;
    } catch (error) {
      console.error("Failed to get Bitbucket repos:", error);
      return [];
    }
  }

  async getRepo(owner: string, repo: string): Promise<any> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get(`https://api.bitbucket.org/2.0/repositories/${owner}/${repo}`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("Failed to get Bitbucket repo:", error);
      return null;
    }
  }

  async getBranches(owner: string, repo: string): Promise<any[]> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get(`https://api.bitbucket.org/2.0/repositories/${owner}/${repo}/refs/branches`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      return response.data.values;
    } catch (error) {
      console.error("Failed to get Bitbucket branches:", error);
      return [];
    }
  }

  async getBranch(owner: string, repo: string, branch: string): Promise<any> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get(`https://api.bitbucket.org/2.0/repositories/${owner}/${repo}/refs/branches/${branch}`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("Failed to get Bitbucket branch:", error);
      return null;
    }
  }

  async getTree(owner: string, repo: string, sha: string): Promise<any> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get(`https://api.bitbucket.org/2.0/repositories/${owner}/${repo}/src/${sha}/`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
        params: {
          recursive: true,
        }
      });

      return response.data;
    } catch (error) {
      console.error("Failed to get Bitbucket tree:", error);
      return null;
    }
  }

  async getBlob(owner: string, repo: string, sha: string): Promise<any> {
    if (!this.token) {
      throw new Error("Bitbucket client not authenticated.");
    }

    try {
      const response = await axios.get(`https://api.bitbucket.org/2.0/repositories/${owner}/${repo}/src/${sha}`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("Failed to get Bitbucket blob:", error);
      return null;
    }
  }
}
