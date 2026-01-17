import React from "react"
import { MultiSelect } from "./MultiSelect"
import { Play } from "lucide-react"

interface MovieFormProps {
    metadata: {
        actors: string[]
        directors: string[]
        genres: string[]
    }
    onSubmit: (data: any) => void
    loading: boolean
}

export function MovieForm({ metadata, onSubmit, loading }: MovieFormProps) {
    const [actors, setActors] = React.useState<string[]>([])
    const [directors, setDirectors] = React.useState<string[]>([])
    const [genres, setGenres] = React.useState<string[]>([])
    const [runtime, setRuntime] = React.useState(120)
    const [year, setYear] = React.useState(2025)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSubmit({ actors, directors, genres, runtime, year })
    }

    const toggleGenre = (genre: string) => {
        if (genres.includes(genre)) {
            setGenres(genres.filter(g => g !== genre))
        } else {
            setGenres([...genres, genre])
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 w-full max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MultiSelect
                    label="Cast Members"
                    placeholder="Search actors..."
                    options={metadata.actors}
                    selected={actors}
                    onChange={setActors}
                />
                <MultiSelect
                    label="Director(s)"
                    placeholder="Search directors..."
                    options={metadata.directors}
                    selected={directors}
                    onChange={setDirectors}
                />
            </div>

            <div className="space-y-4">
                <label className="text-sm font-medium text-muted-foreground ml-1">Genres</label>
                <div className="flex flex-wrap gap-2">
                    {metadata.genres.map(genre => (
                        <button
                            key={genre}
                            type="button"
                            onClick={() => toggleGenre(genre)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${genres.includes(genre)
                                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                                    : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/20"
                                }`}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-muted-foreground ml-1">Runtime (Min)</label>
                        <span className="text-primary font-bold">{runtime} min</span>
                    </div>
                    <input
                        type="range"
                        min="60"
                        max="240"
                        value={runtime}
                        onChange={(e) => setRuntime(parseInt(e.target.value))}
                        className="w-full accent-primary bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-sm font-medium text-muted-foreground ml-1">Release Year</label>
                    <select
                        value={year}
                        onChange={(e) => setYear(parseInt(e.target.value))}
                        className="w-full glass h-[46px] px-4 rounded-xl outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50"
                    >
                        {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => (
                            <option key={y} value={y} className="bg-neutral-900">{y}</option>
                        ))}
                    </select>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity glow-primary disabled:opacity-50"
            >
                {loading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <>
                        <Play size={18} fill="currentColor" />
                        Analyze Success Potential
                    </>
                )}
            </button>
        </form>
    )
}
