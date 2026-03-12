'use client';
import { useEffect } from 'react';

export default function LoftloaderDismiss() {
  useEffect(() => {
    const dismiss = () => {
      const loader = document.getElementById('loftloader-wrapper');
      if (!loader) return;
      loader.style.transition = 'opacity 0.6s ease';
      loader.style.opacity = '0';
      setTimeout(() => {
        if (loader) loader.style.display = 'none';
      }, 600);
    };

    if (document.readyState === 'complete') {
      dismiss();
    } else {
      window.addEventListener('load', dismiss, { once: true });
    }

    // Failsafe: force hide after 4 seconds no matter what
    const failsafe = setTimeout(dismiss, 4000);
    return () => clearTimeout(failsafe);
  }, []);

  return null;
}
