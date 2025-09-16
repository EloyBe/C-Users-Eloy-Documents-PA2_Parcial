// Cliente HTTP genérico (capa de bajo nivel)
export async function request(method, url, data){
  const options = { method, headers: { 'Content-Type': 'application/json' } };
  if(data) options.body = JSON.stringify(data);
  const res = await fetch(url, options);
  if(!res.ok){
    const detail = await res.text().catch(()=> '');
    throw new Error(`HTTP ${res.status} ${res.statusText} — ${detail}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if(contentType.includes('application/json')) return res.json();
  return res.text();
}

export const http = {
  get: (url) => request('GET', url),
  post: (url, data) => request('POST', url, data),
  put: (url, data) => request('PUT', url, data),
  del: (url) => request('DELETE', url)
};
