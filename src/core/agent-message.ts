// Structural message shapes for the headless compaction core, plus the Pi Roam sender tag that prefixes user inputs.
// Importing Pi coding-agent types would make the Pi Roam port depend on a runtime this fork no longer uses.

export interface AgentTextContent {
  type: "text";
  text: string;
}

export interface AgentImageContent {
  type: "image";
  mimeType: string;
}

export interface AgentThinkingContent {
  type: "thinking";
  thinking: string;
}

export interface AgentToolCallPart {
  type: "toolCall";
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export type AgentContentPart = AgentTextContent | AgentImageContent | AgentThinkingContent | AgentToolCallPart;
export type AgentMessageContent = string | AgentContentPart[] | undefined;

export interface AgentUserMessage {
  role: "user";
  content?: string | (AgentTextContent | AgentImageContent)[];
  timestamp?: number;
  injected?: boolean;
}

export interface AgentAssistantMessage {
  role: "assistant";
  content?: string | AgentContentPart[];
  stopReason?: string;
  timestamp?: number;
}

export interface AgentToolResultMessage {
  role: "toolResult";
  toolCallId: string;
  toolName: string;
  content: (AgentTextContent | AgentImageContent)[];
  isError: boolean;
  nestedCalls?: unknown;
  timestamp?: number;
}

export interface AgentBashExecutionMessage {
  role: "bashExecution";
  command?: string;
  output?: string;
  exitCode?: number;
  timestamp?: number;
}

export interface AgentSystemMessage {
  role: "system";
  content?: string | AgentTextContent[];
  timestamp?: number;
}

export type AgentMessage =
  | AgentUserMessage
  | AgentAssistantMessage
  | AgentToolResultMessage
  | AgentBashExecutionMessage
  | AgentSystemMessage;

const PI_ROAM_SENDER_RE = /<sender\b[^>]*\/>|<sender\b[^>]*>[\s\S]*?<\/sender>/gi;

/** Remove Pi Roam's sender attribution tags; the user's own words start after them. */
export const stripPiRoamSender = (text: string): string => text.replace(PI_ROAM_SENDER_RE, "");
