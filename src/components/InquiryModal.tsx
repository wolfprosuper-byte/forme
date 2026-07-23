import { AnimatePresence, motion } from 'motion/react'
import { Check, X } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { useUi } from '../context'
import { useEscape, useLockBody } from '../hooks'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export function InquiryModal() {
  const { inquiryOpen, inquiryProduct, closeInquiry, t, tx } = useUi()
  const [step, setStep] = useState(1)
  const [state, setState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', country: '', privacy: false, room: '', location: '', timeline: '', budget: '', message: '' })
  useEscape(closeInquiry, inquiryOpen)
  useLockBody(inquiryOpen, '.inquiry-modal')

  const resetAndClose = () => {
    closeInquiry()
    window.setTimeout(() => {
      setStep(1)
      setState('idle')
      setForm({ name: '', email: '', country: '', privacy: false, room: '', location: '', timeline: '', budget: '', message: '' })
    }, 350)
  }

  const update = (key: keyof typeof form, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }))

  const next = (event: FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.country || !form.privacy) return
    setStep(2)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setState('loading')
    window.setTimeout(() => setState(form.email.endsWith('@error.test') ? 'error' : 'success'), 900)
  }

  return (
    <AnimatePresence>
      {inquiryOpen && (
        <motion.div className="modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && resetAndClose()}>
          <motion.section className="inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <div className="inquiry-modal__head">
              <p>{step === 1 ? tx('Your details') : tx('Project context')}</p>
              <button className="icon-button" onClick={resetAndClose} aria-label={t('close')}><X size={22} /></button>
            </div>
            {state === 'success' ? (
              <div className="form-success">
                <span className="form-success__icon"><Check size={28} /></span>
                <h2 id="inquiry-title">{tx('Thank you,')} {form.name}.</h2>
                <p>{t('success')} {tx('Our Berlin team will contact you to arrange the next step.')}</p>
                <button className="button button--dark" onClick={resetAndClose}>{t('close')}</button>
              </div>
            ) : (
              <>
                <div className="inquiry-modal__intro">
                  <span className="step-count">{step} / 2</span>
                  <h2 id="inquiry-title">{inquiryProduct ? `${tx('Enquire about')} ${inquiryProduct.name}` : tx('Start a personal consultation')}</h2>
                  <p>{step === 1 ? tx('Tell us how to reach you. The next step is optional and helps us prepare.') : tx('Share a little about the room, timeline and budget.')}</p>
                </div>
                {step === 1 ? (
                  <form onSubmit={next} className="form-stack">
                    <Field label={t('name')} id="inquiry-name"><input id="inquiry-name" value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required /></Field>
                    <Field label={t('email')} id="inquiry-email"><input id="inquiry-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" required /></Field>
                    <Field label={t('country')} id="inquiry-country"><input id="inquiry-country" value={form.country} onChange={(e) => update('country', e.target.value)} autoComplete="country-name" required /></Field>
                    <label className="checkbox-row"><input type="checkbox" checked={form.privacy} onChange={(e) => update('privacy', e.target.checked)} required /><span>{t('privacy')}</span></label>
                    <button className="button button--forest button--full" type="submit">{t('continue')}</button>
                  </form>
                ) : (
                  <form onSubmit={submit} className="form-stack">
                    <Field label={tx('Room type')} id="room"><select id="room" value={form.room} onChange={(e) => update('room', e.target.value)}><option value="">{tx('Select an option')}</option><option>{tx('Living room')}</option><option>{tx('Open-plan space')}</option><option>{tx('Entire residence')}</option></select></Field>
                    <Field label={tx('Project location')} id="location"><input id="location" value={form.location} onChange={(e) => update('location', e.target.value)} /></Field>
                    <div className="form-grid">
                      <Field label={tx('Timeline')} id="timeline"><select id="timeline" value={form.timeline} onChange={(e) => update('timeline', e.target.value)}><option value="">{tx('Flexible')}</option><option>1-3 months</option><option>3-6 months</option><option>6+ months</option></select></Field>
                      <Field label={tx('Budget')} id="budget"><select id="budget" value={form.budget} onChange={(e) => update('budget', e.target.value)}><option value="">{tx('Not decided')}</option><option>€2,500-€5,000</option><option>€5,000-€10,000</option><option>€10,000+</option></select></Field>
                    </div>
                    <Field label={tx('Message')} id="message"><textarea id="message" rows={4} value={form.message} onChange={(e) => update('message', e.target.value)} /></Field>
                    {state === 'error' && <p className="form-error" role="alert">{tx('Something went wrong. Please try again.')}</p>}
                    <div className="form-actions"><button className="button button--text" type="button" onClick={() => setStep(1)}>{t('back')}</button><button className="button button--forest" type="submit" disabled={state === 'loading'}>{state === 'loading' ? t('sending') : t('submit')}</button></div>
                  </form>
                )}
              </>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return <label className="field" htmlFor={id}><span>{label}</span>{children}</label>
}
