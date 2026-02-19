import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Gestión Clientes',
  description: 'Aplicación simple de gestión de clientes',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <h1>Gestión Clientes</h1>
        </header>

        <main className="container">
          {children}
        </main>
      </body>
    </html>
  )
}