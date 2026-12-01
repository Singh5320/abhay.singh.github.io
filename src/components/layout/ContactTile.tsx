import { contact, type PublicContact } from '../../config/homeCards'

function escapeCard(value: string) {
  return value.replaceAll('\\', '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1')
}

export function createVCard(details: PublicContact) {
  const { name, givenName, familyName, email, linkedin, x } = details
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeCard(familyName)};${escapeCard(givenName)};;;`,
    `FN:${escapeCard(name)}`,
    ...(email ? [`EMAIL;TYPE=INTERNET:${escapeCard(email)}`] : []),
    ...[linkedin, x].filter(Boolean).map(url => `URL:${url}`),
    'END:VCARD',
    '',
  ].join('\r\n')
}

function ContactIcon({ kind }: { kind: 'mail' | 'linkedin' | 'x' | 'save' }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'mail' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>}
      {kind === 'linkedin' && <><path d="M5 10v9m5-9v9m0-5a4 4 0 0 1 8 0v5" /><circle cx="5" cy="5.5" r="1" /></>}
      {kind === 'x' && <path d="m5 4 14 16h-4L5 4h4l10 16M19 4l-6 7M11 13l-6 7" />}
      {kind === 'save' && <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" /></>}
    </svg>
  )
}

export function ContactTile({ details = contact }: { details?: PublicContact }) {
  const mail = details.email ? `mailto:${details.email}?subject=${encodeURIComponent('Hello from your portfolio.')}` : undefined
  const vcard = `data:text/vcard;charset=utf-8,${encodeURIComponent(createVCard(details))}`

  return (
    <section className="reference-tile home-contact" aria-label="Contact card">
      <img className="home-contact-portrait" src={details.portrait} alt="" width="60" height="60" />
      <div>
        <h2>{details.name}</h2>
        <p>Got an idea to test or something to build?</p>
      </div>
      <div className="home-contact-actions">
        {mail && <a href={mail}><ContactIcon kind="mail" />mail</a>}
        {details.linkedin && <a href={details.linkedin}><ContactIcon kind="linkedin" />linkedin</a>}
        {details.x && <a href={details.x}><ContactIcon kind="x" />x</a>}
        <a href={vcard} download="abhay-singh.vcf"><ContactIcon kind="save" />save</a>
      </div>
      {details.resume && (
        <a className="home-contact-resume" href={details.resume} download="Abhay-Singh-Resume.pdf">
          <ContactIcon kind="save" /> Download résumé
        </a>
      )}
    </section>
  )
}
