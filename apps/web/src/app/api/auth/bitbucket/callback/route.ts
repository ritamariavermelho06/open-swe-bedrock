import { NextResponse } from "next/server";
import axios from "axios";
import Cookies from "js-cookie";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Authorization code not found." }, { status: 400 });
  }

  const clientId = process.env.BITBUCKET_CLIENT_ID;
  const clientSecret = process.env.BITBUCKET_CLIENT_SECRET;
  const redirectUri = process.env.BITBUCKET_REDIRECT_URI;

  try {
    const response = await axios.post("https://bitbucket.org/site/oauth2/access_token", null, {
      params: {
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      },
      auth: {
        username: clientId || "",
        password: clientSecret || "",
      },
    });

    const { access_token, refresh_token, expires_in } = response.data;

    const nextResponse = NextResponse.redirect("/chat");
    nextResponse.cookies.set("bitbucket_access_token", access_token, { httpOnly: true, maxAge: expires_in });
    if (refresh_token) {
      nextResponse.cookies.set("bitbucket_refresh_token", refresh_token, { httpOnly: true });
    }

    return nextResponse;
  } catch (error) {
    console.error("Failed to exchange authorization code for access token:", error);
    return NextResponse.json({ error: "Failed to authenticate with Bitbucket." }, { status: 500 });
  }
}
