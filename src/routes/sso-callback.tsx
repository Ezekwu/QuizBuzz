import { createFileRoute } from '@tanstack/react-router'
import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react'

export const Route = createFileRoute('/sso-callback')({
  component: SSOCallbackComponent,
})

function SSOCallbackComponent() {
  return <AuthenticateWithRedirectCallback />
}
