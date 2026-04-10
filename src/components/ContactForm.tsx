'use client'

import { useState, type FormEvent } from 'react'
import { siteConfig } from '@/data/content'

type FormState = 'idle' | 'loading' | 'success' | 'error'

const inputBase =
  'w-full bg-transparent border-b border-warm-gray-200 py-3 text-near-black placeholder-warm-gray-400 text-sm focus:outline-none focus:border-near-black transition-colors duration-300'

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch(
        `https://formspree.io/f/${siteConfig.formspreeId}`,
        {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        }
      )

      if (res.ok) {
        setState('success')
        form.reset()
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="py-12 text-center">
        <p className="font-serif italic text-2xl text-near-black mb-3">
          Thank you.
        </p>
        <p className="text-sm text-warm-gray-600">
          I'll be in touch within a few days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="sr-only">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Name"
            className={inputBase}
            disabled={state === 'loading'}
          />
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            className={inputBase}
            disabled={state === 'loading'}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell me about your project — what you have in mind, the space, any materials you're drawn to."
          className={`${inputBase} resize-none`}
          disabled={state === 'loading'}
        />
      </div>

      {state === 'error' && (
        <p className="text-sm text-red-600" role="alert">
          Something went wrong. Please try again or email directly at{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline">
            {siteConfig.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="group inline-flex items-center gap-3 text-sm tracking-wide text-near-black border-b border-near-black pb-0.5 hover:text-warm-gray-600 hover:border-warm-gray-600 transition-colors duration-300 disabled:opacity-50"
      >
        {state === 'loading' ? 'Sending\u2026' : 'Send Message'}
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          &rarr;
        </span>
      </button>
    </form>
  )
}
