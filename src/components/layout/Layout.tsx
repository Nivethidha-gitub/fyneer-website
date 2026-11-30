import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useLocation } from 'react-router-dom'
import { ScrollManager } from '../../lib/ScrollManager'
import { Reveal } from '../../lib/Reveal'

export function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager />
      <Reveal />
      <Header />
      <main id="main" tabIndex={-1}>
        <div key={pathname} className="page-fade"><Outlet /></div>
      </main>
      <Footer />
    </>
  )
}
