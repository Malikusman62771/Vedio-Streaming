import { useState } from 'react'
import { Mail, Phone, MapPin, Clock } from './Icons'

const ContactSection = () => {
  const [status, setStatus] = useState('idle')

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Contact Us</h2>
          <p>Need help or have a question? Our team is here for you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Get in touch</h3>
            <p className="contact-subtitle">Reach out anytime. We usually respond within 24 hours.</p>

            <div className="contact-items">
              <div className="contact-item-row">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div className="contact-item-text">
                  <div className="contact-item-title">Email</div>
                  <div className="contact-item-value">malikusman62771@gmail.com</div>
                </div>
              </div>

              <div className="contact-item-row">
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div className="contact-item-text">
                  <div className="contact-item-title">Phone</div>
                  <div className="contact-item-value">+92 (305) 497-0910</div>
                </div>
              </div>

              <div className="contact-item-row">
                <div className="contact-icon">
                  <MapPin size={18} />
                </div>
                <div className="contact-item-text">
                  <div className="contact-item-title">Address</div>
                  <div className="contact-item-value">123 Streaming Street, Lahore, Pak</div>
                </div>
              </div>

              <div className="contact-item-row">
                <div className="contact-icon">
                  <Clock size={18} />
                </div>
                <div className="contact-item-text">
                  <div className="contact-item-title">Hours</div>
                  <div className="contact-item-value">Mon - Fri, 9:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <h3>Send a message</h3>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault()
                setStatus('sent')
                window.setTimeout(() => setStatus('idle'), 2500)
              }}
            >
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" type="text" placeholder="Your name" required />
                </div>
                <div className="contact-field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" required />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="How can we help?" required />
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Write your message..." required />
              </div>

              <button className="contact-submit" type="submit">
                {status === 'sent' ? 'Message sent' : 'Send message'}
              </button>

              {status === 'sent' && (
                <div className="contact-success" role="status">
                  Thanks! We’ll get back to you shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
