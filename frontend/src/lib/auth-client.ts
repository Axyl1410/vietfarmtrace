import type { auth } from "@/lib/better-auth";
import { ac, roles } from "@/lib/permissions";
import { adminClient, inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(), adminClient({ ac, roles })],
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  admin,
  forgetPassword,
  resetPassword,
  updateUser,
} = authClient;
