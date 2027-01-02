
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().default(3000),

    FIREBASE_TYPE: z.string().min(1),
    FIREBASE_PROJECT_ID: z.string().min(1),
    FIREBASE_PRIVATE_KEY_ID: z.string().min(1),
    FIREBASE_PRIVATE_KEY: z.string().min(1),
    FIREBASE_CLIENT_EMAIL: z.string().email(),
    FIREBASE_CLIENT_ID: z.string().min(1),
    FIREBASE_AUTH_URI: z.string().url(),
    FIREBASE_TOKEN_URI: z.string().url(),
    FIREBASE_AUTH_PROVIDER_CERT_URL: z.string().url(),
    FIREBASE_CERT_URL: z.string().url(),
    FIREBASE_UNIVERSE_DOMAIN: z.string().min(1),

    DATABASE_URL:z.string().min(1, 'Database string is mandatory')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error(
        "Invalid environment variables:",
        parsed.error.format()
    );
    process.exit(1);
}

export const env_var = parsed.data;
