"use client";
import { useState } from "react";
export const Card = ({ className = "", ...p }) => <div className={`rounded-2xl border border-violet-500/20 bg-zinc-950/80 p-5 ${className}`} {...p} />;
export const btn = "inline-block rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-glow hover:bg-violet-500";
export const Button = ({ className = "", ...p }) => <button className={`${btn} ${className}`} {...p} />;
export const field = "w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-sm";
export const Field = ({ label, area, ...p }) => {
  const T = area ? "textarea" : "input";
  return <label className="block space-y-1 text-sm text-zinc-400">{label}<T className={`${field} text-white`} {...p} /></label>;
};
export const Title = ({ children, sub }) => <div className="mb-6"><h1 className="text-2xl font-bold text-white">{children}</h1><p className="text-sm text-zinc-400">{sub}</p></div>;
export const Stat = ({ label, value }) => <Card><p className="text-sm text-zinc-400">{label}</p><p className="mt-2 text-3xl font-bold text-white">{value}</p></Card>;
export function SettingsForm({ initial, labels, onSave }) {
  const [v, setV] = useState(initial); const [saved, setSaved] = useState(false);
  return <form className="max-w-xl space-y-4" onSubmit={e => { e.preventDefault(); onSave(v); setSaved(true); }}>
    {Object.entries(labels).map(([k, l]) => <Field key={k} label={l} required value={v[k]} onChange={e => { setV({ ...v, [k]: e.target.value }); setSaved(false); }} />)}
    <Button>Save changes</Button>{saved && <span role="status" className="ml-3 text-sm text-violet-300">Saved</span>}
  </form>;
}
