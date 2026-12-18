import { drizzle } from "drizzle-orm/netlify-db";
import * as schema from "./schema";

// Netlify Database configures the connection automatically — no connection
// string is needed, and nothing connects until the first query runs.
export const db = drizzle({ schema });
