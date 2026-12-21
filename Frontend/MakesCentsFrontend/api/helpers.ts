import { jsonReviver } from "@/utils/mappers/jsonReplacer";

// Convert raw response data into a typed model, including reviving date strings into Dates
export const parse = <T>(data: unknown): T => JSON.parse(JSON.stringify(data), jsonReviver);

// True if an axios error was 404
export const isNotFound = (error: any) => error.response?.status === 404;