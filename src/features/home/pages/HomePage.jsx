import CinematicOpening from '../components/CinematicOpening'
import StudioIntroduction from '../components/StudioIntroduction'
import FeaturedWork from '../components/FeaturedWork'
import ServicesOverview from '../components/ServicesOverview'
import CreativeProcess from '../components/CreativeProcess'
import ExhibitionInvitation from '../components/ExhibitionInvitation'
import HomepageContact from '../components/HomepageContact'
import '../styles/home-page.css'

function HomePage() {
  return (
    <main className="home-page">
      <CinematicOpening />
      <StudioIntroduction />
      <FeaturedWork />
      <ServicesOverview />
      <CreativeProcess />
      <ExhibitionInvitation />
      <HomepageContact />
    </main>
  )
}

export default HomePage
