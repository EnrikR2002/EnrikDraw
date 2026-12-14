import { advertisedScopes, mcpOrigin, oauthConfig } from "@/lib/agent-auth";

export function GET() {
  const origin = mcpOrigin();
  const oauth = oauthConfig();
  const headers = { "Cache-Control": "no-store" };
  if (!origin || !oauth) return new Response(null, { status: 404, headers });
  return Response.json({
    resource: `${origin}/mcp`,
    resource_name: "EnrikDraw",
    authorization_servers: [oauth.issuer],
    bearer_methods_supported: ["header"],
    scopes_supported: advertisedScopes(oauth),
  }, { headers });
}
