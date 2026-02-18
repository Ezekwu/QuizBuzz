import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/host/dashboard')({
  component: HostDashboardComponent,
})

function HostDashboardComponent() {
  return (
    <div className="min-h-screen bg-orange-300 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
          <h1 className="text-4xl md:text-5xl font-black text-black drop-shadow-[3px_3px_0px_white]">HOST DASHBOARD</h1>
          <Link   to='/host/quizzes/new' className="bg-green-400 border-4 border-black text-black px-8 py-3 font-bold text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all">
            + CREATE NEW QUIZ
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer group">
            <div className="h-40 bg-blue-400 border-4 border-black mb-4 flex items-center justify-center text-black font-bold text-2xl group-hover:bg-blue-300 transition-colors">
              THUMBNAIL
            </div>
            <h3 className="font-black text-2xl mb-1 uppercase truncate">My First Quiz</h3>
            <p className="text-black font-semibold mb-6 border-b-2 border-black pb-4">10 Questions</p>
            <button className="w-full bg-yellow-400 border-4 border-black text-black hover:bg-yellow-300 py-3 font-bold uppercase transition-colors">
              Host Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
