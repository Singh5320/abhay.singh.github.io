import { Route, Routes } from 'react-router'
import { SiteLayout } from '../components/layout/SiteLayout'
import { HomePage } from '../pages/HomePage'
import { CaseStudiesPage } from '../pages/CaseStudiesPage'
import { ProductsPage } from '../pages/ProductsPage'
import { ExperiencePage } from '../pages/ExperiencePage'
import { WritingArticlePage, WritingPage } from '../pages/WritingPage'
import { AboutPage } from '../pages/AboutPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { BooksPage } from '../pages/BooksPage'
import { ProjectsPage } from '../pages/PortfolioSections'
import { NewsletterPage } from '../pages/NewsletterPage'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="case-studies" element={<CaseStudiesPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="writing" element={<WritingPage />} />
        <Route path="writing/:slug" element={<WritingArticlePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="newsletter" element={<NewsletterPage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
