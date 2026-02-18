export const mainLinks = [
  { to: '/join', icon: '🎮', label: 'Join Game', className: 'bg-white text-black' },
  { to: '/host/dashboard', icon: '👑', label: 'Host Dashboard', className: 'bg-purple-400 text-white' },
  { to: '/play/$roomCode', params: { roomCode: '123456' }, icon: '👾', label: 'Play (Test)', className: 'bg-pink-400 text-white' },
  { to: '/room/$roomCode/waiting', params: { roomCode: '123456' }, icon: '⏳', label: 'Waiting Room', className: 'bg-cyan-400 text-black' },
]

export const authLinks = [
  { to: '/login', icon: '🔑', label: 'Login', className: 'bg-lime-400 text-black' },
  { to: '/signup', icon: '✨', label: 'Sign Up', className: 'bg-orange-400 text-black' },
]
