import { Outlet } from 'react-router-dom'
import Navigation from '../components/navigation/Navigation'
import Footer from '../components/footer/Footer'
import './styles/RootLayout.css'

function RootLayout() {
  return (
    <div className="site-shell">
      <Navigation />

      <div className="site-main">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

export default RootLayout
