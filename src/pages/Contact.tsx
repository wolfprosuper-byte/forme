import { Check } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { usePageMeta } from '../hooks'
import { useUi } from '../context'

export function Contact() {
  usePageMeta('Contact', 'Contact FORME or visit our Berlin furniture studio.')
  const { tx, t } = useUi()
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [privacy, setPrivacy] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setState('loading')
    window.setTimeout(() => setState(String(data.get('email')).endsWith('@error.test') ? 'error' : 'success'), 850)
  }
  return (
    <div className="contact-page page-top page-gutter">
      <header className="contact-header"><h1>{tx('Let us help you choose.')}</h1><p>{tx('Tell us what you are considering. We can advise on size, finish, availability and delivery across Europe.')}</p></header>
      <div className="contact-layout">
        <aside className="contact-details">
          <div><h2>{tx('Berlin showroom')}</h2><p>Potsdamer Str. 91<br />10785 Berlin, Germany</p><p>Mon-Fri, 10:00-18:00<br />{tx('Saturday by appointment')}</p></div>
          <div><h2>{t('contact')}</h2><a href="mailto:studio@forme.example">studio@forme.example</a><a href="tel:+493055501842">+49 30 5550 1842</a></div>
          <p className="demo-note">{tx('These contact details are fictional and used for this demonstration website.')}</p>
        </aside>
        {state === 'success' ? <section className="contact-success"><span><Check size={28} /></span><h2>{tx('Your message has been received.')}</h2><p>{tx('Our team will contact you to arrange a personal consultation.')}</p><button className="button button--dark" onClick={() => setState('idle')}>{tx('Send another message')}</button></section> : <form className="contact-form" onSubmit={submit}><div className="form-grid"><label className="field"><span>{tx('First name')}</span><input name="firstName" autoComplete="given-name" required /></label><label className="field"><span>{tx('Last name')}</span><input name="lastName" autoComplete="family-name" required /></label></div><label className="field"><span>{t('email')}</span><input type="email" name="email" autoComplete="email" required /></label><label className="field"><span>{tx('Subject')}</span><select name="subject"><option>{tx('Product enquiry')}</option><option>{tx('Material sample')}</option><option>{tx('Delivery question')}</option><option>{tx('Showroom visit')}</option></select></label><label className="field"><span>{tx('Message')}</span><textarea name="message" rows={6} required /></label><label className="checkbox-row"><input type="checkbox" checked={privacy} onChange={(event) => setPrivacy(event.target.checked)} required /><span>{t('privacy')}</span></label>{state === 'error' && <p className="form-error" role="alert">{tx('Something went wrong. Please try again.')}</p>}<button className="button button--forest" type="submit" disabled={state === 'loading'}>{state === 'loading' ? t('sending') : tx('Send message')}</button></form>}
      </div>
    </div>
  )
}
