const { z } = require("zod");

const createCourseSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3).max(150),
    slug: z
      .string()
      .trim()
      .min(3)
      .max(180)
      .regex(/^[a-z0-9-]+$/),
    description: z.string().trim().min(20).max(5000),
    category: z.string().trim().min(2).max(80),
    thumbnail: z.string().url().optional().or(z.literal("")),
    price: z.coerce.number().min(0),
    status: z.enum(["draft", "published"]).optional(),
  }),
  params: z.object({}),
  query: z.object({}),
});

const updateCourseSchema = z.object({
  body: z
    .object({
      title: z.string().trim().min(3).max(150).optional(),
      slug: z
        .string()
        .trim()
        .min(3)
        .max(180)
        .regex(/^[a-z0-9-]+$/)
        .optional(),
      description: z.string().trim().min(20).max(5000).optional(),
      category: z.string().trim().min(2).max(80).optional(),
      thumbnail: z.string().url().optional().or(z.literal("")),
      price: z.coerce.number().min(0).optional(),
      status: z.enum(["draft", "published", "archived"]).optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required",
    }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid course ID"),
  }),
  query: z.object({}),
});

module.exports = { createCourseSchema, updateCourseSchema };
