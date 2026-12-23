import { ShieldCheck } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
      <p className="text-sm font-semibold text-slate-700">Admin Workspace</p>
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-violet-100 text-violet-700">
          <ShieldCheck size={18} aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold">Admin</span>
      </div>
    </header>
  )
}
