import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import * as webPush from 'web-push';
const developmentVapid = webPush.generateVAPIDKeys();
webPush.setVapidDetails(
  'mailto:instructor@example.edu',
  process.env.VAPID_PUBLIC_KEY ?? developmentVapid.publicKey,
  process.env.VAPID_PRIVATE_KEY ?? developmentVapid.privateKey,
);
const subscriptions = new Map();
const syncReceipts = new Map();

// Resettable classroom data only. This server is deliberately not a production identity provider.
let tags = ['Angular', 'Signals', 'Routing'];
let products = Array.from({ length: 65 }, (_, i) => ({
  id: String(i + 1),
  name: ['Book', 'Pen', 'Workbook', 'Course'][i % 4] + ' ' + (i + 1),
  price: 5 + i,
  stock: 10 + i,
  category: i % 2 ? 'tools' : 'learning',
}));
const courses = [
  { id: 'signals', title: 'Signals', name: 'Signals', role: 'student' },
  { id: 'routing', title: 'Routing', name: 'Routing', role: 'student' },
  { id: '1', title: 'Angular foundations', name: 'Angular foundations', role: 'student' },
];
let flaky = 0;
let profile = { name: 'Ada', email: 'ada@example.com' };
const sessions = new Map();
const csrfTokens = new Map();
function issueCsrf() {
  const now = Date.now();
  for (const [value, expires] of csrfTokens) if (expires < now) csrfTokens.delete(value);
  if (csrfTokens.size >= 1000) csrfTokens.delete(csrfTokens.keys().next().value);
  const token = randomUUID();
  csrfTokens.set(token, now + 10 * 60 * 1000);
  return token;
}
const tenantProjects = new Map([['alpha', []]]);
const json = (res, status, data, headers = {}) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  res.end(JSON.stringify(data));
};
const cookies = (req) =>
  Object.fromEntries(
    (req.headers.cookie ?? '')
      .split(';')
      .filter(Boolean)
      .map((x) => {
        const [k, ...v] = x.trim().split('=');
        return [k, v.join('=')];
      }),
  );
