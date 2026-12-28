import { auth, connectDB } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export async function GET(request) {
  await connectDB();
  return handler.GET(request);
}

export async function POST(request) {
  await connectDB();
  return handler.POST(request);
}
