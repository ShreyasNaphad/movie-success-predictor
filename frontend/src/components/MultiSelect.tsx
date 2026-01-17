import * as React from "react"
import { X, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface MultiSelectProps {
    options: string[]
    selected: string[]
    onChange: (selected: string[]) => void
    placeholder?: string
    label?: string
}

export function MultiSelect({ options, selected, onChange, placeholder = "Select...", label }: MultiSelectProps) {
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState("")
    const containerRef = React.useRef<HTMLDivElement>(null)

    const filteredOptions = options.filter(opt =>
        opt.toLowerCase().includes(query.toLowerCase()) && !selected.includes(opt)
    ).slice(0, 10)

    const toggleOption = (option: string) => {
        if (selected.includes(option)) {
            onChange(selected.filter(item => item !== option))
        } else {
            onChange([...selected, option])
        }
    }

    const removeOption = (e: React.MouseEvent, option: string) => {
        e.stopPropagation()
        onChange(selected.filter(item => item !== option))
    }

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div className="space-y-2" ref={containerRef}>
            {label && <label className="text-sm font-medium text-muted-foreground ml-1">{label}</label>}
            <div
                className={cn(
                    "min-h-[46px] w-full glass rounded-xl px-3 py-2 flex flex-wrap gap-2 cursor-text transition-all",
                    open ? "ring-2 ring-primary/40 border-primary/50" : "hover:border-white/20"
                )}
                onClick={() => setOpen(true)}
            >
                {selected.map(item => (
                    <span
                        key={item}
                        className="bg-primary/20 text-primary-foreground text-xs font-medium py-1 px-2 rounded-lg flex items-center gap-1 border border-primary/30"
                    >
                        {item}
                        <button onClick={(e) => removeOption(e, item)} className="hover:text-white">
                            <X size={12} />
                        </button>
                    </span>
                ))}
                <input
                    className="flex-1 bg-transparent border-none outline-none text-sm min-w-[80px] placeholder:text-muted-foreground"
                    placeholder={selected.length === 0 ? placeholder : ""}
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setOpen(true)
                    }}
                    onFocus={() => setOpen(true)}
                />
            </div>

            {open && (
                <div className="absolute z-50 w-full mt-2 glass rounded-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200" style={{ maxWidth: containerRef.current?.offsetWidth }}>
                    <div className="max-h-60 overflow-y-auto p-1">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <div
                                    key={option}
                                    className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
                                    onClick={() => {
                                        toggleOption(option)
                                        setQuery("")
                                    }}
                                >
                                    <span className="text-sm">{option}</span>
                                    {selected.includes(option) && <Check size={14} className="text-primary" />}
                                </div>
                            ))
                        ) : (
                            <div className="px-3 py-4 text-center text-sm text-muted-foreground italic">
                                {query ? "No talent found" : "Start typing to search..."}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
