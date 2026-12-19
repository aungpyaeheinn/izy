import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (email.trim()) setDone(true) }
  return <section className="newsletter-section"><div className="newsletter-kicker font-mono tiny">IZY / UPDATES</div><div className="newsletter-main"><div><h2>NEW<br /><span>ARRIVALS.</span></h2><p>Product updates, occasionally.<br />Only the things worth opening.</p></div><form onSubmit={handleSubmit} className="newsletter-form">{done ? <div className="newsletter-success">YOU'RE ON THE LIST.</div> : <><label htmlFor="newsletter-email" className="font-mono tiny">YOUR EMAIL ADDRESS</label><div className="newsletter-input-row"><input id="newsletter-email" type="email" required placeholder="name@email.com" value={email} onChange={e => setEmail(e.target.value)} /><button aria-label="Subscribe"><ArrowUpRight /></button></div><span className="font-mono tiny muted">NO SPAM. UNSUBSCRIBE ANYTIME.</span></>}</form></div><div className="newsletter-decoration">IZY</div></section>
}
