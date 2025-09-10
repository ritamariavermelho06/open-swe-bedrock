import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.BITBUCKET_CLIENT_ID;
  const redirectUri = process.env.BITBUCKET_REDIRECT_URI;
  const scopes = [
    "account",
    "repository",
    "pullrequest",
    "webhook",
  ].join(" ");

  const authorizationUrl = new URL("https://bitbucket.org/site/oauth2/authorize");
  authorizationUrl.searchParams.append("client_id", clientId || "");
  authorizationUrl.searchParams.append("response_type", "code");
  authorizationUrl.searchParams.append("redirect_uri", redirectUri || "");
  authorizationUrl.searchParams.append("scope", scopes);

  return NextResponse.redirect(authorizationUrl);
}
