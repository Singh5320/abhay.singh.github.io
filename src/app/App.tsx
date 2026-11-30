import { Route, Routes } from 'react-router'
import { SiteLayout } from '../components/layout/SiteLayout'
import { HomePage } from '../pages/HomePage'
import { CaseStudiesPage } from '../pages/CaseStudiesPage'
import { ProductsPage } from '../pages/ProductsPage'
import { ExperiencePage } from '../pages/ExperiencePage'
import { WritingPage } from '../pages/WritingPage'
import { AboutPage } from '../pages/AboutPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProjectsPage, NewsletterPage } from '../pages/PortfolioSections'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="case-studies" element={<CaseStudiesPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="writing" element={<WritingPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="newsletter" element={<NewsletterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
