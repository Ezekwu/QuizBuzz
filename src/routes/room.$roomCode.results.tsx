import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/room/$roomCode/results')({
  component: ResultsComponent,
})

function ResultsComponent() {
  const { roomCode } = Route.useParams()

  return (
    <div className="min-h-screen bg-teal-400 flex flex-col items-center justify-center p-6 text-black">
      <h1 className="text-6xl md:text-8xl font-black text-black mb-4 drop-shadow-[4px_4px_0px_white] uppercase tracking-tighter">Results</h1>
      <p className="text-xl font-bold bg-black text-white px-4 py-2 border-2 border-white mb-12 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">ROOM CODE: {roomCode}</p>

      <div className="w-full max-w-2xl space-y-6">
        <div className="bg-yellow-300 border-4 border-black p-6 flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-9xl leading-none">1</div>
           <div className="flex items-center gap-6 z-10">
            <span className="text-5xl font-black text-black">#1</span>
            <span className="text-3xl font-bold uppercase truncate">QuizMaster_99</span>
          </div>
          <span className="text-3xl font-black text-black z-10">9,420 pts</span>
        </div>

        <div className="bg-gray-200 border-4 border-black p-5 flex items-center justify-between shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
           <div className="flex items-center gap-6">
            <span className="text-3xl font-black text-black/50">#2</span>
            <span className="text-2xl font-bold uppercase truncate">Speedy_Boi</span>
          </div>
          <span className="text-2xl font-black text-black">8,150 pts</span>
        </div>

        <div className="bg-orange-200 border-4 border-black p-5 flex items-center justify-between shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-6">
            <span className="text-3xl font-black text-black/50">#3</span>
            <span className="text-2xl font-bold uppercase truncate">CoffeeLover</span>
          </div>
          <span className="text-2xl font-black text-black">7,800 pts</span>
        </div>
      </div>

      <button className="mt-16 bg-white border-4 border-black text-black px-8 py-4 font-black text-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all uppercase">
        Back to Home
      </button>
    </div>
  )
}
