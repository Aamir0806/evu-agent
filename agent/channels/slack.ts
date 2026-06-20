import { connectSlackCredentials } from "@vercel/connect/eve";
import { slackChannel } from "eve/channels/slack";

const slackConnector = process.env.SLACK_CONNECT_UID ?? "slack/evu";

export default slackChannel({
  credentials: connectSlackCredentials(slackConnector),
});
