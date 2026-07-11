import { useState } from 'react'

function Contact() {
  let [name, setName] = useState('')
  let [email, setEmail] = useState('')
  let [message, setMessage] = useState('')
  let [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // ye sirf UI demo ke liye hai, koi backend nahi hai abhi
    console.log('Contact form: ' + name + ', ' + email + ', ' + message)
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="contact-box">
      <h2 className="section-title">Contact Us</h2>

      <div className="contact-form">
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={function (e) { setName(e.target.value) }}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={function (e) { setEmail(e.target.value) }}
        />

        <label>Message</label>
        <textarea
          rows="4"
          value={message}
          onChange={function (e) { setMessage(e.target.value) }}
        ></textarea>

        <button onClick={handleSubmit} className="cta-btn">Send</button>

        {sent && <p className="status-text">Thanks! We got your message.</p>}
      </div>
    </div>
  )
}

export default Contact
