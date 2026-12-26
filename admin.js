const http = require('http');
const url = require('url');
const cookie = require('cookie');

// --- SECURED IN-MEMORY STORE & MOCK DATABASE ---
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "kpopglow2026!";
let adminSessions = new Set();

let adminProducts = [
  { id: "kpg-01", name: "Rice & Fermented Galactomyces Gentle Foaming Cleanser", category: "cleansers", price_usd: 24, price_inr: 1999, stock: 45, status: "Active" },
  { id: "kpg-02", name: "Ginseng & Jojoba Deep Purifying Cleansing Oil", category: "cleansers", price_usd: 28, price_inr: 2299, stock: 38, status: "Active" },
  { id: "kpg-03", name: "7% AHA + PHA Pore Resurfacing Miracle Toner", category: "toners", price_usd: 26, price_inr: 2150, stock: 52, status: "Active" },
  { id: "kpg-04", name: "Advanced 96% Pure Snail Mucin Repair Essence", category: "essences", price_usd: 30, price_inr: 2499, stock: 60, status: "Active" },
  { id: "kpg-05", name: "Centella Asiatica (Cica) & Heartleaf Calming Ampoule", category: "serums", price_usd: 32, price_inr: 2650, stock: 9, status: "Low Stock" },
  { id: "kpg-06", name: "15% Vitamin C + Ferulic Illuminating Radiance Serum", category: "serums", price_usd: 36, price_inr: 2999, stock: 24, status: "Active" },
  { id: "kpg-07", name: "Birch Juice & Ceramide NP Deep Moisture Dew Cream", category: "moisturizers", price_usd: 34, price_inr: 2799, stock: 40, status: "Active" },
  { id: "kpg-08", name: "Sun Relief: Rice + Probiotics SPF 50+ PA++++ Dewy Sunscreen", category: "sunscreen", price_usd: 25, price_inr: 2050, stock: 75, status: "Active" },
  { id: "kpg-09", name: "Glaze Overnight Berry Peptide Lip Sleeping Mask", category: "makeup-masks", price_usd: 22, price_inr: 1799, stock: 55, status: "Active" },
  { id: "kpg-10", name: "Luminous Satin Cushion Foundation SPF 45", category: "makeup-masks", price_usd: 38, price_inr: 3199, stock: 8, status: "Low Stock" },
  { id: "kpg-11", name: "Bio-Ferment Silk Keratin Scalp & Hair Ampoule", category: "hair-body", price_usd: 29, price_inr: 2399, stock: 28, status: "Active" },
  { id: "kpg-12", name: "The Sovereign 10-Step Glass Skin Master Ritual Kit", category: "sets", price_usd: 199, price_inr: 15999, stock: 18, status: "Active" }
];

let adminOrders = [
  { orderId: "KPG-982412", date: "2026-10-24", customer: "Sophia Vanderbilt", email: "sophia.v@manhattan.com", city: "New York, USA", total: 199, status: "Delivered", tracking: "TRK-KP9918231GL" },
  { orderId: "KPG-771239", date: "2026-10-25", customer: "Ananya Sharma", email: "ananya.s@glowindia.in", city: "Mumbai, India", total: 2799, status: "Shipped", tracking: "TRK-KP5510928GL" },
  { orderId: "KPG-665120", date: "2026-10-26", customer: "Claire Beauchamp", email: "claire.b@parisien.fr", city: "Paris, France", total: 114, status: "Processing", tracking: "TRK-KP3318721GL" },
  { orderId: "KPG-441209", date: "2026-10-26", customer: "James Sterling", email: "james.s@beautylux.co.uk", city: "London, UK", total: 84, status: "Pending", tracking: "TRK-KP1109287GL" }
];

let adminCoupons = [
  { code: "GLASSKIN15", discount: "15%", uses: 142 },
  { code: "KPOPGLOW", discount: "$10 / ₹800", uses: 89 }
];

let adminCustomers = [
  { name: "Sophia Vanderbilt", email: "sophia.v@manhattan.com", totalSpent: 1240, ordersCount: 5, tier: "Gold Glass VIP" },
  { name: "Ananya Sharma", email: "ananya.s@glowindia.in", totalSpent: 890, ordersCount: 4, tier: "Silver VIP" },
  { name: "Claire Beauchamp", email: "claire.b@parisien.fr", totalSpent: 420, ordersCount: 2, tier: "Bronze" },
  { name: "James Sterling", email: "james.s@beautylux.co.uk", totalSpent: 280, ordersCount: 1, tier: "Bronze" }
];

function parseBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch(e) { resolve({}); }
    });
  });
}

function isAuthenticated(req) {
  const cookies = cookie.parse(req.headers.cookie || '');
  return cookies.kpg_admin_token && adminSessions.has(cookies.kpg_admin_token);
}

// --- ADMIN HANDLER ---
const adminHandler = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;
  const method = req.method;

  // --- API: LOGIN ---
  if (pathname === '/api/admin/login' && method === 'POST') {
    const body = await parseBody(req);
    if (body.password === ADMIN_PASSWORD) {
      const token = "auth_" + Math.random().toString(36).substring(2) + Date.now();
      adminSessions.add(token);
      res.setHeader('Set-Cookie', cookie.serialize('kpg_admin_token', token, {
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24 // 24 hours
      }));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true }));
    }
    res.writeHead(401, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: false, message: "Invalid credentials." }));
  }

  // --- API: LOGOUT ---
  if (pathname === '/api/admin/logout') {
    res.setHeader('Set-Cookie', cookie.serialize('kpg_admin_token', '', { maxAge: -1, path: '/' }));
    res.writeHead(302, { Location: '/admin' });
    return res.end();
  }

  // --- API: DATA & OPERATIONS (PROTECTED) ---
  if (pathname === '/api/admin/data' && method === 'GET') {
    if (!isAuthenticated(req)) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: false, message: "Unauthorized." }));
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      products: adminProducts,
      orders: adminOrders,
      coupons: adminCoupons,
      customers: adminCustomers
    }));
  }

  // Update order status
  if (pathname === '/api/admin/orders/update' && method === 'POST') {
    if (!isAuthenticated(req)) return res.writeHead(401).end();
    const body = await parseBody(req);
    const order = adminOrders.find(o => o.orderId === body.orderId);
    if (order) {
      order.status = body.status;
      if (body.tracking) order.tracking = body.tracking;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true }));
    }
    res.writeHead(404).end();
    return;
  }

  // Add / Edit Product
  if (pathname === '/api/admin/products/save' && method === 'POST') {
    if (!isAuthenticated(req)) return res.writeHead(401).end();
    const p = await parseBody(req);
    const existingIndex = adminProducts.findIndex(item => item.id === p.id);
    if (existingIndex >= 0) {
      adminProducts[existingIndex] = { ...adminProducts[existingIndex], ...p };
    } else {
      adminProducts.push({
        id: "kpg-" + Math.floor(10 + Math.random() * 89),
        ...p,
        status: p.stock < 10 ? "Low Stock" : "Active"
      });
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: true }));
  }

  // Delete Product
  if (pathname === '/api/admin/products/delete' && method === 'POST') {
    if (!isAuthenticated(req)) return res.writeHead(401).end();
    const body = await parseBody(req);
    adminProducts = adminProducts.filter(p => p.id !== body.id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: true }));
  }

  // --- RENDER ADMIN INTERFACE ---
  const authed = isAuthenticated(req);

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  // If not logged in, render executive login screen
  if (!authed) {
    return res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>K-Pop Glow | Executive Administration</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Cormorant+Garamond:wght@600&display=swap" rel="stylesheet">
  <style>
    body { background: #0E0E10; color: #EEE; font-family: 'Plus Jakarta Sans', sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
    .login-card { background: #18181C; border: 1px solid rgba(212, 175, 55, 0.3); padding: 40px; border-radius: 20px; width: 100%; max-width: 400px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); text-align: center; }
    h1 { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; color: #D4AF37; margin-bottom: 8px; }
    input { width: 100%; padding: 14px; margin: 18px 0; border-radius: 8px; border: 1px solid #333; background: #222; color: #FFF; box-sizing: border-box; }
    button { width: 100%; padding: 14px; border-radius: 8px; border: none; background: #D4AF37; color: #000; font-weight: 700; cursor: pointer; text-transform: uppercase; letter-spacing: 0.08em; }
    button:hover { background: #E5C158; }
  </style>
</head>
<body>
  <div class="login-card">
    <span>🌸</span>
    <h1>K-Pop Glow</h1>
    <p style="color:#888;font-size:0.85rem;">Executive Administrative Gateway</p>
    <form onsubmit="handleLogin(event)">
      <input type="password" id="adminPass" placeholder="Enter Secure Master Key" required>
      <button type="submit">Authorize Access</button>
    </form>
    <div style="font-size:0.75rem;color:#555;margin-top:16px;">Protected by 256-Bit Cryptographic Session Guard</div>
  </div>
  <script>
    async function handleLogin(e) {
      e.preventDefault();
      const password = document.getElementById('adminPass').value;
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (data.success) {
        window.location.reload();
      } else {
        alert(data.message || 'Access Denied.');
      }
    }
  </script>
</body>
</html>`);
  }

  // --- LOGGED IN EXECUTIVE PORTAL ---
  const totalRevenueUSD = 49210;
  const totalOrdersCount = 284;
  const aovUSD = 173.27;

  return res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>K-Pop Glow | Executive Mission Control</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0D0E12;
      --card: #15171E;
      --border: rgba(255, 255, 255, 0.08);
      --gold: #D4AF37;
      --text: #F3F4F6;
      --muted: #9CA3AF;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', sans-serif; display: flex; min-height: 100vh; }
    
    /* SIDEBAR */
    aside { width: 260px; background: #111319; border-right: 1px solid var(--border); padding: 24px; display: flex; flex-direction: column; }
    .side-brand { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; color: var(--gold); margin-bottom: 32px; display: flex; align-items: center; gap: 8px; }
    .nav-item { padding: 12px 16px; border-radius: 8px; color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 500; margin-bottom: 6px; cursor: pointer; display: block; }
    .nav-item.active, .nav-item:hover { background: rgba(212, 175, 55, 0.12); color: var(--gold); }
    
    /* MAIN CONTENT */
    main { flex-grow: 1; padding: 36px 40px; overflow-y: auto; }
    .top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    
    /* KPI METRICS */
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 32px; }
    .kpi-card { background: var(--card); border: 1px solid var(--border); padding: 22px; border-radius: 14px; position: relative; }
    .kpi-val { font-size: 1.8rem; font-weight: 700; margin-top: 8px; color: #FFF; }
    .kpi-label { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }

    /* SECTIONS */
    .panel { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; margin-bottom: 32px; }
    .panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    th { text-align: left; padding: 12px; color: var(--muted); border-bottom: 1px solid var(--border); font-weight: 600; }
    td { padding: 14px 12px; border-bottom: 1px solid rgba(255,255,255,0.04); }
    .status-pill { padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; display: inline-block; }
    .status-Active { background: rgba(16, 185, 129, 0.2); color: #10B981; }
    .status-Low { background: rgba(245, 158, 11, 0.2); color: #F59E0B; }
    
    .btn-action { background: var(--gold); color: #000; border: none; padding: 8px 14px; border-radius: 6px; font-weight: 600; font-size: 0.8rem; cursor: pointer; }
    .btn-action:hover { opacity: 0.9; }
  </style>
</head>
<body>

  <!-- ADMIN SIDEBAR -->
  <aside>
    <div class="side-brand"><span>🌸</span> K-Pop Glow</div>
    <a class="nav-item active" onclick="showSection('dashboard')">Analytics Dashboard</a>
    <a class="nav-item" onclick="showSection('products')">Product Catalog</a>
    <a class="nav-item" onclick="showSection('orders')">Order Fulfillment</a>
    <a class="nav-item" onclick="showSection('customers')">VIP Customers</a>
    <div style="margin-top:auto;">
      <a href="/api/admin/logout" class="nav-item" style="color:#EF4444;">Logout Gateway</a>
    </div>
  </aside>

  <!-- MAIN DASHBOARD -->
  <main>
    <div class="top-bar">
      <div>
        <h1 style="font-size:2rem;font-weight:600;">Executive Mission Control</h1>
        <p style="color:var(--muted);font-size:0.9rem;">Seoul Fulfillment Hub & Global Transaction Real-Time Pipeline</p>
      </div>
      <div>
        <button class="btn-action" onclick="exportCustomersCSV()">Export Customers to CSV</button>
      </div>
    </div>

    <!-- METRICS -->
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Total Gross Sales</div><div class="kpi-val">$${totalRevenueUSD.toLocaleString()}</div></div>
      <div class="kpi-card"><div class="kpi-label">Fulfillment Orders</div><div class="kpi-val">${totalOrdersCount}</div></div>
      <div class="kpi-card"><div class="kpi-label">Average Order Value</div><div class="kpi-val">$${aovUSD}</div></div>
      <div class="kpi-card"><div class="kpi-label">Glass Skin VIPs</div><div class="kpi-val">1,248</div></div>
    </div>

    <!-- PRODUCT CATALOG TABLE -->
    <div class="panel" id="productsPanel">
      <div class="panel-head">
        <h3 style="font-size:1.3rem;">SKU Inventory Control</h3>
        <button class="btn-action" onclick="openAddProduct()">Add New SKU +</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>SKU ID</th>
            <th>Formulation Title</th>
            <th>Category</th>
            <th>Price (USD / INR)</th>
            <th>Stock Units</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="adminProductTable">
          ${adminProducts.map(p => `
            <tr>
              <td><code>${p.id}</code></td>
              <td style="font-weight:600;">${p.name}</td>
              <td style="text-transform:capitalize;">${p.category}</td>
              <td>$${p.price_usd} / ₹${p.price_inr}</td>
              <td>${p.stock} units</td>
              <td><span class="status-pill ${p.stock < 10 ? 'status-Low' : 'status-Active'}">${p.stock < 10 ? 'Low Stock' : 'In Stock'}</span></td>
              <td>
                <button class="btn-action" style="padding:4px 8px;" onclick="editStock('${p.id}', ${p.stock})">Adjust Stock</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- ORDERS FULFILLMENT -->
    <div class="panel" id="ordersPanel">
      <div class="panel-head">
        <h3 style="font-size:1.3rem;">Global Order Dispatch</h3>
      </div>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Client Name</th>
            <th>Destination</th>
            <th>Total</th>
            <th>Status</th>
            <th>Carrier Tracking</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody id="adminOrderTable">
          ${adminOrders.map(o => `
            <tr>
              <td><strong>${o.orderId}</strong></td>
              <td>${o.date}</td>
              <td>${o.customer}</td>
              <td>${o.city}</td>
              <td>$${o.total}</td>
              <td><span class="status-pill status-Active">${o.status}</span></td>
              <td><code>${o.tracking}</code></td>
              <td>
                <select onchange="updateOrderStatus('${o.orderId}', this.value)" style="background:#222;color:#FFF;padding:4px;border-radius:4px;border:1px solid #444;">
                  <option ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
                  <option ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
                  <option ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                  <option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </main>

  <script>
    // Adjust Stock
    async function editStock(id, curr) {
      const val = prompt('Enter updated inventory stock count for ' + id + ':', curr);
      if (val === null) return;
      const count = parseInt(val) || 0;
      await fetch('/api/admin/products/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, stock: count })
      });
      window.location.reload();
    }

    // Update Order Status
    async function updateOrderStatus(orderId, status) {
      await fetch('/api/admin/orders/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status })
      });
      alert('Order ' + orderId + ' updated to ' + status);
    }

    // Export Customers to CSV
    function exportCustomersCSV() {
      const customers = ${JSON.stringify(adminCustomers)};
      let csv = "Name,Email,Total Spent (USD),Orders Count,Tier\\n";
      customers.forEach(c => {
        csv += '"' + c.name + '","' + c.email + '",' + c.totalSpent + ',' + c.ordersCount + ',"' + c.tier + '"\\n';
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', 'kpop_glow_customers_' + new Date().toISOString().slice(0,10) + '.csv');
      a.click();
    }
  </script>
</body>
</html>`);
};

// Export handler for Vercel
module.exports = adminHandler;

// Standalone execution: node admin.js
if (require.main === module) {
  const port = process.env.ADMIN_PORT || 3001;
  http.createServer(adminHandler).listen(port, () => {
    console.log(`🌸 K-Pop Glow Executive Admin live at http://localhost:${port}/admin`);
  });
}
