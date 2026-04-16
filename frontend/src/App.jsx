import React, { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import EditorModule from "react-simple-code-editor"

import Prism from "prismjs"
import axios from 'axios'
import * as Lucide from 'lucide-react' // Using this to prevent "undefined" errors

const Editor = EditorModule.default
function App() {
  const [code, setCode] = useState(`function sum(a, b) {\n  return a + b\n}`)
  const [review, setReview] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Prism.highlightAll()
  }, [])

  async function reviewCode() {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:3000/api/v1/reviews/get-review', { code })
      setReview(response.data)
    } catch (err) {
      console.error("API Error:", err)
      alert("Make sure your backend is running!")
    } finally {
      setLoading(false)
    }
  }
console.log("Current review state:", review) // Debugging line
console.log(Editor)
  return (
    <main className='h-screen w-full bg-slate-950 text-white p-8 flex flex-col gap-6'>
      <header className='flex justify-between items-center'>
        <h1 className='text-3xl font-bold flex items-center gap-2'>
          AI Code Reviewer
        </h1>
        <button 
          onClick={reviewCode}
          disabled={loading}
          className='bg-emerald-500 hover:bg-emerald-600 px-6 py-2 rounded-lg font-semibold transition-all disabled:opacity-50'
        >
          {loading ? "Analyzing..." : "Review Code"}
        </button>
      </header>

      <div className='flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden'>
        <div className='relative bg-slate-900 rounded-xl border border-slate-800 overflow-auto'>
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => Prism.highlight(code, Prism.languages.javascript, "javascript")}
            padding={20}
            className='font-mono text-lg min-h-full'
          />
        </div>

        <div className='bg-slate-900 rounded-xl border border-slate-800 p-6 overflow-auto'>
          {review ? (
            <div className='space-y-4'>
               <h2 className='text-2xl font-bold'>Score: {review.score}</h2>
               <p className='text-slate-400'>{review.summary}</p>
               {/* Map your issues here */}
            </div>
          ) : (
            <p className='text-slate-500'>Results will appear here...</p>
          )}
        </div>
      </div>
    </main>
  )
}

export default App