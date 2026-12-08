/**
 * Automated Banking Transfer API, Idempotency & Conservation-of-Funds Check
 */
import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4100';

async function run() {
  await fetch(`${BASE}/api/test/reset`, { method: 'POST' });

  const login = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'demo.buyer@example.com', password: 'DemoPass@123' })
  });
  const { token } = await login.json();
  const authHeader = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  const beforeRes = await fetch(`${BASE}/api/banking/accounts`, { headers: authHeader });
  const beforeData = await beforeRes.json();
  const totalBefore = beforeData.accounts.reduce((s, a) => s + a.balance, 0);

  // 1. Valid transfer
  const idemKey = 'idem-test-001';
  const tx1 = await fetch(`${BASE}/api/banking/transfers`, {
    method: 'POST',
    headers: { ...authHeader, 'Idempotency-Key': idemKey },
    body: JSON.stringify({ fromAccount: 'ACC-101', toAccount: 'ACC-102', amount: 5000 })
  });
  assert.equal(tx1.status, 201);
  const receipt1 = await tx1.json();

  // 2. Idempotent replay (must NOT double-debit)
  const txReplay = await fetch(`${BASE}/api/banking/transfers`, {
    method: 'POST',
    headers: { ...authHeader, 'Idempotency-Key': idemKey },
    body: JSON.stringify({ fromAccount: 'ACC-101', toAccount: 'ACC-102', amount: 5000 })
  });
  assert.equal(txReplay.status, 200);
  const receipt2 = await txReplay.json();
  assert.equal(receipt2.transactionId, receipt1.transactionId);

  // 3. Negative: Insufficient Funds -> 422
  const overdraw = await fetch(`${BASE}/api/banking/transfers`, {
    method: 'POST',
    headers: { ...authHeader, 'Idempotency-Key': 'idem-test-002' },
    body: JSON.stringify({ fromAccount: 'ACC-101', toAccount: 'ACC-102', amount: 999999 })
  });
  assert.equal(overdraw.status, 422);

  // 4. Ledger Invariant Check
  const afterRes = await fetch(`${BASE}/api/banking/accounts`, { headers: authHeader });
  const afterData = await afterRes.json();
  const totalAfter = afterData.accounts.reduce((s, a) => s + a.balance, 0);
  assert.equal(totalAfter, totalBefore, 'Total system funds must remain invariant');

  const acc101 = afterData.accounts.find((a) => a.accountId === 'ACC-101');
  const acc102 = afterData.accounts.find((a) => a.accountId === 'ACC-102');
  assert.equal(acc101.balance, 45000);
  assert.equal(acc102.balance, 25000);

  console.log('ALL BANKING API, IDEMPOTENCY & LEDGER CHECKS PASSED');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