const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost:4300');
  const path = url.pathname;
  const method = req.method ?? 'GET';
  const origin = req.headers.origin;
  if (
    ['http://localhost:4200', 'http://localhost:4202', 'http://localhost:4400'].includes(origin)
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE',
      'Access-Control-Allow-Headers':
        'Content-Type,X-APP-XSRF,X-XSRF-TOKEN,Idempotency-Key,If-Match',
    });
    res.end();
    return;
  }
  if (path === '/api/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    let n = 0;
    const timer = setInterval(
      () =>
        res.write(
          'data: ' + JSON.stringify({ sequence: ++n, message: 'Server update ' + n }) + '\n\n',
        ),
      800,
    );
    req.on('close', () => clearInterval(timer));
    return;
  }
  const delay = Number(url.searchParams.get('delay') ?? 150);
  if (delay > 0) await new Promise((resolve) => setTimeout(resolve, Math.min(delay, 5000)));
  if (res.destroyed) return;
  let raw = Buffer.alloc(0);
  try {
    for await (const chunk of req) {
      raw = Buffer.concat([raw, chunk]);
      if (raw.length > 6 * 1024 * 1024) {
        json(res, 413, { message: 'Upload too large' });
        return;
      }
    }
  } catch {
    return;
  }
  let body = {};
  if (raw.length && (req.headers['content-type'] ?? '').includes('application/json')) {
    try {
      body = JSON.parse(raw.toString());
    } catch {
      json(res, 400, { message: 'Invalid JSON' });
      return;
    }
  }
  const session = sessions.get(cookies(req)['course-session']);
  if (path === '/api/health') {
    json(res, 200, { ready: true });
    return;
  }
  if (path === '/api/echo') {
    json(res, 200, {
      method,
      lessonHeader: req.headers['x-course-lesson'] ?? null,
      authorizationPresent: !!req.headers.authorization,
    });
    return;
  }
  if (path === '/api/profile') {
    if (method === 'PUT') {
      if (typeof body.name !== 'string' || typeof body.email !== 'string') {
        json(res, 400, { message: 'Profile fields required' });
        return;
      }
      profile = { name: body.name, email: body.email };
    }
    json(res, 200, profile);
    return;
  }
  if (path === '/api/session' && method === 'POST') {
    const id = randomUUID();
    const role = body.role === 'instructor' ? 'instructor' : 'student';
    sessions.set(id, { name: 'Ada', role, tenants: ['alpha'] });
    json(
      res,
      200,
      { name: 'Ada', role },
      {
        'Set-Cookie': [
          `course-session=${id}; HttpOnly; SameSite=Lax; Path=/`,
          `APP-XSRF=${issueCsrf()}; SameSite=Lax; Path=/`,
        ],
      },
    );
    return;
  }
  if (path === '/api/session' && method === 'DELETE') {
    sessions.delete(cookies(req)['course-session']);
    json(
      res,
      200,
      { signedOut: true },
      { 'Set-Cookie': 'course-session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' },
    );
    return;
  }
  if (path === '/bff/user') {
    if (!session) {
      json(res, 401, { message: 'Session required' });
      return;
    }
    json(res, 200, session);
    return;
  }
  if (path === '/bff/login') {
    const id = randomUUID();
    sessions.set(id, { name: 'Ada', role: 'student', tenants: ['alpha'] });
    res.writeHead(302, {
      Location: '/prompt-204',
      'Set-Cookie': `course-session=${id}; HttpOnly; SameSite=Lax; Path=/`,
    });
    res.end();
    return;
  }
  if (path === '/bff/logout' && method === 'POST') {
    sessions.delete(cookies(req)['course-session']);
    json(
      res,
      200,
      { signedOut: true },
      { 'Set-Cookie': 'course-session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' },
    );
    return;
  }
  if (path === '/api/reset' && method === 'POST') {
    flaky = 0;
    tags = ['Angular', 'Signals', 'Routing'];
    json(res, 200, { reset: true });
    return;
  }
  if (path === '/api/flaky') {
    if (++flaky === 1) {
      json(res, 503, { message: 'Temporary teaching failure' });
      return;
    }
    json(res, 200, { message: 'Recovered', attempt: flaky });
    return;
  }
  if (path === '/api/error') {
    json(res, Number(url.searchParams.get('status') ?? 500), {
      message: 'The demonstration request failed',
    });
    return;
  }
  if (path === '/api/me') {
    json(res, 200, {
      id: 1,
      name: 'Ada',
      role: session?.role ?? 'student',
      permissions:
        session?.role === 'instructor' ? ['product:read', 'product:delete'] : ['product:read'],
    });
    return;
  }
  if (path === '/api/check') {
    const name = (
      url.searchParams.get('u') ??
      url.searchParams.get('username') ??
      ''
    ).toLowerCase();
    json(res, 200, {
      available: !['admin', 'ada', 'taken'].includes(name),
      valid: !['admin', 'ada', 'taken'].includes(name),
    });
    return;
  }
  if (path === '/api/xsrf') {
    json(
      res,
      200,
      { issued: true },
      { 'Set-Cookie': `XSRF-TOKEN=${issueCsrf()}; SameSite=Lax; Path=/` },
    );
    return;
  }
  if (path === '/api/secure-write' && method === 'POST') {
    const token = req.headers['x-app-xsrf'] ?? req.headers['x-xsrf-token'];
    const jar = cookies(req);
    if (
      typeof token !== 'string' ||
      !token ||
      (csrfTokens.get(token) ?? 0) < Date.now() ||
      ![jar['XSRF-TOKEN'], jar['APP-XSRF']].includes(token)
    ) {
      json(res, 403, { message: 'CSRF token missing or invalid' });
      return;
    }
    json(res, 200, { saved: true });
    return;
  }
  if (path === '/api/public-config') {
    json(res, 200, {
      apiBase: '/api',
      deployment: 'classroom',
      oidcClientId: 'public-browser-client',
    });
    return;
  }
  if (path === '/api/telemetry' && method === 'POST') {
    json(res, 202, {
      accepted: true,
      category:
        typeof body.category === 'string' ? body.category.slice(0, 80) : 'client-diagnostic',
    });
    return;
  }
  if (path === '/api/sync' && method === 'POST') {
    const key = req.headers['idempotency-key'];
    if (
      typeof key !== 'string' ||
      !key ||
      typeof body.name !== 'string' ||
      !body.name.trim() ||
      body.name.length > 100
    ) {
      json(res, 400, { message: 'Valid idempotency key and name required' });
      return;
    }
    if (syncReceipts.has(key)) {
      json(res, 200, syncReceipts.get(key));
      return;
    }
    if (body.name.toLowerCase() === 'conflict') {
      json(res, 409, { message: 'Resolve the classroom name conflict before retrying' });
      return;
    }
    const item = { id: randomUUID(), name: body.name, price: 10, stock: 1, category: 'learning' };
    products.push(item);
    const receipt = { acknowledged: true, item };
    syncReceipts.set(key, receipt);
    json(res, 201, receipt);
    return;
  }
  if (path === '/api/tags') {
    if (method === 'POST') {
      const name = String(body.name ?? '').trim();
      if (!name) {
        json(res, 400, { message: 'Name required' });
        return;
      }
      tags = [...tags, name];
      json(res, 201, { name });
      return;
    }
    json(res, 200, tags);
    return;
  }
  if (path.startsWith('/api/courses')) {
    const id = decodeURIComponent(path.split('/')[3] ?? '');
    if (!id) {
      json(res, 200, courses);
      return;
    }
    if (id === 'error') {
      json(res, 500, { message: 'Controlled course failure' });
      return;
    }
    json(
      res,
      200,
      courses.find((c) => c.id === id) ?? {
        id,
        title: 'Course ' + id,
        name: 'Course ' + id,
        role: 'student',
      },
    );
    return;
  }
  if (path.startsWith('/api/orders')) {
    json(res, 200, [
      { id: 1, userId: 1, total: 24, status: 'pending' },
      { id: 2, userId: 1, total: 12, status: 'shipped' },
    ]);
    return;
  }
  if (path.startsWith('/api/products')) {
    const id = decodeURIComponent(path.split('/')[3] ?? '');
    if (method === 'DELETE' && !session) {
      json(res, 401, { message: 'Session required' });
      return;
    }
    if (method === 'DELETE' && session?.role !== 'instructor') {
      json(res, 403, { message: 'Instructor permission required' });
      return;
    }
    if (method === 'POST') {
      const item = {
        id: randomUUID(),
        name: String(body.name ?? 'Untitled'),
        price: Number(body.price ?? 0),
        stock: Number(body.stock ?? 0),
        category: 'learning',
      };
      products = [...products, item];
      json(res, 201, item);
      return;
    }
    if (id) {
      const item = products.find((p) => p.id === id);
      if (!item) {
        json(res, 404, { message: 'Product not found' });
        return;
      }
      if (method === 'DELETE') {
        products = products.filter((p) => p.id !== id);
        json(res, 200, { deleted: true });
        return;
      }
      if (method === 'PUT' || method === 'PATCH') {
        Object.assign(item, body, { id });
        json(res, 200, item);
        return;
      }
      json(res, 200, item);
      return;
    }
    const q = (url.searchParams.get('q') ?? url.searchParams.get('search') ?? '').toLowerCase();
    const category = url.searchParams.get('category');
    const filtered = products.filter(
      (p) => p.name.toLowerCase().includes(q) && (!category || p.category === category),
    );
    if (url.searchParams.has('page')) {
      const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
      const size = Math.max(1, Math.min(100, Number(url.searchParams.get('size')) || 25));
      json(res, 200, {
        items: filtered.slice((page - 1) * size, page * size),
        total: filtered.length,
        page,
        size,
      });
      return;
    }
    json(res, 200, filtered);
    return;
  }
  if (path === '/api/uploads' && method === 'POST') {
    const split = raw.indexOf(Buffer.from('\r\n\r\n'));
    const data = split >= 0 ? raw.subarray(split + 4) : raw;
    const png = data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const jpg = data[0] === 255 && data[1] === 216 && data[2] === 255;
    if (!png && !jpg) {
      json(res, 400, { message: 'Backend rejected the file signature; PNG/JPEG required' });
      return;
    }
    json(res, 201, { uploaded: true, bytes: data.length, id: randomUUID() });
    return;
  }
  if (path.startsWith('/api/tenants/')) {
    const tenant = path.split('/')[3];
    if (!session) {
      json(res, 401, { message: 'Session required' });
      return;
    }
    if (!session.tenants.includes(tenant)) {
      json(res, 403, { message: 'Tenant membership required' });
      return;
    }
    const items = tenantProjects.get(tenant) ?? [];
    if (method === 'POST' && path.endsWith('/projects')) {
      if (session.role !== 'instructor') {
        json(res, 403, { message: 'Instructor permission required' });
        return;
      }
      if (typeof body.project !== 'string' || !body.project.trim() || body.project.length > 100) {
        json(res, 400, { message: 'Valid project name required' });
        return;
      }
      const project = { id: randomUUID(), name: body.project.trim() };
      items.push(project);
      tenantProjects.set(tenant, items);
      json(res, 201, project);
      return;
    }
    json(res, 200, { tenant, activeUsers: 12, projectCount: items.length, projects: items });
    return;
  }
  if (path === '/api/like' && (method === 'PUT' || method === 'POST')) {
    json(res, 200, { liked: !!body.liked });
    return;
  }
  if (path === '/api/public/catalog' || path.startsWith('/api/public/catalog/')) {
    json(res, 200, products.slice(0, 5), {
      'Cache-Control': 'public, max-age=60',
      ETag: '"catalog-v1"',
    });
    return;
  }
  if (path === '/api/push/key') {
    json(res, 200, { publicKey: process.env.VAPID_PUBLIC_KEY ?? developmentVapid.publicKey });
    return;
  }
  if (path === '/api/push/subscriptions' && method === 'POST') {
    try {
      const endpoint = new URL(body.endpoint);
      const allowed = [
        'fcm.googleapis.com',
        'updates.push.services.mozilla.com',
        'web.push.apple.com',
        'wns.windows.com',
      ];
      if (
        endpoint.protocol !== 'https:' ||
        !allowed.some(
          (host) => endpoint.hostname === host || endpoint.hostname.endsWith('.' + host),
        ) ||
        !body.keys?.p256dh ||
        !body.keys?.auth
      ) {
        json(res, 400, { message: 'Invalid browser push subscription' });
        return;
      }
      if (subscriptions.size >= 50 && !subscriptions.has(body.endpoint)) {
        json(res, 429, { message: 'Classroom subscription limit reached' });
        return;
      }
      subscriptions.set(body.endpoint, body);
      json(res, 201, { registered: true });
    } catch {
      json(res, 400, { message: 'Invalid push subscription' });
    }
    return;
  }
  if (path === '/api/push/send' && method === 'POST') {
    if (!subscriptions.size) {
      json(res, 409, { message: 'Subscribe first' });
      return;
    }
    const payload = JSON.stringify({
      notification: {
        title: 'Angular lesson',
        body: 'Your practical push example works',
        icon: '/icons/icon-192.png',
      },
    });
    let delivered = 0;
    for (const [endpoint, subscription] of subscriptions) {
      try {
        await webPush.sendNotification(subscription, payload, { TTL: 60, timeout: 8000 });
        delivered++;
      } catch (error) {
        if ([404, 410].includes(error.statusCode)) subscriptions.delete(endpoint);
      }
    }
    json(res, delivered ? 200 : 502, { delivered });
    return;
  }
  json(res, 404, { message: 'No classroom endpoint for ' + path });
});
server.listen(4300, '127.0.0.1', () =>
  console.log('Classroom API: http://localhost:4300 — resettable local demonstration data'),
);
