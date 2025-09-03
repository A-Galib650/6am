
'use client';

import { useState } from 'react';
import SignInModal from '@/components/SignInModal';
import SignUpModal from '@/components/SignUpModal';

export default function AuthModalManager() {
  const [signInOpen, setSignInOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);

  return (
    <>
      <button onClick={() => setSignInOpen(true)}>Sign In</button>

      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSignUpClick={() => {
          setSignInOpen(false);
          setSignUpOpen(true);
        }}
      />

      <SignUpModal
        open={signUpOpen}
        onClose={() => setSignUpOpen(false)}
        onSignInClick={() => {
          setSignUpOpen(false);
          setSignInOpen(true);
        }}
      />
    </>
  );
}
