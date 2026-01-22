import { useState, useEffect } from 'react'

function App() {
  const [status, setStatus] = useState<string>('CONNECTING...')
  const BACKEND_URL = 'http://localhost:8010' // <--- PUERTO DEFINIDO POR TI

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/health`)
      .then(res => res.json())
      .then(data => setStatus(data.status === 'healthy' ? 'ONLINE' : 'ERROR'))
      .catch(() => setStatus('OFFLINE (Backend unreachable)'))
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      <div className="border border-gray-800 p-10 rounded-lg text-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
        <h1 className="text-6xl font-bold mb-2 tracking-tighter">VOID POS</h1>
        <div className="h-px w-full bg-gray-800 my-4"></div>
        <div className="grid grid-cols-2 gap-4 text-left text-sm font-mono text-gray-500 mb-6">
           <div>FRONTEND PORT: <span className="text-white">8080</span></div>
           <div>BACKEND PORT: <span className="text-white">8010</span></div>
        </div>
        <p className="text-gray-400 font-mono">SYSTEM STATUS</p>
        <p className={`text-3xl font-bold mt-2 tracking-widest ${status === 'ONLINE' ? 'text-green-500' : 'text-red-600'}`}>
          {status}
        </p>
      </div>
    </div>
  )
}

export default App
