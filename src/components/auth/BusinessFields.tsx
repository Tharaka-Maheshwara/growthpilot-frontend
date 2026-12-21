import { businesses } from '../../data/businesses'

export function BusinessFields() {
  return (
    <>
      <label>
        Your name
        <input name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label>
        Business name
        <input name="business" required autoComplete="organization" maxLength={80} />
      </label>
      <label>
        Business type
        <input
          name="category"
          required
          list="business-types"
          placeholder="Search or enter your own"
          maxLength={80}
        />
      </label>
      <datalist id="business-types">
        {businesses.map(([name]) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <details>
        <summary>Business pages (optional)</summary>
        <label>
          Facebook page
          <input name="facebook" placeholder="Page name or link" maxLength={200} />
        </label>
        <label>
          Instagram
          <input name="instagram" placeholder="@username or link" maxLength={200} />
        </label>
      </details>
    </>
  )
}

export function ContactPreferences() {
  return (
    <>
      <label>
        WhatsApp number (optional)
        <input
          name="whatsapp"
          autoComplete="tel"
          type="tel"
          placeholder="07X XXX XXXX"
          pattern="[+]?[0-9 \(\)\-]{7,24}"
          maxLength={25}
        />
      </label>
      <details>
        <summary>How we use your details</summary>
        <p>
          GrowthPilot uses Supabase to verify your email and store your profile. Your business name
          helps set up your workspace. Entering social links does not grant account access.
        </p>
      </details>
      <label className="checkLine">
        <input type="checkbox" required name="privacy" />
        I’ve read the information about how my details are used.
      </label>
      <label className="checkLine">
        <input type="checkbox" name="updates" />
        Send me product news and offers by email or WhatsApp (optional).
      </label>
    </>
  )
}
