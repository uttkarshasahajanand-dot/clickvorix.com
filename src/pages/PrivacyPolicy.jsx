import PageHero from '../components/PageHero'
import { O } from '../content/original'
import { privacySections } from '../content/privacy-original'

const addr = O.contact.info.find((i) => i.title === 'Address').details.join(', ')

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero title="Privacy Policy">
        Last updated: {new Date().toLocaleDateString()}
      </PageHero>
      <section className="section !pt-4">
        <div className="container-x max-w-3xl">
          <article className="glass prose-dark p-6 sm:p-10">
            {privacySections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((para) => <p key={para}>{para}</p>)}
                {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
              </section>
            ))}
            <h2>10. Contact Us</h2>
            <p>{O.privacy.contactLead}</p>
            <p>
              <strong className="text-[#14102a]">Email:</strong> <a href="mailto:info@clickvorix.com">info@clickvorix.com</a><br />
              <strong className="text-[#14102a]">Phone:</strong> {O.privacy.phone}<br />
              <strong className="text-[#14102a]">Address:</strong> {addr}
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
