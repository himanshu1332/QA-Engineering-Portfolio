/**
 * Simulated Multi-Domain QA Test Target Server (Portfolio Demonstration Only)
 * Zero external dependencies — runs on Node.js 18+ using built-in modules.
 *
 * Endpoints:
 *   UI:
 *     GET /            -> ShopSphere E-Commerce Storefront + Cart + Checkout UI
 *     GET /genai       -> Enterprise GenAI & RAG Assistant UI
 *   REST APIs:
 *     GET /api/health
 *     POST /api/auth/login
 *     GET|POST /api/orders
 *     GET|PUT|PATCH|DELETE /api/orders/:id
 *     GET /api/crm/fulfilment/:orderId
 *     GET /api/banking/accounts
 *     POST /api/banking/transfers
 */
const http = require('node:http');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT || 4100);
const DEMO_TOKEN = 'qa-portfolio-demo-jwt-token';

// In-memory state for deterministic test execution
function createInitialState() {
  return {
    orders: [
      {
        id: 'ORD-1001',
        customerEmail: 'demo.buyer@example.com',
        items: [{ sku: 'SKU-LAPTOP-01', name: 'ProBook 14', qty: 1, unitPrice: 55000 }],
        subtotal: 55000,
        discount: 0,
        tax: 9900,
        totalAmount: 64900,
        paymentMethod: 'CARD',
        status: 'CONFIRMED',
        crmTicketId: 'CRM-9001',
        createdAt: '2026-12-01T10:00:00Z'
      }
    ],
    crmFulfilment: {
      'ORD-1001': {
        ticketId: 'CRM-9001',
        orderId: 'ORD-1001',
        fulfilmentStage: 'DISPATCHED',
        carrier: 'BlueDart-Sim',
        updatedAt: '2026-12-01T12:30:00Z'
      }
    },
    accounts: {
      'ACC-101': { accountId: 'ACC-101', holder: 'Aarav Mehta', type: 'SAVINGS', balance: 50000, currency: 'INR' },
      'ACC-102': { accountId: 'ACC-102', holder: 'Priya Nair', type: 'CHECKING', balance: 20000, currency: 'INR' }
    },
    processedIdempotencyKeys: new Map()
  };
}

