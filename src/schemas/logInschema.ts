import { z } from "zod";

const logInSchema = z.object({
    identifier: z.string(),
    password: z.string()
});

export default logInSchema;
//here is the another way to export.