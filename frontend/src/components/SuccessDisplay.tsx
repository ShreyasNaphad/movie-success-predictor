import { motion } from "framer-motion"
import { Check, AlertCircle } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { cn } from "@/lib/utils"

interface PredictionResult {
    success_probability: number
    verdict: string
    confidence: string
}

interface SuccessDisplayProps {
    result: PredictionResult
    onReset: () => void
}

export function SuccessDisplay({ result, onReset }: SuccessDisplayProps) {
    const percentage = Math.round(result.success_probability * 100)
    const isSuccessful = result.success_probability >= 0.5

    const data = [
        { name: "Success", value: result.success_probability },
        { name: "Remaining", value: 1 - result.success_probability }
    ]

    const COLORS = [
        isSuccessful ? "#A855F7" : "#EF4444",
        "rgba(255, 255, 255, 0.05)"
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-3xl w-full max-w-2xl mx-auto text-center"
        >
            <div className="relative h-64 w-64 mx-auto mb-8">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={100}
                            paddingAngle={0}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                        >
                            {data.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={cn(
                        "text-6xl font-black tracking-tighter",
                        isSuccessful ? "text-primary" : "text-red-500"
                    )}>
                        {percentage}%
                    </span>
                    <span className="text-muted-foreground text-sm font-medium mt-1 uppercase tracking-widest">
                        Success Prob.
                    </span>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <h2 className={cn(
                    "text-3xl font-bold tracking-tight",
                    isSuccessful ? "text-white" : "text-red-400"
                )}>
                    {result.verdict}
                </h2>

                <div className="flex items-center justify-center gap-2">
                    <span className={cn(
                        "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border",
                        result.confidence === "High Confidence" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                            result.confidence === "Moderate Confidence" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                                "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    )}>
                        {result.confidence === "High Confidence" ? <Check size={14} /> : <AlertCircle size={14} />}
                        {result.confidence}
                    </span>
                </div>

                <p className="text-muted-foreground max-w-md mx-auto">
                    Our analysis based on historical talent performance and project attributes suggests this movie is
                    <span className="text-foreground font-semibold"> {isSuccessful ? "well-positioned for market success" : "facing significant market challenges"}</span>.
                </p>
            </div>

            <button
                onClick={onReset}
                className="px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-neutral-200 transition-colors shadow-lg"
            >
                Try Different Configuration
            </button>
        </motion.div>
    )
}
