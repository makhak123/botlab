"use client"

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
}

export function CodeEditor({ value, onChange }: CodeEditorProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-[500px] bg-secondary text-foreground font-mono text-sm p-4 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none"
      spellCheck={false}
    />
  )
}
