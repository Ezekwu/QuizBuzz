import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/host/room/$roomCode')({
  component: HostRoomComponent,
})

function HostRoomComponent() {
  const { roomCode } = Route.useParams()

  return (
    <div className="min-h-screen bg-blue-500 p-8 text-black">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="bg-white px-8 py-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1">
            <p className="text-black font-bold uppercase tracking-widest text-sm mb-1">Room Code</p>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-black">{roomCode}</h1>
          </div>
          <button className="bg-yellow-400 text-black border-4 border-black px-8 py-4 font-black text-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all rotate-1">
            START QUIZ
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-3 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 min-h-[400px]">
            <h2 className="text-3xl font-black mb-8 uppercase underline decoration-4 underline-offset-4">Players Waiting...</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {/* This would be populated with real-time data */}
              <div className="bg-red-400 border-4 border-black px-4 py-3 text-center font-bold text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-pulse">
                Waiting...
              </div>
            </div>
          </div>
          <div className="bg-purple-300 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
            <h3 className="text-xl font-black mb-6 uppercase border-b-4 border-black pb-2">Settings</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center font-bold text-lg">
                <span>AUTO-PLAY</span>
                <div className="w-12 h-6 bg-black rounded-full border-2 border-white cursor-pointer relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex justify-between items-center font-bold text-lg opacity-50">
                <span>MUSIC</span>
                <div className="w-12 h-6 bg-black/50 rounded-full border-2 border-black/50 cursor-pointer relative">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
