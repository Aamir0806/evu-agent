import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";
import { once } from "eve/tools/approval";

export default defineMcpClientConnection({
  url: process.env.GMAIL_MCP_URL ?? "https://gmailmcp.googleapis.com/mcp/v1",
  description:
    "Gmail for the signed-in user: read, search, draft, send, and manage email messages.",
  auth: connect({
    connector: process.env.GMAIL_CONNECT_UID!,
    principalType: "user",
    instructions: "Sign in with Gmail to let Evu use your Gmail account for this request.",
  }),
  approval: once(),
});
