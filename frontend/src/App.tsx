import React from "react"
import axios from "axios"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Film, Star } from "lucide-react"
import { MovieForm } from "./components/MovieForm"
import { SuccessDisplay } from "./components/SuccessDisplay"

const API_BASE_URL = "http://localhost:8000"

function App() {
  const [metadata, setMetadata] = React.useState<any>(null)
  const [result, setResult] = React.useState<any>(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/metadata`)
        setMetadata(response.data)
      } catch (err) {
        console.error("Failed to fetch metadata", err)
        setError("Could not connect to the analysis engine. Please ensure the backend is running.")
      }
    }
    fetchMetadata()
  }, [])

  const handlePredict = async (formData: any) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, formData)
      setResult(response.data)
    } catch (err) {
      console.error("Prediction failed", err)
      setError("Analysis failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pb-20 px-4">
      {/* Hero Section */}
      <div className="pt-20 pb-12 text-center space-y-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4"
        >
          <Sparkles size={14} />
          AI-Powered Insights
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.1]">
          Predict Your Movie's <span className="text-gradient">Success</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Utilize historical performance data and machine learning to forecast the success of your next cinematic project.
        </p>
      </div>

      <main className="max-w-6xl mx-auto">
        {error && (
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center text-sm font-medium">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {metadata ? (
                <MovieForm
                  metadata={metadata}
                  onSubmit={handlePredict}
                  loading={loading}
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-20 space-y-4">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                  <p className="text-muted-foreground animate-pulse">Initializing engine...</p>
                </div>
              )}
            </motion.div>
          ) : (
            <SuccessDisplay
              key="result"
              result={result}
              onReset={() => setResult(null)}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-center pointer-events-none">
        <div className="glass px-6 py-3 rounded-full flex gap-8 pointer-events-auto border border-white/5 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Film size={14} />
            <span>500+ Directors</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Star size={14} />
            <span>1,500+ Actors</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
