import { createFileRoute } from '@tanstack/react-router'



export const Route = createFileRoute('/join')({
  component: JoinComponent,
})

function JoinComponent() {
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-violet-400 p-4">
      <h1 className="text-5xl font-black text-black mb-12 drop-shadow-[4px_4px_0px_rgba(255,255,255,1)]">Join a Quiz</h1>
      <form className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] w-full max-w-md">
        <label className="block font-bold text-xl mb-2">ENTER ROOM CODE</label>
        <input 
          type="text" 
          placeholder="CODE..." 
          className="w-full px-4 py-4 border-4 border-black bg-yellow-100 mb-6 focus:outline-none focus:ring-0 focus:bg-white text-2xl font-bold text-center tracking-widest uppercase placeholder-black/30"
        />
        <button  className="w-full bg-black hover:bg-neutral-800 text-white font-bold py-4 border-4 border-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] text-xl active:translate-y-0 active:shadow-none">
          JOIN GAME
        </button>
      </form>
    </div>
  )
}
