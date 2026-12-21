'use client'

import { useState } from 'react'

export function PasswordField({ creating }: { creating: boolean }) {
  const [visible, setVisible] = useState(false)
  return (
    <div>
      <label htmlFor="password">{creating ? 'New password' : 'Password'}</label>
      <div className="passwordField">
        <input id="password" name="password" type={visible ? 'text' : 'password'}
          autoComplete={creating ? 'new-password' : 'current-password'}
          required minLength={creating ? 12 : undefined} maxLength={256}
          aria-describedby={creating ? 'passwordHelp' : undefined} />
        <button type="button" aria-controls="password" aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'}</button>
      </div>
      {creating && <small id="passwordHelp">Use at least 12 characters. A few unrelated words work well.</small>}
    </div>
  )
}
