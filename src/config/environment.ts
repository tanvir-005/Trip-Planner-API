import {z} from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().positive().default(3000),

    DB_HOST: z.string().min(1),
    DB_PORT: z.coerce.number().int().positive().default(5432),
    DB_NAME: z.string().min(1),
    DB_USER: z.string().min(1),
    DB_PASS: z.string().min(1),

    JWT_SECRET: z.string().min(32),
});

const result = envSchema.safeParse(process.env);

if(!result.success) {
    console.error("Invalid environment variable:", result.error.message);
    process.exit(1);
}

export const env = result.data;