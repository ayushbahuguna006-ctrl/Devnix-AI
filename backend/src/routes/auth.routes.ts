
import { Router } from "express";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import dotenv from "dotenv";


const router = Router();

router.get("/github", (req, res) => {
  const state = randomBytes(32).toString("hex");

  res.cookie("oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 10 * 60 * 1000,
  });

  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID!,
    redirect_uri: "http://localhost:5000/api/auth/github/callback",
    scope: "read:user user:email",
    state: state,
  });

  res.redirect(
    `https://github.com/login/oauth/authorize?${params.toString()}`
  );
});


router.get("/github/callback", async (req, res) => {
  const { code, state, error } = req.query;

  const savedState = req.cookies?.oauth_state;


  if (typeof state !== "string" || state !== savedState) {
    return res.status(403).send("Invalid OAuth state");
  }

 
  if (error) {
    res.clearCookie("oauth_state");
    return res.status(400).send("GitHub authorization was denied");
  }


  if (typeof code !== "string") {
    return res.status(400).send("Authorization code missing");
  }

  res.clearCookie("oauth_state");

  const response = await fetch(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    }
  );

  const data = await response.json();

 if (!response.ok || !data.access_token) {
  return res.status(400).json({
    message: "Failed to obtain access token",
  });
}

  const profileResponse = await fetch(
    "https://api.github.com/user",
    {
      headers: {
        Authorization: `Bearer ${data.access_token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    }
  );

  if (!profileResponse.ok) {
    return res.status(400).json({
      message: "Failed to fetch GitHub profile",
    });
  }

  const githubUser = await profileResponse.json();
  


const user = await prisma.user.upsert({
  where: {
    email: githubUser.email,
  },
  update: {},
  create: {
    name: githubUser.name || githubUser.login,
    email: githubUser.email,
    image: githubUser.avatar_url,
  },
});

await prisma.account.upsert({
  where: {
    provider_providerAccountId: {
      provider: "github",
      providerAccountId: String(githubUser.id),
    },
  },
  update: {},
  create: {
    userId: user.id,
    type: "oauth",
    provider: "github",
    providerAccountId: String(githubUser.id),
    access_token: data.access_token,
  },
});
  
  
});



export default router;
