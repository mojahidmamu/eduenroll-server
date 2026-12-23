const { z } = require("zod");

const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().email(),
    photoURL: z.string().url().optional().or(z.literal("")),
  }),
  params: z.object({}),
  query: z.object({}),
});

module.exports = { registerSchema };
