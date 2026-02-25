import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  createdAt: string;
  isCrisis?: boolean;
};

type ChatState = {
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
};

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [
        {
          id: "welcome",
          role: "bot",
          text: "Halo, aku Teman Tenang. Cerita pelan-pelan aja ya. Aku di sini buat nemenin refleksi, bukan buat diagnosis medis.",
          createdAt: new Date().toISOString(),
        },
      ],
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      clearMessages: () =>
        set({
          messages: [
            {
              id: "welcome",
              role: "bot",
              text: "Halo lagi. Mau mulai dari cerita apa hari ini?",
              createdAt: new Date().toISOString(),
            },
          ],
        }),
    }),
    {
      name: "tenang-chat-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);


