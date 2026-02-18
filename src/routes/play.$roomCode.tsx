import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/play/$roomCode')({
  component: PlayComponent,
})

function PlayComponent() {
  const { roomCode } = Route.useParams()

  return (
    <div className="min-h-screen bg-indigo-500 flex flex-col font-black">
      <header className="p-4 flex justify-between items-center border-b-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] m-4">
        <div className="text-xl uppercase drop-shadow-[2px_2px_0px_rgba(200,200,200,1)]">QuizBuzz</div>
        <div className="bg-black text-white px-4 py-2 border-2 border-black text-sm">ROOM: {roomCode}</div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-12 bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1 max-w-2xl w-full">
          <p className="text-black/50 mb-2 uppercase text-lg">Question 1 of 10</p>
          <h2 className="text-4xl leading-tight">What is the capital of France?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          <button className="bg-red-400 border-4 border-black p-6 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
            London
          </button>
          <button className="bg-blue-400 border-4 border-black p-6 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
            Paris
          </button>
          <button className="bg-yellow-400 border-4 border-black p-6 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
            Berlin
          </button>
          <button className="bg-green-400 border-4 border-black p-6 text-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
            Madrid
          </button>
        </div>
      </main>

      <footer className="p-6 text-center text-white text-lg drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
        STAY FOCUSED! POINTS ARE AWARDED FOR SPEED.
      </footer>
    </div>
  )
}
