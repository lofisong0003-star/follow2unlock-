import Link from "next/link";
import { btn, Card } from "@/components/ui";
export default function Landing() {
  return <main className="mx-auto max-w-6xl px-5">
    <nav className="flex items-center justify-between py-5"><b className="text-white">Follow2Unlock</b><Link href="/login">Log in</Link></nav>
    <section className="grid items-center gap-12 py-16 md:grid-cols-2">
      <div><h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">A comment comes in. Your link goes out.</h1>
        <p className="my-6 max-w-md text-zinc-400">Set a keyword, write the DM once, and plan your Instagram automations in one place.</p>
        <Link href="/login?mode=signup" className={btn}>Create your account</Link></div>
      <Card className="space-y-4 shadow-glow" aria-label="Example conversation">
        <p className="text-sm text-zinc-400">Comment on your post</p><p className="w-fit rounded-2xl bg-zinc-800 px-4 py-2">PRESET 🙌</p>
        <p className="text-right text-sm text-zinc-400">Your DM</p><p className="ml-auto w-fit rounded-2xl bg-violet-600 px-4 py-2 text-white">Here is your preset pack 🔓</p>
      </Card></section>
    <section className="grid gap-4 pb-16 md:grid-cols-3">{[["Comment-to-DM","Reply to keyword comments with a message."],["Follow-to-unlock","Ask for a follow before sharing. Verification is not yet available."],["Link analytics","See which links people open."]].map(([t,d]) => <Card key={t}><h2 className="font-medium text-white">{t}</h2><p className="mt-2 text-sm text-zinc-400">{d}</p></Card>)}</section>
  </main>;
}
