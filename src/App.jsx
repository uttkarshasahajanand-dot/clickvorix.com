import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import Career from './pages/Career'
import CareerApply from './pages/CareerApply'
import Quote from './pages/Quote'
import ServiceQuote from './pages/ServiceQuote'
import Offer from './pages/Offer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career/career-openings" element={<Career />} />
          <Route path="/career/apply" element={<CareerApply />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/searcharbitragesquote" element={<ServiceQuote kind="search" />} />
          <Route path="/socialmediamarketingquote" element={<ServiceQuote kind="social" />} />
          <Route path="/monetisationquote" element={<ServiceQuote kind="monetisation" />} />
          <Route path="/offer" element={<Offer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
