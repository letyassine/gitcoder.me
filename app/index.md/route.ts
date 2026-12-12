import { markdownResponse } from "@/lib/md";

export function GET() {
  return markdownResponse("home");
}
