"use client";
import { createContext, useContext, useEffect, useState } from "react";
const seed = {
  automations: [
    { id: 1, name: "Free preset pack", keyword: "PRESET", active: true, comments: 1284, dms: 1197 },
    { id: 2, name: "Workout plan PDF", keyword: "PLAN", active: true, comments: 642, dms: 601 },
    { id: 3, name: "Webinar invite", keyword: "JOIN", active: false, comments: 213, dms: 198 },
  ],
  links: [
    { id: 1, title: "Preset pack", url: "https://example.com/presets", clicks: 812 },
    { id: 2, title: "Workout plan", url: "https://example.com/plan", clicks: 367 },
  ],
  dm: { message: "Hey {name}! Here is your link: {link}", reply: "Sent you a DM" },
  follow: { prompt: "Follow us, then tap the button to get your link.", button: "I've followed" },
  account: { name: "Demo Creator", email: "demo@example.com" },
};
const Ctx = createContext();
export const useStore = () => useContext(Ctx);
export function StoreProvider({ children }) {
  const [data, setData] = useState(seed);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem("f2u"); if (s) setData(JSON.parse(s)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("f2u", JSON.stringify(data)); } catch {} }, [data, ready]);
  const set = (key, value) => setData(d => ({ ...d, [key]: value }));
  return <Ctx.Provider value={{ ...data, set }}>{ready ? children : null}</Ctx.Provider>;
}
