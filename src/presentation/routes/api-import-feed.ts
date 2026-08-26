import { readAuthSessionToken } from "../auth-session.server";
import { applicationServicesContext } from "../server-context";
import type { Route } from "./+types/api-import-feed";

export async function action({ request, context }: Route.ActionArgs) {
  if (request.method !== "POST") {
    return Response.json(
      { ok: false, error: { message: "Method not allowed" } },
      { status: 405 },
    );
  }

  const services = context.get(applicationServicesContext);
  const sessionToken = readAuthSessionToken(request.headers.get("cookie"));
  const session =
    sessionToken === null
      ? null
      : await services.auth.validateSession(sessionToken).catch(() => null);

  if (session === null) {
    return Response.json(
      {
        ok: false,
        error: {
          code: "AUTH_REQUIRED",
          message: "Sign in is required to generate a live sync subscription.",
        },
      },
      { status: 401 },
    );
  }

  try {
    const formData = await request.formData();
    const nameValue = formData.get("name");
    const name =
      typeof nameValue === "string" ? nameValue : "Imported Calendar";
    const icsContentValue = formData.get("icsContent");
    const icsContent =
      typeof icsContentValue === "string" ? icsContentValue : "";

    if (!icsContent.trim()) {
      return Response.json(
        {
          ok: false,
          error: { code: "EMPTY_CONTENT", message: "ICS content is required" },
        },
        { status: 400 },
      );
    }

    const result = await services.createHostedIcsFeed(
      name,
      icsContent,
      session.user.id,
    );

    return Response.json(result);
  } catch {
    return Response.json(
      {
        ok: false,
        error: {
          code: "SERVER_ERROR",
          message: "Failed to generate subscription.",
        },
      },
      { status: 500 },
    );
  }
}
