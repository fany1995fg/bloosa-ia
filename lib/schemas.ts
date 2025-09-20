import { z } from "zod"

// Step 1: Brand Selection
export const brandSelectionSchema = z.object({
  brand: z.string().min(1, "Debes seleccionar una marca"),
})

// Step 2: Social Network Selection
export const socialNetworkSchema = z.object({
  network: z.enum(["instagram", "facebook", "linkedin", "tiktok", "x", "youtube"], {
    required_error: "Debes seleccionar una red social",
  }),
})

// Step 3: Format and Metadata
export const formatMetadataSchema = z.object({
  format: z.enum(["text", "image", "video"], {
    required_error: "Debes seleccionar un formato",
  }),
  contentType: z.string().optional(),
  objective: z.string().optional(),
  campaign: z.string().optional(),
  audience: z.string().optional(),
  cta: z.string().optional(),
  hashtags: z.string().optional(),
  link: z.string().url().optional().or(z.literal("")),
  source: z.string().optional(),
  notes: z.string().optional(),
})

// Step 4: Content Creation
export const contentCreationSchema = z.object({
  title: z.string().min(1, "El título es requerido"),
  content: z.string().optional(),
  hashtags: z.array(z.string()).max(8, "Máximo 8 hashtags permitidos"),
  mediaFile: z.any().optional(),
  aiProvider: z.enum(["gemini", "openai"]).optional(),
  useAI: z.boolean().default(false),
})

// Step 5: Schedule and Confirm
export const scheduleConfirmSchema = z.object({
  schedulePost: z.boolean().default(false),
  scheduledDate: z.date().optional(),
  scheduledTime: z.string().optional(),
  notes: z.string().optional(),
  templateUrl: z.string().url().optional().or(z.literal("")),
})

// Complete Post Schema
export const completePostSchema = brandSelectionSchema
  .merge(socialNetworkSchema)
  .merge(formatMetadataSchema)
  .merge(contentCreationSchema)
  .merge(scheduleConfirmSchema)

export type BrandSelection = z.infer<typeof brandSelectionSchema>
export type SocialNetwork = z.infer<typeof socialNetworkSchema>
export type FormatMetadata = z.infer<typeof formatMetadataSchema>
export type ContentCreation = z.infer<typeof contentCreationSchema>
export type ScheduleConfirm = z.infer<typeof scheduleConfirmSchema>
export type CompletePost = z.infer<typeof completePostSchema>
