import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type NoteId = bigint;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface AiMessage {
    content: string;
    createdAt: Timestamp;
    role: AiRole;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export type MessageId = bigint;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Notice {
    id: NoticeId;
    title: string;
    content: string;
    createdAt: Timestamp;
    author: UserId;
}
export interface ChatMessage {
    id: MessageId;
    content: string;
    createdAt: Timestamp;
    author: UserId;
}
export type NoticeId = bigint;
export interface Note {
    id: NoteId;
    storageId: string;
    filename: string;
    uploader: UserId;
    uploadedAt: Timestamp;
}
export enum AiRole {
    user = "user",
    assistant = "assistant"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addNote(filename: string, storageId: string): Promise<NoteId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearAiConversation(): Promise<void>;
    deleteNote(id: NoteId): Promise<boolean>;
    deleteNotice(id: NoticeId): Promise<boolean>;
    getAiConversation(): Promise<Array<AiMessage>>;
    getAllNotices(): Promise<Array<Notice>>;
    getCallerUserRole(): Promise<UserRole>;
    getChatMessages(limit: bigint, beforeId: MessageId | null): Promise<Array<ChatMessage>>;
    isCallerAdmin(): Promise<boolean>;
    listNotes(): Promise<Array<Note>>;
    postNotice(title: string, content: string): Promise<NoticeId>;
    sendAiMessage(content: string): Promise<string>;
    sendChatMessage(content: string): Promise<MessageId>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
