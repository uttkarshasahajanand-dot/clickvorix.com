import { Link, useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import DemoForm from '../components/DemoForm'
import { O } from '../content/original'
import { fullApplyFields } from '../content/formsOriginal'

const a = O.apply

export default function CareerApply() {
  const { state } = useLocation()
  const role = state?.role && a.positions.includes(state.role) ? state.role : ''
  return (
    <>
      <PageHero
        title={a.title}
      >
        {a.lead}
      </PageHero>
      <section className="section !pt-4">
        <div className="container-x max-w-3xl">
          <Reveal>
            <DemoForm key={role} fields={fullApplyFields} preset={{ position: role, working: a.fields.no }} submitLabel="Submit Application" successTitle="Application passed validation" />
            <Bento className="mt-4">
              <p className="text-sm text-mist-300">{a.privacy}</p>
              <p className="mt-2 text-sm text-mist-300">{a.tip}</p>
              <Link to="/career/career-openings" className="btn-ghost mt-4">{a.cancel}</Link>
            </Bento>
          </Reveal>
        </div>
      </section>
    </>
  )
}
