import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import HomePage from '../features/home/pages/HomePage'
import WorkPage from '../features/work/pages/WorkPage'
import PhotographyPage from '../features/photography/pages/PhotographyPage'
import {
  ContactPage,
  ExhibitionPage,
  FilmsPage,
  FavouritesPage,
  InvestmentPage,
  JournalEntryPage,
  JournalPage,
  NotFoundPage,
  ProjectPage,
  ServiceDetailPage,
  ServicesPage,
  StudioPage,
} from '../features/site/SitePages'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'work', element: <WorkPage /> },
      { path: 'work/photography', element: <PhotographyPage /> },
      { path: 'work/films', element: <FilmsPage /> },
      { path: 'work/:projectId', element: <ProjectPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:serviceSlug', element: <ServiceDetailPage /> },
      { path: 'studio', element: <StudioPage /> },
      { path: 'investment', element: <InvestmentPage /> },
      { path: 'journal', element: <JournalPage /> },
      { path: 'journal/:entrySlug', element: <JournalEntryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'favourites', element: <FavouritesPage /> },
      { path: 'exhibition', element: <ExhibitionPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
