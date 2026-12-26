// This public deployment URL is enabled only after testing anonymous access.
export const endpoint = '';

export async function submitContact(fields) {
  if (!endpoint) throw new Error('No contact endpoint');
  const response = await fetch(endpoint, {
    method:'POST', body:JSON.stringify({kind:'contact', ...fields}),
    credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(20000)
  });
  if (!response.ok || (await response.json()).ok !== true) throw new Error('Unconfirmed delivery');
}

export function count(kind, plan = '') {
  if (!endpoint || location.hostname !== 'islatechops.com' || navigator.webdriver ||
    navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const page = location.pathname === '/en/' ? 'en' : location.pathname === '/local/' ? 'local' : 'es';
  fetch(endpoint, {
    method:'POST', body:JSON.stringify({kind, page, plan}), mode:'no-cors',
    credentials:'omit', referrerPolicy:'no-referrer', keepalive:true
  }).catch(() => {});
}
