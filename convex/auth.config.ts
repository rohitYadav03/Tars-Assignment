import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
// convex backend env se read nai krtha hai , wo cloud se read krtha hai 
// Sirf is Clerk domain se aaye hue JWT token ko trust karo