import { AiRole, UserRole } from "../backend.d";
import type { backendInterface } from "../backend.d";

const mockPrincipal = {
  toText: () => "2vxsx-fae",
  toUint8Array: () => new Uint8Array(29),
  isAnonymous: () => false,
  compareTo: () => "eq" as const,
  toJSON: () => "2vxsx-fae",
  toString: () => "2vxsx-fae",
};

export const mockBackend: backendInterface = {
  addNote: async (_filename: string, _storageId: string) => BigInt(3),

  assignCallerUserRole: async () => undefined,

  clearAiConversation: async () => undefined,

  deleteNote: async () => true,

  deleteNotice: async () => true,

  getAiConversation: async () => [
    {
      role: AiRole.user,
      content: "What is Newton's second law?",
      createdAt: BigInt(Date.now() - 60000) * BigInt(1_000_000),
    },
    {
      role: AiRole.assistant,
      content:
        "Newton's second law states that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass: **F = ma**. This means a larger force produces greater acceleration, while a heavier object accelerates less for the same force.",
      createdAt: BigInt(Date.now() - 50000) * BigInt(1_000_000),
    },
    {
      role: AiRole.user,
      content: "Can you give me an example?",
      createdAt: BigInt(Date.now() - 30000) * BigInt(1_000_000),
    },
    {
      role: AiRole.assistant,
      content:
        "Sure! If you push a 2 kg box with 10 N of force, its acceleration is 10/2 = **5 m/s²**. Push the same box with 20 N and it accelerates at 10 m/s².",
      createdAt: BigInt(Date.now() - 20000) * BigInt(1_000_000),
    },
  ],

  getAllNotices: async () => [
    {
      id: BigInt(1),
      title: "Library Hours Extended During Finals",
      content:
        "The campus library will remain open 24/7 from December 10–20 to support students during the final examination period.",
      createdAt: BigInt(Date.now() - 86400000) * BigInt(1_000_000),
      author: mockPrincipal as any,
    },
    {
      id: BigInt(2),
      title: "Registration Deadline for Spring Semester",
      content:
        "All students must complete course registration by December 15. Late registration incurs a $50 administrative fee.",
      createdAt: BigInt(Date.now() - 172800000) * BigInt(1_000_000),
      author: mockPrincipal as any,
    },
    {
      id: BigInt(3),
      title: "Campus Connect Platform Launch",
      content:
        "We are excited to announce the official launch of Campus Connect — your new digital campus hub for notices, chat, notes, and AI assistance.",
      createdAt: BigInt(Date.now() - 259200000) * BigInt(1_000_000),
      author: mockPrincipal as any,
    },
  ],

  getCallerUserRole: async () => UserRole.admin,

  getChatMessages: async () => [
    {
      id: BigInt(1),
      content: "Hey everyone! Has anyone started the data structures assignment?",
      createdAt: BigInt(Date.now() - 3600000) * BigInt(1_000_000),
      author: { ...mockPrincipal, toText: () => "abc12-xyz" } as any,
    },
    {
      id: BigInt(2),
      content: "Yes! I finished problem 1. The BFS approach works well for it.",
      createdAt: BigInt(Date.now() - 3000000) * BigInt(1_000_000),
      author: mockPrincipal as any,
    },
    {
      id: BigInt(3),
      content: "Thanks! I was struggling with the queue implementation. Any tips?",
      createdAt: BigInt(Date.now() - 2400000) * BigInt(1_000_000),
      author: { ...mockPrincipal, toText: () => "def34-uvw" } as any,
    },
    {
      id: BigInt(4),
      content: "Use a deque — it handles edge cases better than a plain array queue.",
      createdAt: BigInt(Date.now() - 1800000) * BigInt(1_000_000),
      author: mockPrincipal as any,
    },
    {
      id: BigInt(5),
      content: "Also, prof mentioned office hours are moved to Thursday this week.",
      createdAt: BigInt(Date.now() - 900000) * BigInt(1_000_000),
      author: { ...mockPrincipal, toText: () => "ghi56-rst" } as any,
    },
  ],

  isCallerAdmin: async () => true,

  listNotes: async () => [
    {
      id: BigInt(1),
      filename: "CS301_Lecture_Notes_Week7.pdf",
      storageId: "mock-storage-id-1",
      uploader: mockPrincipal as any,
      uploadedAt: BigInt(Date.now() - 86400000) * BigInt(1_000_000),
    },
    {
      id: BigInt(2),
      filename: "Data_Structures_Cheat_Sheet.pdf",
      storageId: "mock-storage-id-2",
      uploader: mockPrincipal as any,
      uploadedAt: BigInt(Date.now() - 172800000) * BigInt(1_000_000),
    },
    {
      id: BigInt(3),
      filename: "Calculus_II_Practice_Problems.pdf",
      storageId: "mock-storage-id-3",
      uploader: { ...mockPrincipal, toText: () => "xyz99-abc" } as any,
      uploadedAt: BigInt(Date.now() - 259200000) * BigInt(1_000_000),
    },
  ],

  postNotice: async () => BigInt(4),

  sendAiMessage: async (_content: string) =>
    "Here is a detailed explanation for your question. The concept involves several key principles that work together to produce the observed effect.",

  sendChatMessage: async () => BigInt(6),

  transform: async (input: any) => ({
    status: BigInt(200),
    body: input.response.body,
    headers: input.response.headers,
  }),
};
