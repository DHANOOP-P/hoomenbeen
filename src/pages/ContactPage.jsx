import { useState } from 'react'
import { brand } from '../data/catalog'
import { usePageMeta } from '../hooks/usePageMeta'

const empty = { name: '', email: '', subject: '', message: '' }

export default function ContactPage() {
  usePageMeta(
    'Contact — Hoomen Been',
    'Write to the Hoomen Been studio in Bengaluru. Visits are by appointment.',
  )
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  function update(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function onSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Enter a valid email address.'
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (values.message.trim().length < 12) next.message = 'Please write a short message.'
    setErrors(next)
    if (Object.keys(next).length) return

    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    setSent({
      ...values,
      href: `mailto:${brand.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`,
    })
  }

  return (
    <div className="section pt-12 md:pt-16">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow text-ash">Contact</p>
          <h1 className="h-section mt-3">Write to the studio.</h1>
          <p className="mt-6 max-w-md leading-relaxed text-smoke">
            Appointments, cloth questions, and press. The house reads notes Monday to Saturday.
          </p>
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="eyebrow text-ash">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${brand.email}`} className="underline underline-offset-4">
                  {brand.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ash">Studio</dt>
              <dd className="mt-2 leading-relaxed">
                {brand.city}
                <br />
                {brand.visit}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ash">Hours</dt>
              <dd className="mt-2">{brand.hours}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ash">Social</dt>
              <dd className="mt-2 flex gap-5">
                {brand.socials.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                    {item.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="border border-stone p-6 md:p-10">
          {sent ? (
            <div role="status">
              <p className="eyebrow text-ash">Note prepared</p>
              <h2 className="mt-3 font-display text-4xl leading-none">Your message is ready to send.</h2>
              <p className="mt-5 leading-relaxed text-smoke">
                A contact service is not connected on this preview. Open your email app to send the note to {brand.email}, or copy it from here.
              </p>
              <div className="mt-6 space-y-2 border-t border-stone pt-6 text-sm">
                <p>{sent.name}</p>
                <p>{sent.email}</p>
                <p className="text-ink">{sent.subject}</p>
                <p className="leading-relaxed text-smoke">{sent.message}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={sent.href} className="btn btn-solid">
                  Open email
                </a>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => {
                    setSent(null)
                    setValues(empty)
                  }}
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <Field id="name" label="Name" value={values.name} error={errors.name} onChange={update} autoComplete="name" />
              <Field id="email" label="Email" type="email" value={values.email} error={errors.email} onChange={update} autoComplete="email" />
              <Field id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={update} />
              <div className="mt-6">
                <label htmlFor="message" className="eyebrow text-ash">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="field mt-2 resize-y"
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 text-sm" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>
              <button type="submit" className="btn btn-solid mt-8">
                Prepare message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ id, label, error, ...props }) {
  return (
    <div className="mt-6">
      <label htmlFor={id} className="eyebrow text-ash">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field mt-2"
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
