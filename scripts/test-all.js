const BASE = process.env.TEST_BASE_URL || 'http://localhost:3000';

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  const data = await res.json();
  console.log(`\nGET ${path} -> ${res.status}`);
  console.log(JSON.stringify(data, null, 2).slice(0, 1800));
}

async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  console.log(`\nPOST ${path} -> ${res.status}`);
  console.log(JSON.stringify(data, null, 2).slice(0, 1800));
}

await get('/api/health');
await get('/api/config');
await get('/api/weather');
await get('/api/map-context?destinationId=hoan-kiem&profile=mobility,anxiety');
await post('/api/linh', {
  prompt: 'Build me a calm 2-hour wheelchair-accessible morning route with shade every 20 minutes, accessible toilets, and a safe breakfast stop.',
  profile: ['mobility', 'anxiety'],
  destinationId: 'hoan-kiem',
  city: 'Hanoi'
});
