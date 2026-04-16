import type { Principal } from "@icp-sdk/core/principal";
import type {
  AiMessage,
  ChatMessage,
  Note,
  Notice,
  UserRole,
} from "../backend.d";

export type { AiMessage, ChatMessage, Notice, Note, UserRole, Principal };

export type Timestamp = bigint;
export type NoteId = bigint;
export type NoticeId = bigint;
export type MessageId = bigint;

export type AuthStatus =
  | "initializing"
  | "anonymous"
  | "authenticating"
  | "authenticated";

export interface AuthContextValue {
  identity: unknown;
  principal: Principal | null;
  isAuthenticated: boolean;
  userRole: UserRole | null;
  status: AuthStatus;
  login: () => void;
  logout: () => void;
}
