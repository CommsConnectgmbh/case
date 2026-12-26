'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** Der frühere Abschnitt #technik ist eine eigene Seite. Alte Links (Lesezeichen, Mails) führen dorthin. */
export default function TechnikAnker() {
  const router = useRouter();

  useEffect(() => {
    const pruefe = () => {
      if (window.location.hash === '#technik') router.replace('/technik');
    };
    pruefe();
    window.addEventListener('hashchange', pruefe);
    return () => window.removeEventListener('hashchange', pruefe);
  }, [router]);

  return null;
}
