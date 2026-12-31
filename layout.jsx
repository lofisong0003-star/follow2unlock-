import "./globals.css";
import { StoreProvider } from "@/lib/store";
export const metadata = { title: "Follow2Unlock", description: "Turn Instagram comments into DMs" };
export default function Root({ children }) {
  return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}
