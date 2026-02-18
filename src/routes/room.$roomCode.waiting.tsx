import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/room/$roomCode/waiting')({
  component: WaitingRoomComponent,
})

function WaitingRoomComponent() {
  const { roomCode } = Route.useParams()

  return (
    <div className="min-h-screen bg-emerald-500 text-white flex flex-col items-center justify-center p-8">
      <div className="bg-white/20 p-8 rounded-3xl backdrop-blur-md text-center border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">You're In!</h1>
        <p className="text-emerald-100 mb-8 font-medium">Room: {roomCode}</p>
        
        <div className="flex flex-col items-center">
          <div className="animate-bounce mb-6">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
               <span className="text-3xl">🎮</span>
            </div>
          </div>
          <p className="text-2xl font-black mb-2 animate-pulse">Waiting for host...</p>
          <p className="text-emerald-100 text-sm">The game will start as soon as the host is ready.</p>
        </div>
      </div>
      
      <div className="mt-12 grid grid-cols-2 gap-4 opacity-50">
        <div className="h-2 w-32 bg-white/30 rounded-full"></div>
        <div className="h-2 w-32 bg-white/30 rounded-full"></div>
        <div className="h-2 w-32 bg-white/30 rounded-full"></div>
        <div className="h-2 w-32 bg-white/30 rounded-full"></div>
      </div>
    </div>
  )
}
