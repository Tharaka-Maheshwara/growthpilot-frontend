export const screens = {
  password: ['Welcome back', 'Sign in to manage your campaigns and social accounts.', 'Sign in'],
  register: ['Create your account', 'Start with your email. We’ll send a code to verify it.', 'Create account'],
  send: ['Sign in by email', 'We’ll send a one-time code. New here? This also creates your account.', 'Send my code'],
  verify: ['Check your inbox', 'Use the email address you just entered and the code we sent.', 'Verify and continue'],
  confirm: ['Verify your email', 'Enter your email address and the confirmation code from your inbox.', 'Verify my email'],
  resend: ['Request a new code', 'Use the email address you signed up with.', 'Resend confirmation'],
  forgot: ['Reset your password', 'Enter your email to request a password reset code.', 'Send reset code'],
  reset: ['Choose a new password', 'If your email is registered, check your inbox for a reset code.', 'Save new password'],
}

export const errors: Record<string, string> = {
  credentials: 'We couldn’t sign you in. Check your email and password or try an email code.',
  email: 'Enter a valid email address.',
  length: 'Use a password between 12 and 256 characters.',
  signup: 'We couldn’t create your account. Try a different password or sign in if you already registered.',
  send: 'We couldn’t send a code. Wait a moment and try again.',
  code: 'That code is invalid or expired. Check the most recent email or request a new code.',
  reset: 'Your password was not changed. Request a new code and choose a different password.',
  google: 'Google sign-in was not completed. Try again or use email.',
  unavailable: 'Sign-in is temporarily unavailable. Please try again shortly.',
}
