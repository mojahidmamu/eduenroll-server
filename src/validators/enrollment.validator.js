const { z } = require("zod");

const createEnrollmentSchema = z.object({
  body: z.object({
    courseId: z.string().regex(/^[0-9a-fA-F]{24}$/),
  }),
  params: z.object({}),
  query: z.object({}),
});

module.exports = { createEnrollmentSchema };