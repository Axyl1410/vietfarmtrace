import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import client from "./db";

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    // TODO: change to true
    requireEmailVerification: false,
    resetPasswordTokenExpiresIn: 60 * 60,
    minPasswordLength: 12,
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "github", "discord"],
    },
  },

  database: mongodbAdapter(client.db()),
});