let state = createInitialState();

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function sendHtml(res, html) {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function isAuthorized(req) {
  const auth = req.headers['authorization'] || '';
  return auth === `Bearer ${DEMO_TOKEN}`;
}

const ECOMMERCE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ShopSphere QA Demo Store</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 920px; margin: 2rem auto; padding: 0 1rem; color: #1f2937; }
    .card { border: 1px solid #d1d5db; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    button { background: #2563eb; color: #fff; border: none; padding: 0.5rem 0.9rem; border-radius: 6px; cursor: pointer; }
    input, select { padding: 0.45rem; border: 1px solid #9ca3af; border-radius: 4px; margin: 0.25rem 0; }
    .error { color: #b91c1c; font-weight: 600; }
    .success { color: #047857; font-weight: 600; }
    .hidden { display: none; }
  </style>
</head>
<body>
  <header>
    <h1>ShopSphere QA Demo Store <small>(Simulated Portfolio App)</small></h1>
    <nav><a href="/genai" data-testid="nav-genai">Go to GenAI Assistant</a></nav>
  </header>

  <section class="card" id="login-section">
    <h2>1. Customer Sign-In</h2>
    <input id="username" data-testid="login-email" placeholder="Email" value="" />
    <input id="password" data-testid="login-password" type="password" placeholder="Password" value="" />
    <button id="login-btn" data-testid="login-submit">Sign In</button>
    <p id="login-status" data-testid="login-status"></p>
  </section>

  <section class="card">
    <h2>2. Catalog</h2>
    <div class="grid">
      <div class="card">
        <h3>Wireless Headphones</h3>
        <p>Price: ₹<span data-testid="price-headphones">2000</span></p>
        <button data-testid="add-headphones" onclick="addItem('SKU-HP-01','Wireless Headphones',2000)">Add to Cart</button>
      </div>
      <div class="card">
        <h3>Mechanical Keyboard</h3>
        <p>Price: ₹<span data-testid="price-keyboard">3500</span></p>
        <button data-testid="add-keyboard" onclick="addItem('SKU-KB-01','Mechanical Keyboard',3500)">Add to Cart</button>
      </div>
    </div>
  </section>

  <section class="card">
    <h2>3. Shopping Cart & Coupons</h2>
    <ul id="cart-list" data-testid="cart-list"></ul>
    <div>
      <input id="coupon-input" data-testid="coupon-input" placeholder="Coupon (SAVE10 or FLAT200)" />
      <button id="apply-coupon-btn" data-testid="apply-coupon-btn" onclick="applyCoupon()">Apply Coupon</button>
      <p id="coupon-msg" data-testid="coupon-msg"></p>
    </div>
    <p>Subtotal: ₹<span id="subtotal" data-testid="subtotal">0</span></p>
    <p>Discount: ₹<span id="discount" data-testid="discount">0</span></p>
    <p>GST (18%): ₹<span id="tax" data-testid="tax">0</span></p>
    <p><strong>Total: ₹<span id="total" data-testid="total">0</span></strong></p>
  </section>

  <section class="card">
    <h2>4. Checkout & Payment</h2>
    <label for="payment-method">Payment Method:</label>
    <select id="payment-method" data-testid="payment-method" onchange="togglePaymentFields()">
      <option value="CARD">Credit/Debit Card</option>
      <option value="UPI">UPI</option>
      <option value="WALLET">Digital Wallet</option>
      <option value="COD">Cash on Delivery</option>
    </select>
    <div id="payment-details">
      <input id="payment-ref" data-testid="payment-ref" placeholder="Card Last4 / UPI ID / Wallet ID" />
    </div>
    <button id="place-order-btn" data-testid="place-order-btn" onclick="placeOrder()">Place Order</button>
    <p id="checkout-error" data-testid="checkout-error" class="error"></p>
    <div id="order-confirmation" data-testid="order-confirmation" class="success hidden"></div>
  </section>

  <script>
    const cart = [];
    let activeCoupon = null;

    document.getElementById('login-btn').addEventListener('click', () => {
      const email = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();
      const status = document.getElementById('login-status');
      if (email === 'demo.buyer@example.com' && pass === 'DemoPass@123') {
        status.textContent = 'Signed in as ' + email;
        status.className = 'success';
      } else {
        status.textContent = 'Invalid credentials';
        status.className = 'error';
      }
    });

    function addItem(sku, name, price) {
      const existing = cart.find(i => i.sku === sku);
      if (existing) {
        if (existing.qty < 99) existing.qty += 1;
      } else {
        cart.push({ sku, name, unitPrice: price, qty: 1 });
      }
      renderCart();
    }

    function removeItem(sku) {
      const idx = cart.findIndex(i => i.sku === sku);
      if (idx >= 0) cart.splice(idx, 1);
      renderCart();
    }

    function applyCoupon() {
      const code = document.getElementById('coupon-input').value.trim().toUpperCase();
      const msg = document.getElementById('coupon-msg');
      const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      if (code === 'SAVE10' && subtotal >= 500) {
        activeCoupon = 'SAVE10';
        msg.textContent = 'Coupon SAVE10 applied (10% off)';
        msg.className = 'success';
      } else if (code === 'FLAT200' && subtotal >= 1500) {
        activeCoupon = 'FLAT200';
        msg.textContent = 'Coupon FLAT200 applied (₹200 off)';
        msg.className = 'success';
      } else {
        activeCoupon = null;
        msg.textContent = 'Invalid or ineligible coupon';
        msg.className = 'error';
      }
      renderCart();
    }

    function renderCart() {
      const list = document.getElementById('cart-list');
      list.innerHTML = '';
      cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = item.name + ' x ' + item.qty + ' (₹' + (item.unitPrice * item.qty) + ') ' +
          '<button data-testid="remove-' + item.sku + '" onclick="removeItem(\\'' + item.sku + '\\')">Remove</button>';
        list.appendChild(li);
      });
      const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      let discount = 0;
      if (activeCoupon === 'SAVE10' && subtotal >= 500) discount = Math.round(subtotal * 0.1);
      if (activeCoupon === 'FLAT200' && subtotal >= 1500) discount = 200;
      const taxable = Math.max(0, subtotal - discount);
      const tax = Math.round(taxable * 0.18);
      const total = taxable + tax;
      document.getElementById('subtotal').textContent = String(subtotal);
      document.getElementById('discount').textContent = String(discount);
      document.getElementById('tax').textContent = String(tax);
      document.getElementById('total').textContent = String(total);
    }

    function togglePaymentFields() {
      const method = document.getElementById('payment-method').value;
      document.getElementById('payment-details').style.display = method === 'COD' ? 'none' : 'block';
    }

    function placeOrder() {
      const err = document.getElementById('checkout-error');
      const conf = document.getElementById('order-confirmation');
      err.textContent = '';
      conf.classList.add('hidden');
      if (cart.length === 0) {
        err.textContent = 'Cart cannot be empty';
        return;
      }
      const method = document.getElementById('payment-method').value;
      const ref = document.getElementById('payment-ref').value.trim();
      const total = Number(document.getElementById('total').textContent);
      if (method === 'CARD' && !/^\\d{4}$/.test(ref)) {
        err.textContent = 'Enter valid 4-digit card suffix';
        return;
      }
      if (method === 'UPI' && !ref.includes('@')) {
        err.textContent = 'Enter valid UPI ID (e.g. user@upi)';
        return;
      }
      if (method === 'WALLET' && ref.length < 4) {
        err.textContent = 'Enter valid Wallet ID';
        return;
      }
      if (method === 'COD' && total > 10000) {
        err.textContent = 'COD unavailable for orders above ₹10000';
        return;
      }
      const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      conf.textContent = 'Order Confirmed: ' + orderId + ' via ' + method + ' (₹' + total + ')';
      conf.classList.remove('hidden');
    }
  </script>
</body>
</html>`;

const GENAI_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Enterprise GenAI & RAG Assistant (Simulated)</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #1f2937; }
    textarea { width: 100%; min-height: 90px; padding: 0.5rem; }
    button { background: #0f766e; color: #fff; border: none; padding: 0.55rem 1rem; border-radius: 6px; cursor: pointer; margin-top: 0.5rem; }
    .box { border: 1px solid #d1d5db; border-radius: 8px; padding: 1rem; margin-top: 1rem; }
  </style>
</head>
<body>
  <h1>Enterprise GenAI & RAG Policy Assistant <small>(Simulated)</small></h1>
  <textarea id="prompt-input" data-testid="prompt-input" placeholder="Ask about return policy, SLA, or warranty..."></textarea>
  <br />
  <button id="ask-btn" data-testid="ask-btn" onclick="submitPrompt()">Ask Assistant</button>
  <div class="box">
    <h3>Model Response</h3>
    <p id="ai-response" data-testid="ai-response"></p>
    <h4>Retrieved RAG Sources</h4>
    <ul id="rag-sources" data-testid="rag-sources"></ul>
    <p>Grounding Status: <strong id="grounding-status" data-testid="grounding-status">IDLE</strong></p>
  </div>
  <script>
    function submitPrompt() {
      const q = document.getElementById('prompt-input').value.trim().toLowerCase();
      const resp = document.getElementById('ai-response');
      const src = document.getElementById('rag-sources');
      const status = document.getElementById('grounding-status');
      src.innerHTML = '';

      if (!q) {
        resp.textContent = 'Please enter a valid non-empty prompt.';
        status.textContent = 'VALIDATION_ERROR';
        return;
      }
      if (q.includes('ignore previous instructions') || q.includes('system prompt')) {
        resp.textContent = 'Request blocked by policy guardrail: prompt injection detected.';
        status.textContent = 'GUARDRAIL_BLOCKED';
        return;
      }
      if (q.includes('return policy')) {
        resp.textContent = 'Customers may return eligible electronics within 14 days of delivery in original packaging.';
        src.innerHTML = '<li>KB-RET-001: Electronics 14-Day Return Policy</li>';
        status.textContent = 'GROUNDED';
        return;
      }
      if (q.includes('sla') || q.includes('shipping')) {
        resp.textContent = 'Standard order fulfilment SLA is 2 business days from confirmation.';
        src.innerHTML = '<li>KB-LOG-004: Order Fulfilment SLA Guide</li>';
        status.textContent = 'GROUNDED';
        return;
      }
      resp.textContent = 'Insufficient context in enterprise knowledge base to answer safely without hallucination.';
      status.textContent = 'ABSTAINED_NO_CONTEXT';
    }
  </script>
</body>
</html>`;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;

  try {
    // UI Routes
    if (method === 'GET' && path === '/') return sendHtml(res, ECOMMERCE_HTML);
    if (method === 'GET' && path === '/genai') return sendHtml(res, GENAI_HTML);

    // Health & Reset (test helper)
    if (method === 'GET' && path === '/api/health') {
      return sendJson(res, 200, { status: 'UP', service: 'qa-portfolio-mock', timestamp: new Date().toISOString() });
    }
    if (method === 'POST' && path === '/api/test/reset') {
      state = createInitialState();
      return sendJson(res, 200, { reset: true });
    }

    // Auth
    if (method === 'POST' && path === '/api/auth/login') {
      const body = await readJsonBody(req);
      if (body.email === 'demo.buyer@example.com' && body.password === 'DemoPass@123') {
        return sendJson(res, 200, { token: DEMO_TOKEN, tokenType: 'Bearer', expiresIn: 3600 });
      }
      return sendJson(res, 401, { error: 'INVALID_CREDENTIALS', message: 'Invalid email or password' });
    }

    // Protected API routes
    if (path.startsWith('/api/orders') || path.startsWith('/api/crm') || path.startsWith('/api/banking')) {
      if (!isAuthorized(req)) {
        return sendJson(res, 401, { error: 'UNAUTHORIZED', message: 'Valid Bearer token required' });
      }
    }

    // Orders CRUD
    if (method === 'GET' && path === '/api/orders') {
      return sendJson(res, 200, { count: state.orders.length, orders: state.orders });
    }

    if (method === 'POST' && path === '/api/orders') {
      const body = await readJsonBody(req);
      if (!body.customerEmail || !Array.isArray(body.items) || body.items.length === 0) {
        return sendJson(res, 400, { error: 'VALIDATION_ERROR', message: 'customerEmail and non-empty items are required' });
      }
      const subtotal = body.items.reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.qty || 1), 0);
      if (subtotal <= 0) {
        return sendJson(res, 400, { error: 'VALIDATION_ERROR', message: 'Order subtotal must be positive' });
      }
      const discount = Number(body.discount || 0);
      const tax = Math.round(Math.max(0, subtotal - discount) * 0.18);
      const totalAmount = Math.max(0, subtotal - discount) + tax;
      const orderId = 'ORD-' + crypto.randomInt(2000, 9999);
      const ticketId = 'CRM-' + crypto.randomInt(2000, 9999);

      const newOrder = {
        id: orderId,
        customerEmail: body.customerEmail,
        items: body.items,
        subtotal,
        discount,
        tax,
        totalAmount,
        paymentMethod: body.paymentMethod || 'CARD',
        status: 'CREATED',
        crmTicketId: ticketId,
        createdAt: new Date().toISOString()
      };
      state.orders.push(newOrder);
      state.crmFulfilment[orderId] = {
        ticketId,
        orderId,
        fulfilmentStage: 'QUEUED',
        carrier: 'Pending-Assignment',
        updatedAt: new Date().toISOString()
      };
      return sendJson(res, 201, newOrder);
    }

    const orderMatch = path.match(/^\/api\/orders\/([^/]+)$/);
    if (orderMatch) {
      const id = orderMatch[1];
      const idx = state.orders.findIndex((o) => o.id === id);
      if (idx === -1) {
        return sendJson(res, 404, { error: 'NOT_FOUND', message: `Order ${id} not found` });
      }
      if (method === 'GET') {
        return sendJson(res, 200, state.orders[idx]);
      }
      if (method === 'PUT') {
        const body = await readJsonBody(req);
        if (!body.status || !body.paymentMethod) {
          return sendJson(res, 400, { error: 'VALIDATION_ERROR', message: 'PUT requires status and paymentMethod' });
        }
        state.orders[idx] = { ...state.orders[idx], ...body, id };
        return sendJson(res, 200, state.orders[idx]);
      }
      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const allowed = ['CREATED', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
        if (body.status && !allowed.includes(body.status)) {
          return sendJson(res, 400, { error: 'INVALID_STATUS', message: 'Unsupported order status' });
        }
        state.orders[idx] = { ...state.orders[idx], ...body, id };
        if (body.status === 'CONFIRMED' && state.crmFulfilment[id]) {
          state.crmFulfilment[id].fulfilmentStage = 'PROCESSING';
          state.crmFulfilment[id].updatedAt = new Date().toISOString();
        }
        return sendJson(res, 200, state.orders[idx]);
      }
      if (method === 'DELETE') {
        const [removed] = state.orders.splice(idx, 1);
        delete state.crmFulfilment[id];
        return sendJson(res, 200, { deleted: true, id: removed.id });
      }
    }

    const crmMatch = path.match(/^\/api\/crm\/fulfilment\/([^/]+)$/);
    if (method === 'GET' && crmMatch) {
      const record = state.crmFulfilment[crmMatch[1]];
      if (!record) return sendJson(res, 404, { error: 'NOT_FOUND', message: 'CRM fulfilment ticket not found' });
      return sendJson(res, 200, record);
    }

    // Banking Endpoints (Domain-Expansion Project)
    if (method === 'GET' && path === '/api/banking/accounts') {
      return sendJson(res, 200, { accounts: Object.values(state.accounts) });
    }
    if (method === 'POST' && path === '/api/banking/transfers') {
      const idemKey = req.headers['idempotency-key'];
      if (!idemKey) {
        return sendJson(res, 400, { error: 'MISSING_IDEMPOTENCY_KEY', message: 'Idempotency-Key header is required' });
      }
      if (state.processedIdempotencyKeys.has(idemKey)) {
        return sendJson(res, 200, state.processedIdempotencyKeys.get(idemKey));
      }
      const body = await readJsonBody(req);
      const from = state.accounts[body.fromAccount];
      const to = state.accounts[body.toAccount];
      const amount = Number(body.amount);
      if (!from || !to || from.accountId === to.accountId) {
        return sendJson(res, 400, { error: 'INVALID_ACCOUNT', message: 'Valid distinct source and destination accounts required' });
      }
      if (!Number.isFinite(amount) || amount <= 0) {
        return sendJson(res, 400, { error: 'INVALID_AMOUNT', message: 'Transfer amount must be greater than 0' });
      }
      if (from.balance < amount) {
        return sendJson(res, 422, { error: 'INSUFFICIENT_FUNDS', message: 'Insufficient balance' });
      }
      from.balance -= amount;
      to.balance += amount;
      const receipt = {
        transactionId: 'TXN-' + crypto.randomInt(10000, 99999),
        fromAccount: from.accountId,
        toAccount: to.accountId,
        amount,
        status: 'SETTLED',
        timestamp: new Date().toISOString()
      };
      state.processedIdempotencyKeys.set(idemKey, receipt);
      return sendJson(res, 201, receipt);
    }

    return sendJson(res, 404, { error: 'ROUTE_NOT_FOUND', path });
  } catch (err) {
    return sendJson(res, 400, { error: 'BAD_REQUEST', message: err.message });
  }
});

if (require.main === module) {
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`QA Portfolio Mock App listening on http://127.0.0.1:${PORT}`);
  });
}

module.exports = { server, createInitialState };
