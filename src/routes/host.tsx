import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/host')({
  component: DashboardLayout,
  beforeLoad: ({ context }) => {
    console.log(context.auth)
    if (context.auth.isLoaded && !context.auth?.isSignedIn) {
      throw redirect({
        to: '/login',
      })
    }
  }
})

function DashboardLayout() {
  return (
    <div className="min-h-screen">
      <Outlet /> 
    </div>
  )
}
