import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(/[A-Z]/, "Minimal 1 huruf kapital")
    .regex(/[0-9]/, "Minimal 1 angka"),
  nickname: z.string().min(2, "Nama panggilan minimal 2 karakter"),
  ageRange: z.enum(["A15_17", "A18_20", "A21_25"]),
  preferences: z.array(z.string()).min(1, "Pilih minimal 1 preferensi"),
  anonymousMode: z.boolean(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const moodSchema = z.object({
  mood: z.string().min(1),
  energy: z.coerce.number().int().min(1).max(5),
  note: z.string().max(280).optional(),
});

export const testSubmitSchema = z.object({
  testType: z.enum(["ANXIETY", "STRESS", "BURNOUT"]),
  answers: z.array(z.coerce.number().int().min(0).max(3)).min(7).max(9),
});

export const communityPostSchema = z.object({
  title: z.string().min(8, "Judul minimal 8 karakter").max(120),
  content: z.string().min(20, "Isi minimal 20 karakter").max(1200),
  category: z.string().min(2),
  moodTag: z.string().min(1),
  anonymous: z.boolean(),
});

export const commentSchema = z.object({
  postId: z.string().min(1),
  content: z.string().min(3).max(500),
  anonymous: z.boolean(),
});

export const voteSchema = z.object({
  postId: z.string().min(1),
});

export const reportSchema = z.object({
  postId: z.string().optional(),
  commentId: z.string().optional(),
  reason: z.string().min(6).max(280),
});

export const questCompletionSchema = z.object({
  questId: z.coerce.number().int().positive(),
});

export const contentCompletionSchema = z.object({
  contentType: z.enum(["ARTICLE", "VIDEO"]),
  contentId: z.string().min(1),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  contact: z
    .string()
    .min(6, "Isi email atau nomor WA yang valid")
    .max(80, "Kontak terlalu panjang"),
  message: z.string().min(10, "Pesan minimal 10 karakter").max(600, "Pesan maksimal 600 karakter"),
});


