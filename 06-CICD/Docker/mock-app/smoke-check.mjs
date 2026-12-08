import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4100';

async function run() {
  const health = await fetch(`${BASE}/api/health`);
  assert.equal(health.status, 200);
  const healthBody = await health.json();
  assert.equal(healthBody.status, 'UP');

  // Login
  const loginRes = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'demo.buyer@example.com', password: 'DemoPass@123' })
  });
  assert.equal(loginRes.status, 200);
  const { token } = await loginRes.json();
  assert.ok(token);

  // Create -> Get -> Patch -> CRM Check -> Delete chain
  const createRes = await fetch(`${BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      customerEmail: 'smoke@example.com',
      items: [{ sku: 'SKU-HP-01', name: 'Wireless Headphones', unitPrice: 2000, qty: 2 }],
      paymentMethod: 'UPI'
    })
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.subtotal, 4000);
  assert.equal(created.tax, 720);
  assert.equal(created.totalAmount, 4720);

  const patchRes = await fetch(`${BASE}/api/orders/${created.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status: 'CONFIRMED' })
  });
  assert.equal(patchRes.status, 200);

  const crmRes = await fetch(`${BASE}/api/crm/fulfilment/${created.id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.equal(crmRes.status, 200);
  const crm = await crmRes.json();
  assert.equal(crm.fulfilmentStage, 'PROCESSING');

  const delRes = await fetch(`${BASE}/api/orders/${created.id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.equal(delRes.status, 200);

  console.log('ALL MOCK API SMOKE CHECKS PASSED');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
