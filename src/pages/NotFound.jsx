import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-28">
      <div className="grid-bg absolute inset-0" />
      <div className="orb left-1/4 top-20 h-72 w-72 bg-neon-magenta/25" />
      <div className="container-x relative text-center">
        <p className="font-display text-7xl font-extrabold sm:text-9xl"><span className="text-gradient">404</span></p>
        <h1 className="h-section mt-4">This click led nowhere.</h1>
        <p className="lead mx-auto mt-4 max-w-lg">The page you are looking for does not exist or has moved. Let us get you back on a path that converts.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">Back to home <Icon name="arrow" className="h-4 w-4" /></Link>
          <Link to="/service" className="btn-ghost">See services</Link>
        </div>
      </div>
    </section>
  )
}
