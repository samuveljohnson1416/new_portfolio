'use client';
import { useEffect } from 'react';

export default function Visit() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VISIT_ALERTS !== '1' || navigator.doNotTrack === '1'
      || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true)) return;
    function notify() {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', notify);
      try {
        if (sessionStorage.getItem('visit-notified')) return;
        sessionStorage.setItem('visit-notified', '1');
      } catch { return; }
      void fetch('/api/visit', {method:'POST', credentials:'omit', referrerPolicy:'origin', keepalive:true}).catch(()=>{});
    }
    document.addEventListener('visibilitychange', notify);
    notify();
    return () => document.removeEventListener('visibilitychange', notify);
  }, []);
  return null;
}
