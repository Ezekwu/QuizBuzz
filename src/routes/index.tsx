import { createFileRoute, Link } from '@tanstack/react-router'
import { SignedIn, SignedOut, useAuth } from '@clerk/clerk-react'
import { cn } from '@/lib/utils'
import { mainLinks, authLinks } from '@/utils/constants'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const { signOut } = useAuth()


  const LinkComponent = ({ to, params, children, className }: { to: any, params?: any, children: React.ReactNode, className?: string }) => (
    <Link 
      to={to} 
      params={params}
      className={cn("bg-white border-4 border-black text-black p-6 font-bold text-2xl rounded-xl text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all", className)}
    >
      {children}
    </Link>
  )

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f0e5cfca] p-4 gap-8">
      <h2 className='text-white font-black text-6xl md:text-8xl tracking-tight drop-shadow-[6px_6px_0px_rgba(0,0,0,1)]'>
        Quiz Buzz
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl w-full">
        {mainLinks.map((item) => (
          <LinkComponent 
            key={item.to} 
            to={item.to} 
            params={item.params} 
            className={item.className}
          >
            <span className="block text-4xl mb-2">{item.icon}</span>
            {item.label}
          </LinkComponent>
        ))}
        
        <SignedOut>
          {authLinks.map((item) => (
            <LinkComponent 
              key={item.to} 
              to={item.to} 
              className={item.className}
            >
              <span className="block text-4xl mb-2">{item.icon}</span>
              {item.label}
            </LinkComponent>
          ))}
        </SignedOut>

        <SignedIn>
          <button 
            onClick={() => signOut()}
            className="bg-red-500 border-4 border-black text-white p-6 rounded-none font-bold text-2xl text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all sm:col-span-2"
          >
            <span className="block text-4xl mb-2">🚪</span>
            Logout
          </button>
        </SignedIn>
      </div>
    </div>
  )
}
