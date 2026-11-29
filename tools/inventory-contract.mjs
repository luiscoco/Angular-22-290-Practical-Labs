import assert from 'node:assert/strict';
const base = 'http://localhost:4401';
async function session(role) {
  const response = await fetch(base + '/inventory/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role }),
  });
  assert.equal(response.status, 200);
  const values = response.headers.getSetCookie().map((cookie) => cookie.split(';')[0]);
  const token = decodeURIComponent(
    values.find((cookie) => cookie.startsWith('XSRF-TOKEN=')).slice('XSRF-TOKEN='.length),
  );
  return { Cookie: values.join('; '), 'X-XSRF-TOKEN': token, 'Content-Type': 'application/json' };
}
assert.equal((await fetch(base + '/inventory/products')).status, 401);
const viewer = await session('viewer');
assert.equal(
  (
    await fetch(base + '/inventory/products', {
      method: 'POST',
      headers: viewer,
      body: JSON.stringify({ name: 'Denied', stock: 1 }),
    })
  ).status,
  403,
);
const manager = await session('manager');
const missing = { ...manager };
delete missing['X-XSRF-TOKEN'];
assert.equal(
  (
    await fetch(base + '/inventory/products', {
      method: 'POST',
      headers: missing,
      body: JSON.stringify({ name: 'No CSRF', stock: 1 }),
    })
  ).status,
  400,
);
const name = 'Contract ' + crypto.randomUUID();
const created = await fetch(base + '/inventory/products', {
  method: 'POST',
  headers: manager,
  body: JSON.stringify({ name, stock: 3 }),
});
assert.equal(created.status, 201);
const item = await created.json();
const page = await (
  await fetch(base + '/inventory/products?q=' + encodeURIComponent(name) + '&page=1&size=5', {
    headers: manager,
  })
).json();
assert.equal(page.total, 1);
assert.equal(page.items[0].id, item.id);
assert.equal(
  (
    await fetch(base + '/inventory/products/' + item.id, {
      method: 'PUT',
      headers: manager,
      body: JSON.stringify({ name, stock: 7 }),
    })
  ).status,
  200,
);
assert.equal(
  (await fetch(base + '/inventory/products/' + item.id, { method: 'DELETE', headers: manager }))
    .status,
  204,
);
console.log(
  'Inventory authentication, CSRF, permission, create, search, pagination, update and delete contracts passed.',
);
