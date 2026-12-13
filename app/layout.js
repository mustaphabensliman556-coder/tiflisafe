import './globals.css'

export const metadata = {
  title: 'TifliSafe',
  description: 'Protection enfant sans abonnement',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
