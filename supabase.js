<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Megawatt Ingenieria Ltd — Dashboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --gold:#D4A017;--gold-dark:#b8880f;--gold-light:#fef3c7;
  --dark:#111;--dark-2:#1a1a1a;--dark-3:#242424;--dark-4:#2e2e2e;
  --text:#f0f0f0;--text-muted:#777;--text-dim:#555;
  --border:rgba(255,255,255,0.07);--border-2:rgba(255,255,255,0.12);
  --green:#22c55e;--red:#ef4444;--blue:#3b82f6;--purple:#a855f7;
}
html,body{height:100%;background:var(--dark);color:var(--text);font-family:'DM Sans',sans-serif}
.app{display:flex;height:100vh;overflow:hidden}

/* ── SIDEBAR ── */
.sidebar{width:220px;min-width:220px;background:var(--dark-2);display:flex;flex-direction:column;border-right:0.5px solid var(--border)}
.sb-logo{padding:20px 16px;border-bottom:0.5px solid var(--border);display:flex;align-items:center;gap:12px}
.sb-icon{width:36px;height:36px;background:var(--gold);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--dark)}
.sb-name{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;line-height:1.2}
.sb-sub{font-size:11px;color:var(--text-muted)}
.sb-nav{flex:1;padding:12px 8px;overflow-y:auto}
.sb-section{font-size:10px;color:var(--text-dim);text-transform:uppercase;letter-spacing:0.08em;padding:8px 8px 4px}
.sb-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:6px;cursor:pointer;color:var(--text-muted);font-size:13px;margin-bottom:1px;transition:all 0.15s;border:none;background:none;width:100%;text-align:left;font-family:'DM Sans',sans-serif}
.sb-item:hover{background:rgba(255,255,255,0.04);color:var(--text)}
.sb-item.active{background:rgba(212,160,23,0.12);color:var(--gold)}
.sb-item i{font-size:16px;width:18px}
.sb-badge{margin-left:auto;background:var(--gold);color:var(--dark);font-size:10px;font-weight:600;padding:1px 6px;border-radius:10px}
.sb-footer{padding:10px 8px 16px;border-top:0.5px solid var(--border)}
.user-info{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:6px;margin-bottom:4px}
.user-av{width:30px;height:30px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:var(--dark);min-width:30px}
.user-name{font-size:12px;font-weight:500}
.user-role{font-size:10px;color:var(--text-muted)}

/* ── MAIN ── */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden}
.topbar{background:var(--dark-2);border-bottom:0.5px solid var(--border);padding:0 24px;height:52px;display:flex;align-items:center;gap:12px}
.page-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:600;flex:1}
.search-wrap{position:relative}
.search-wrap i{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--text-muted);font-size:15px}
.search-wrap input{background:var(--dark-3);border:0.5px solid var(--border);border-radius:6px;padding:6px 12px 6px 32px;font-size:13px;color:var(--text);width:220px;font-family:'DM Sans',sans-serif}
.search-wrap input:focus{outline:none;border-color:var(--gold)}
.topbar-btn{padding:6px 14px;border-radius:6px;border:0.5px solid var(--border);background:transparent;cursor:pointer;font-size:12px;color:var(--text);font-family:'DM Sans',sans-serif;display:flex;align-items:center;gap:6px}
.topbar-btn:hover{background:var(--dark-3)}
.topbar-btn.primary{background:var(--gold);border-color:var(--gold);color:var(--dark);font-weight:500}
.topbar-btn.primary:hover{background:var(--gold-dark)}

/* ── CONTENT ── */
.content{flex:1;overflow-y:auto;padding:24px}
.panel{display:none}.panel.active{display:block}

/* ── CARDS ── */
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
.metric{background:var(--dark-2);border:0.5px solid var(--border);border-radius:12px;padding:16px;position:relative;overflow:hidden}
.metric::before{content:'';position:absolute;top:0;right:0;width:80px;height:80px;border-radius:50%;opacity:0.06;transform:translate(20px,-20px)}
.metric.gold::before{background:var(--gold)}.metric.green::before{background:var(--green)}.metric.blue::before{background:var(--blue)}.metric.red::before{background:var(--red)}
.metric-label{font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px}
.metric-val{font-family:'Syne',sans-serif;font-size:28px;font-weight:700}
.metric-sub{font-size:11px;margin-top:6px}
.metric-sub.up{color:var(--green)}.metric-sub.down{color:var(--red)}.metric-sub.neutral{color:var(--text-muted)}
.card{background:var(--dark-2);border:0.5px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:20px}
.card-head{padding:14px 16px;border-bottom:0.5px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.card-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:600}
.card-body{padding:16px}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px}
.chart-wrap{height:220px;position:relative}

/* ── TABLE ── */
.tbl-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;font-size:11px;color:var(--text-muted);padding:10px 14px;border-bottom:0.5px solid var(--border);background:var(--dark-3);font-weight:500;text-transform:uppercase;letter-spacing:0.04em}
td{padding:11px 14px;border-bottom:0.5px solid var(--border);color:var(--text)}
tr:last-child td{border:none}
tr:hover td{background:rgba(255,255,255,0.02)}
.tbl-empty{text-align:center;padding:40px;color:var(--text-muted);font-size:13px}

/* ── BADGES ── */
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:500}
.badge-green{background:rgba(34,197,94,0.12);color:#4ade80}
.badge-amber{background:rgba(245,158,11,0.12);color:#fbbf24}
.badge-red{background:rgba(239,68,68,0.12);color:#f87171}
.badge-blue{background:rgba(59,130,246,0.12);color:#60a5fa}
.badge-gray{background:var(--dark-3);color:var(--text-muted)}
.badge-gold{background:rgba(212,160,23,0.15);color:var(--gold)}

/* ── FORMS ── */
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
.form-group{display:flex;flex-direction:column;gap:5px}
.form-group.full{grid-column:1/-1}
.form-label{font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.04em}
.form-input{background:var(--dark-3);border:0.5px solid var(--border-2);border-radius:7px;padding:9px 12px;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif;transition:border-color 0.2s}
.form-input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,160,23,0.08)}
.form-input::placeholder{color:var(--text-dim)}
select.form-input option{background:var(--dark-3)}

/* ── PRODUCTS GRID ── */
.prod-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px}
.prod-card{background:var(--dark-2);border:0.5px solid var(--border);border-radius:10px;padding:14px;cursor:pointer;transition:border-color 0.2s}
.prod-card:hover{border-color:var(--border-2)}
.prod-emoji{font-size:28px;margin-bottom:10px}
.prod-name{font-size:13px;font-weight:500;margin-bottom:3px}
.prod-price{font-size:12px;color:var(--text-muted)}
.prod-stock-row{display:flex;align-items:center;justify-content:space-between;margin-top:8px}

/* ── QUOTE BUILDER ── */
.quote-items{margin-bottom:12px}
.quote-row{display:grid;grid-template-columns:1fr 60px 100px 90px 30px;gap:8px;align-items:center;margin-bottom:8px}
.quote-row.head{font-size:11px;color:var(--text-muted);margin-bottom:4px}
.quote-total-box{background:var(--dark-3);border-radius:8px;padding:14px 16px}
.qt-line{display:flex;justify-content:space-between;font-size:13px;color:var(--text-muted);padding:3px 0}
.qt-line.total{font-family:'Syne',sans-serif;font-size:15px;font-weight:600;color:var(--text);border-top:0.5px solid var(--border);margin-top:8px;padding-top:10px}

/* ── ACTIVITY ── */
.act-item{display:flex;gap:12px;padding:10px 0;border-bottom:0.5px solid var(--border)}
.act-item:last-child{border:none}
.act-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);margin-top:6px;min-width:8px}
.act-text{font-size:13px;line-height:1.5}
.act-time{font-size:11px;color:var(--text-muted);margin-top:2px}

/* ── LOADING ── */
.loading{text-align:center;padding:40px;color:var(--text-muted)}
.loading-spinner{width:24px;height:24px;border:2px solid var(--dark-4);border-top-color:var(--gold);border-radius:50%;animation:spin 0.7s linear infinite;margin:0 auto 12px}
@keyframes spin{to{transform:rotate(360deg)}}

/* ── MODAL ── */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:100;display:none;align-items:center;justify-content:center}
.modal-overlay.open{display:flex}
.modal{background:var(--dark-2);border:0.5px solid var(--border-2);border-radius:14px;width:560px;max-height:90vh;overflow-y:auto}
.modal-head{padding:18px 20px;border-bottom:0.5px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.modal-title{font-family:'Syne',sans-serif;font-size:15px;font-weight:600}
.modal-close{background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:20px;line-height:1}
.modal-body{padding:20px}
.modal-foot{padding:14px 20px;border-top:0.5px solid var(--border);display:flex;gap:10px;justify-content:flex-end}

.btn{padding:8px 18px;border-radius:7px;border:0.5px solid var(--border-2);background:transparent;color:var(--text);cursor:pointer;font-size:13px;font-family:'DM Sans',sans-serif;transition:all 0.15s;display:inline-flex;align-items:center;gap:6px}
.btn:hover{background:var(--dark-3)}
.btn-gold{background:var(--gold);border-color:var(--gold);color:var(--dark);font-weight:500}
.btn-gold:hover{background:var(--gold-dark)}
.btn-danger{border-color:rgba(239,68,68,0.3);color:#f87171}
.btn-danger:hover{background:rgba(239,68,68,0.1)}

.notification{position:fixed;bottom:24px;right:24px;background:var(--dark-3);border:0.5px solid var(--border-2);border-radius:10px;padding:12px 16px;font-size:13px;z-index:200;transform:translateY(80px);opacity:0;transition:all 0.3s;max-width:320px}
.notification.show{transform:translateY(0);opacity:1}
.notification.success{border-color:rgba(34,197,94,0.3);color:#4ade80}
.notification.error{border-color:rgba(239,68,68,0.3);color:#f87171}
</style>
</head>
<body>
<div class="app">

  <!-- SIDEBAR -->
  <nav class="sidebar" aria-label="Main navigation">
    <div class="sb-logo">
      <div class="sb-icon" aria-hidden="true"><i class="ti ti-bolt"></i></div>
      <div><div class="sb-name">Megawatt</div><div class="sb-sub">Ingenieria Ltd</div></div>
    </div>
    <div class="sb-nav">
      <div class="sb-section">Main</div>
      <button class="sb-item active" onclick="nav('dashboard',this)" aria-current="page"><i class="ti ti-layout-dashboard" aria-hidden="true"></i>Dashboard</button>
      <button class="sb-item" onclick="nav('customers',this)"><i class="ti ti-users" aria-hidden="true"></i>Customers<span class="sb-badge" id="badge-customers">—</span></button>
      <button class="sb-item" onclick="nav('products',this)"><i class="ti ti-packages" aria-hidden="true"></i>Products</button>
      <button class="sb-item" onclick="nav('quotes',this)"><i class="ti ti-file-invoice" aria-hidden="true"></i>Quotations<span class="sb-badge" id="badge-quotes">—</span></button>
      <button class="sb-item" onclick="nav('orders',this)"><i class="ti ti-shopping-cart" aria-hidden="true"></i>Orders</button>
      <div class="sb-section">Finance</div>
      <button class="sb-item" onclick="nav('payments',this)"><i class="ti ti-currency-dollar" aria-hidden="true"></i>Payments</button>
      <button class="sb-item" onclick="nav('reports',this)"><i class="ti ti-chart-bar" aria-hidden="true"></i>Reports</button>
      <div class="sb-section" id="admin-section">Admin</div>
      <button class="sb-item admin-only" onclick="nav('staff',this)"><i class="ti ti-id-badge" aria-hidden="true"></i>Staff</button>
    </div>
    <div class="sb-footer">
      <div class="user-info" id="user-info-box">
        <div class="user-av" id="user-av">?</div>
        <div><div class="user-name" id="user-display-name">Loading…</div><div class="user-role" id="user-display-role"></div></div>
      </div>
      <button class="sb-item" onclick="handleSignOut()"><i class="ti ti-logout" aria-hidden="true"></i>Sign Out</button>
    </div>
  </nav>

  <!-- MAIN CONTENT -->
  <div class="main">
    <header class="topbar">
      <div class="page-title" id="page-title">Dashboard</div>
      <div class="search-wrap"><i class="ti ti-search" aria-hidden="true"></i><input type="text" placeholder="Search…" id="global-search" aria-label="Search"></div>
      <button class="topbar-btn primary" id="topbar-action-btn" onclick="topbarAction()"><i class="ti ti-plus" aria-hidden="true"></i><span id="topbar-action-label">New</span></button>
    </header>

    <main class="content">

      <!-- DASHBOARD -->
      <section class="panel active" id="panel-dashboard" aria-label="Dashboard overview">
        <div class="metrics">
          <div class="metric gold"><div class="metric-label">Total Revenue (KES)</div><div class="metric-val" id="stat-revenue">—</div><div class="metric-sub neutral" id="stat-revenue-sub">from delivered orders</div></div>
          <div class="metric green"><div class="metric-label">Active Orders</div><div class="metric-val" id="stat-orders">—</div><div class="metric-sub neutral">pending + processing + shipped</div></div>
          <div class="metric blue"><div class="metric-label">Customers</div><div class="metric-val" id="stat-customers">—</div><div class="metric-sub neutral">total registered</div></div>
          <div class="metric red"><div class="metric-label">Low Stock Items</div><div class="metric-val" id="stat-lowstock">—</div><div class="metric-sub neutral">need restocking</div></div>
        </div>
        <div class="two-col">
          <div class="card"><div class="card-head"><span class="card-title">Monthly Revenue (KES)</span></div><div class="card-body"><div class="chart-wrap"><canvas id="revenueChart" aria-label="Monthly revenue bar chart"></canvas></div></div></div>
          <div class="card"><div class="card-head"><span class="card-title">Sales by Category</span></div><div class="card-body"><div class="chart-wrap"><canvas id="catChart" aria-label="Sales by category pie chart"></canvas></div></div></div>
        </div>
        <div class="two-col">
          <div class="card"><div class="card-head"><span class="card-title">Recent Activity</span></div><div class="card-body"><div id="activity-list"><div class="loading"><div class="loading-spinner"></div>Loading…</div></div></div></div>
          <div class="card"><div class="card-head"><span class="card-title">Pending Quotations</span></div><div class="card-body"><div id="pending-quotes-list"><div class="loading"><div class="loading-spinner"></div>Loading…</div></div></div></div>
        </div>
      </section>

      <!-- CUSTOMERS -->
      <section class="panel" id="panel-customers" aria-label="Customer management">
        <div class="card"><div class="tbl-wrap"><table aria-label="Customers table">
          <thead><tr><th>Customer</th><th>Type</th><th>Location</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="customers-tbody"><tr><td colspan="6" class="tbl-empty"><div class="loading-spinner" style="margin:auto"></div></td></tr></tbody>
        </table></div></div>
      </section>

      <!-- PRODUCTS -->
      <section class="panel" id="panel-products" aria-label="Product catalog">
        <div class="prod-grid" id="prod-grid"><div class="loading" style="grid-column:1/-1"><div class="loading-spinner"></div>Loading products…</div></div>
        <div class="card"><div class="card-head"><span class="card-title">Stock Levels</span></div><div class="card-body"><div class="chart-wrap" style="height:200px"><canvas id="stockChart" aria-label="Product stock level chart"></canvas></div></div></div>
      </section>

      <!-- QUOTATIONS -->
      <section class="panel" id="panel-quotes" aria-label="Quotations">
        <div class="two-col">
          <div class="card">
            <div class="card-head"><span class="card-title">New Quotation</span></div>
            <div class="card-body">
              <div class="form-grid">
                <div class="form-group"><label class="form-label">Customer Name</label><input class="form-input" id="q-customer" placeholder="Customer name"></div>
                <div class="form-group"><label class="form-label">Project Type</label><select class="form-input" id="q-type"><option>Residential Solar</option><option>Commercial Solar</option><option>Industrial Solar</option><option>Mini-grid</option><option>Street Lighting</option><option>Substation Works</option><option>Fiber Rollout</option></select></div>
                <div class="form-group"><label class="form-label">Location</label><input class="form-input" id="q-location" placeholder="e.g. Nairobi"></div>
                <div class="form-group"><label class="form-label">Valid Until</label><input class="form-input" type="date" id="q-valid"></div>
              </div>
              <div class="form-label" style="margin-bottom:8px">Line Items</div>
              <div class="quote-row head"><span>Description</span><span>Qty</span><span>Unit Price</span><span>Total</span><span></span></div>
              <div id="quote-items-wrap"></div>
              <button class="btn" onclick="addQuoteItem()" style="width:100%;justify-content:center;margin-bottom:14px"><i class="ti ti-plus"></i> Add Item</button>
              <div class="quote-total-box">
                <div class="qt-line"><span>Subtotal</span><span id="q-subtotal">KES 0</span></div>
                <div class="qt-line"><span>VAT (16%)</span><span id="q-vat">KES 0</span></div>
                <div class="qt-line total"><span>Total</span><span id="q-total">KES 0</span></div>
              </div>
              <div style="display:flex;gap:10px;margin-top:14px">
                <button class="btn btn-gold" style="flex:1" onclick="saveQuote('sent')"><i class="ti ti-send"></i> Save & Send</button>
                <button class="btn" style="flex:1" onclick="saveQuote('draft')"><i class="ti ti-device-floppy"></i> Save Draft</button>
              </div>
            </div>
          </div>
          <div class="card"><div class="card-head"><span class="card-title">Recent Quotations</span></div><div class="tbl-wrap"><table aria-label="Quotations list">
            <thead><tr><th>Quote #</th><th>Customer</th><th>Total</th><th>Status</th><th></th></tr></thead>
            <tbody id="quotes-tbody"><tr><td colspan="5" class="tbl-empty"><div class="loading-spinner" style="margin:auto"></div></td></tr></tbody>
          </table></div></div>
        </div>
      </section>

      <!-- ORDERS -->
      <section class="panel" id="panel-orders" aria-label="Orders">
        <div class="card"><div class="tbl-wrap"><table aria-label="Orders table">
          <thead><tr><th>Order #</th><th>Customer</th><th>Total</th><th>Paid</th><th>Balance</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
          <tbody id="orders-tbody"><tr><td colspan="8" class="tbl-empty"><div class="loading-spinner" style="margin:auto"></div></td></tr></tbody>
        </table></div></div>
      </section>

      <!-- PAYMENTS -->
      <section class="panel" id="panel-payments" aria-label="Payments">
        <div class="card"><div class="tbl-wrap"><table aria-label="Payments table">
          <thead><tr><th>Date</th><th>Order #</th><th>Customer</th><th>Amount (KES)</th><th>Method</th><th>Reference</th></tr></thead>
          <tbody id="payments-tbody"><tr><td colspan="6" class="tbl-empty"><div class="loading-spinner" style="margin:auto"></div></td></tr></tbody>
        </table></div></div>
      </section>

      <!-- REPORTS -->
      <section class="panel" id="panel-reports" aria-label="Reports">
        <div class="metrics" style="grid-template-columns:repeat(3,1fr)">
          <div class="metric gold"><div class="metric-label">Avg Order Value</div><div class="metric-val" id="rpt-avg">—</div></div>
          <div class="metric green"><div class="metric-label">Quote Conversion</div><div class="metric-val" id="rpt-conv">—</div><div class="metric-sub neutral">accepted / total quotes</div></div>
          <div class="metric blue"><div class="metric-label">Total Orders</div><div class="metric-val" id="rpt-orders">—</div></div>
        </div>
        <div class="two-col">
          <div class="card"><div class="card-head"><span class="card-title">Revenue by Month</span></div><div class="card-body"><div class="chart-wrap"><canvas id="rptRevChart" aria-label="Revenue by month line chart"></canvas></div></div></div>
          <div class="card"><div class="card-head"><span class="card-title">Orders by Status</span></div><div class="card-body"><div class="chart-wrap"><canvas id="rptStatusChart" aria-label="Orders by status doughnut chart"></canvas></div></div></div>
        </div>
      </section>

      <!-- STAFF (admin only) -->
      <section class="panel admin-only" id="panel-staff" aria-label="Staff management">
        <div class="card"><div class="tbl-wrap"><table aria-label="Staff table">
          <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Location</th><th>Email</th></tr></thead>
          <tbody id="staff-tbody"><tr><td colspan="5" class="tbl-empty"><div class="loading-spinner" style="margin:auto"></div></td></tr></tbody>
        </table></div></div>
      </section>

    </main>
  </div>
</div>

<!-- ADD CUSTOMER MODAL -->
<div class="modal-overlay" id="modal-customer">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-customer-title">
    <div class="modal-head"><span class="modal-title" id="modal-customer-title">Add Customer</span><button class="modal-close" onclick="closeModal('modal-customer')" aria-label="Close">&times;</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">Full Name *</label><input class="form-input" id="c-name" placeholder="Customer name"></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="c-email" type="email" placeholder="email@example.com"></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-input" id="c-phone" placeholder="+254 7xx xxx xxx"></div>
        <div class="form-group"><label class="form-label">Type</label><select class="form-input" id="c-type"><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="industrial">Industrial</option><option value="government">Government</option><option value="institution">Institution</option></select></div>
        <div class="form-group"><label class="form-label">Company</label><input class="form-input" id="c-company" placeholder="Company name (optional)"></div>
        <div class="form-group"><label class="form-label">County / Location</label><input class="form-input" id="c-location" placeholder="e.g. Nairobi"></div>
        <div class="form-group full"><label class="form-label">Notes</label><textarea class="form-input" id="c-notes" rows="2" placeholder="Any notes…"></textarea></div>
      </div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal('modal-customer')">Cancel</button><button class="btn btn-gold" onclick="submitCustomer()"><i class="ti ti-check"></i> Save Customer</button></div>
  </div>
</div>

<!-- ADD PRODUCT MODAL -->
<div class="modal-overlay" id="modal-product">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
    <div class="modal-head"><span class="modal-title" id="modal-product-title">Add Product</span><button class="modal-close" onclick="closeModal('modal-product')" aria-label="Close">&times;</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group full"><label class="form-label">Product Name *</label><input class="form-input" id="p-name" placeholder="e.g. 300W Monocrystalline Panel"></div>
        <div class="form-group"><label class="form-label">Category *</label><select class="form-input" id="p-cat"><option value="solar_panel">Solar Panel</option><option value="battery">Battery</option><option value="inverter">Inverter</option><option value="controller">Charge Controller</option><option value="mounting">Mounting Structure</option><option value="cable">Cable</option><option value="lighting">Lighting</option><option value="accessory">Accessory</option><option value="service">Service</option></select></div>
        <div class="form-group"><label class="form-label">Brand</label><input class="form-input" id="p-brand" placeholder="e.g. Jinko, Huawei"></div>
        <div class="form-group"><label class="form-label">Unit Price (KES) *</label><input class="form-input" id="p-price" type="number" placeholder="0.00"></div>
        <div class="form-group"><label class="form-label">Stock Quantity</label><input class="form-input" id="p-stock" type="number" placeholder="0"></div>
        <div class="form-group"><label class="form-label">Low Stock Alert At</label><input class="form-input" id="p-lowstock" type="number" placeholder="5"></div>
        <div class="form-group full"><label class="form-label">Description</label><textarea class="form-input" id="p-desc" rows="2" placeholder="Product description…"></textarea></div>
      </div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal('modal-product')">Cancel</button><button class="btn btn-gold" onclick="submitProduct()"><i class="ti ti-check"></i> Save Product</button></div>
  </div>
</div>

<!-- RECORD PAYMENT MODAL -->
<div class="modal-overlay" id="modal-payment">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-payment-title">
    <div class="modal-head"><span class="modal-title" id="modal-payment-title">Record Payment</span><button class="modal-close" onclick="closeModal('modal-payment')" aria-label="Close">&times;</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">Amount (KES) *</label><input class="form-input" id="pay-amount" type="number" placeholder="0.00"></div>
        <div class="form-group"><label class="form-label">Method *</label><select class="form-input" id="pay-method"><option value="mpesa">M-Pesa</option><option value="bank_transfer">Bank Transfer</option><option value="cash">Cash</option><option value="cheque">Cheque</option><option value="card">Card</option></select></div>
        <div class="form-group full"><label class="form-label">Reference / Transaction ID</label><input class="form-input" id="pay-ref" placeholder="e.g. QHR2XXYYZZ"></div>
        <div class="form-group full"><label class="form-label">Notes</label><textarea class="form-input" id="pay-notes" rows="2"></textarea></div>
      </div>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal('modal-payment')">Cancel</button><button class="btn btn-gold" onclick="submitPayment()"><i class="ti ti-check"></i> Record Payment</button></div>
  </div>
</div>

<div class="notification" id="notification" role="alert" aria-live="polite"></div>

<script type="module">
import {
  supabase, signOut, getCurrentProfile,
  getProducts, upsertProduct, updateStock,
  getCustomers, upsertCustomer,
  getQuotations, createQuotation, updateQuotationStatus,
  getOrders, createOrderFromQuote, updateOrderStatus,
  recordPayment, getRevenueByMonth, getDashboardStats,
  getRecentActivity, logActivity
} from './js/supabase.js';

// ── State ──
let profile = null;
let currentPanel = 'dashboard';
let currentOrderId = null;
let quoteItems = [];
let chartInstances = {};

// ── Helpers ──
const fmt = n => 'KES ' + Number(n||0).toLocaleString('en-KE',{minimumFractionDigits:0});
const fmtDate = d => d ? new Date(d).toLocaleDateString('en-KE',{day:'2-digit',month:'short',year:'numeric'}) : '—';
const statusBadge = s => {
  const m = {delivered:'green',accepted:'green',paid:'green',processing:'amber',sent:'amber',partial:'amber',pending:'amber',shipped:'blue',draft:'gray',unpaid:'gray',cancelled:'red',rejected:'red',expired:'red'};
  return `<span class="badge badge-${m[s]||'gray'}">${s}</span>`;
};
const catEmoji = c => ({solar_panel:'☀️',battery:'🔋',inverter:'⚡',controller:'🔌',mounting:'🏗️',cable:'🔗',lighting:'💡',accessory:'🛠️',service:'⚙️'}[c]||'📦');

function notify(msg, type='success') {
  const el = document.getElementById('notification');
  el.textContent = msg; el.className = `notification show ${type}`;
  setTimeout(() => el.className = 'notification', 3500);
}

window.closeModal = id => document.getElementById(id).classList.remove('open');
function openModal(id) { document.getElementById(id).classList.add('open'); }

// ── Auth init ──
async function init() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) { window.location.href = 'login.html'; return; }

  try {
    profile = await getCurrentProfile();
    document.getElementById('user-av').textContent = (profile.full_name||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    document.getElementById('user-display-name').textContent = profile.full_name;
    document.getElementById('user-display-role').textContent = profile.role.charAt(0).toUpperCase() + profile.role.slice(1);

    // Hide admin-only items for non-admins
    if (profile.role !== 'admin') {
      document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
    }
    loadDashboard();
  } catch(e) {
    console.error(e);
    notify('Failed to load profile', 'error');
  }
}

// ── Navigation ──
window.nav = (panel, el) => {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sb-item').forEach(i => { i.classList.remove('active'); i.removeAttribute('aria-current'); });
  document.getElementById('panel-'+panel).classList.add('active');
  el.classList.add('active'); el.setAttribute('aria-current','page');
  currentPanel = panel;
  const titles = {dashboard:'Dashboard',customers:'Customers',products:'Products & Inventory',quotes:'Quotations',orders:'Orders',payments:'Payments',reports:'Reports',staff:'Staff'};
  const actions = {customers:'Add Customer',products:'Add Product',quotes:'New Quote',orders:'New Order',payments:'Record Payment',reports:'Export Report'};
  document.getElementById('page-title').textContent = titles[panel]||panel;
  document.getElementById('topbar-action-label').textContent = actions[panel]||'New';
  const loaders = {customers:loadCustomers,products:loadProducts,quotes:loadQuotes,orders:loadOrders,payments:loadPayments,reports:loadReports,staff:loadStaff};
  if (loaders[panel]) loaders[panel]();
};

window.topbarAction = () => {
  const actions = {customers:()=>openModal('modal-customer'),products:()=>openModal('modal-product'),payments:()=>openModal('modal-payment')};
  if (actions[currentPanel]) actions[currentPanel]();
};
window.handleSignOut = () => { signOut(); };

// ── DASHBOARD ──
async function loadDashboard() {
  try {
    const stats = await getDashboardStats();
    document.getElementById('stat-revenue').textContent = fmt(stats.totalRevenue);
    document.getElementById('stat-orders').textContent = stats.activeOrders;
    document.getElementById('stat-customers').textContent = stats.totalCustomers;
    document.getElementById('stat-lowstock').textContent = stats.lowStock;

    // Activity
    const acts = await getRecentActivity(8);
    const actEl = document.getElementById('activity-list');
    if (!acts.length) { actEl.innerHTML = '<p style="color:var(--text-muted);font-size:13px">No activity yet.</p>'; }
    else actEl.innerHTML = acts.map(a => `<div class="act-item"><div class="act-dot"></div><div><div class="act-text">${a.action.replace(/_/g,' ')} ${a.entity_type||''} ${a.details?.order_number||a.details?.quote_number||''}</div><div class="act-time">${fmtDate(a.created_at)}</div></div></div>`).join('');

    // Pending quotes
    const quotes = await getQuotations();
    const pending = quotes.filter(q => q.status === 'draft' || q.status === 'sent').slice(0,5);
    document.getElementById('badge-quotes').textContent = pending.length || '—';
    const pqEl = document.getElementById('pending-quotes-list');
    if (!pending.length) { pqEl.innerHTML = '<p style="color:var(--text-muted);font-size:13px">No pending quotations.</p>'; }
    else pqEl.innerHTML = `<table style="width:100%;font-size:12px"><thead><tr><th style="padding:6px 8px;color:var(--text-muted)">Quote</th><th style="padding:6px 8px;color:var(--text-muted)">Customer</th><th style="padding:6px 8px;color:var(--text-muted)">Total</th><th style="padding:6px 8px;color:var(--text-muted)">Status</th></tr></thead><tbody>${pending.map(q=>`<tr><td style="padding:6px 8px">${q.quote_number}</td><td style="padding:6px 8px">${q.customer_name}</td><td style="padding:6px 8px">${fmt(q.total)}</td><td style="padding:6px 8px">${statusBadge(q.status)}</td></tr>`).join('')}</tbody></table>`;

    // Revenue chart
    const rev = await getRevenueByMonth();
    if (chartInstances.revenue) chartInstances.revenue.destroy();
    const gold = '#D4A017';
    chartInstances.revenue = new Chart(document.getElementById('revenueChart'), {
      type:'bar', data:{ labels: rev.map(r => new Date(r.month).toLocaleDateString('en-KE',{month:'short',year:'2-digit'})), datasets:[{ data: rev.map(r=>Number(r.revenue)), backgroundColor: gold, borderRadius:4, label:'Revenue' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ticks:{color:'#666',font:{size:11}},grid:{color:'rgba(255,255,255,0.04)'}}, y:{ticks:{color:'#666',font:{size:11}},grid:{color:'rgba(255,255,255,0.04)'}} } }
    });

    // Category chart — count orders by product category
    const prods = await getProducts();
    const catCounts = {}; prods.forEach(p=>{ catCounts[p.category]=(catCounts[p.category]||0)+p.stock_quantity; });
    if (chartInstances.cat) chartInstances.cat.destroy();
    chartInstances.cat = new Chart(document.getElementById('catChart'), {
      type:'doughnut', data:{ labels:Object.keys(catCounts).map(c=>c.replace('_',' ')), datasets:[{ data:Object.values(catCounts), backgroundColor:['#D4A017','#3b82f6','#22c55e','#a855f7','#ef4444','#f59e0b','#06b6d4','#ec4899'], borderWidth:0 }] },
      options:{ responsive:true, maintainAspectRatio:false, cutout:'60%', plugins:{ legend:{ display:true, position:'bottom', labels:{ color:'#666', font:{size:11}, boxWidth:10, padding:8 } } } }
    });
  } catch(e) { console.error(e); notify('Dashboard load error','error'); }
}

// ── CUSTOMERS ──
async function loadCustomers() {
  try {
    const data = await getCustomers();
    document.getElementById('badge-customers').textContent = data.length || '—';
    const tb = document.getElementById('customers-tbody');
    if (!data.length) { tb.innerHTML = '<tr><td colspan="6" class="tbl-empty">No customers yet. Add your first customer!</td></tr>'; return; }
    tb.innerHTML = data.map(c=>`<tr>
      <td><strong>${c.name}</strong>${c.company?`<br><span style="font-size:11px;color:var(--text-muted)">${c.company}</span>`:''}</td>
      <td><span class="badge badge-gray">${c.type||'—'}</span></td>
      <td>${c.location||'—'}</td>
      <td>${c.phone||'—'}</td>
      <td>${statusBadge('accepted')}</td>
      <td><button class="btn" style="padding:4px 10px;font-size:11px" onclick="editCustomer('${c.id}')"><i class="ti ti-edit"></i></button></td>
    </tr>`).join('');
  } catch(e) { notify('Failed to load customers','error'); }
}

window.submitCustomer = async () => {
  const name = document.getElementById('c-name').value.trim();
  if (!name) { notify('Customer name is required','error'); return; }
  try {
    await upsertCustomer({ name, email:document.getElementById('c-email').value, phone:document.getElementById('c-phone').value, type:document.getElementById('c-type').value, company:document.getElementById('c-company').value, location:document.getElementById('c-location').value, notes:document.getElementById('c-notes').value });
    closeModal('modal-customer'); notify('Customer saved!');
    loadCustomers();
    ['c-name','c-email','c-phone','c-company','c-location','c-notes'].forEach(id => document.getElementById(id).value='');
  } catch(e) { notify(e.message||'Failed to save customer','error'); }
};

// ── PRODUCTS ──
async function loadProducts() {
  try {
    const prods = await getProducts(false);
    const grid = document.getElementById('prod-grid');
    if (!prods.length) { grid.innerHTML = '<div class="loading" style="grid-column:1/-1">No products yet.</div>'; return; }
    grid.innerHTML = prods.map(p=>`<div class="prod-card">
      <div class="prod-emoji">${catEmoji(p.category)}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-price">${fmt(p.unit_price)} / ${p.unit||'unit'}</div>
      <div class="prod-stock-row">
        ${p.stock_quantity <= p.low_stock_threshold ? `<span class="badge badge-red">⚠ ${p.stock_quantity} left</span>` : `<span class="badge badge-green">${p.stock_quantity} in stock</span>`}
        <button class="btn" style="padding:3px 8px;font-size:11px" onclick="editProduct('${p.id}')"><i class="ti ti-edit"></i></button>
      </div>
    </div>`).join('');

    if (chartInstances.stock) chartInstances.stock.destroy();
    chartInstances.stock = new Chart(document.getElementById('stockChart'), {
      type:'bar', data:{ labels:prods.slice(0,10).map(p=>p.name.substring(0,18)), datasets:[{ data:prods.slice(0,10).map(p=>p.stock_quantity), backgroundColor:prods.slice(0,10).map(p=>p.stock_quantity<=p.low_stock_threshold?'#ef4444':'#D4A017'), borderRadius:4, label:'Stock' }] },
      options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ticks:{color:'#666',font:{size:11}},grid:{color:'rgba(255,255,255,0.04)'}}, y:{ticks:{color:'#888',font:{size:11}},grid:{display:false}} } }
    });
  } catch(e) { notify('Failed to load products','error'); }
}

window.submitProduct = async () => {
  const name = document.getElementById('p-name').value.trim();
  const price = parseFloat(document.getElementById('p-price').value);
  if (!name || !price) { notify('Name and price are required','error'); return; }
  try {
    await upsertProduct({ name, category:document.getElementById('p-cat').value, brand:document.getElementById('p-brand').value, unit_price:price, stock_quantity:parseInt(document.getElementById('p-stock').value)||0, low_stock_threshold:parseInt(document.getElementById('p-lowstock').value)||5, description:document.getElementById('p-desc').value });
    closeModal('modal-product'); notify('Product saved!'); loadProducts();
  } catch(e) { notify(e.message||'Failed to save product','error'); }
};

// ── QUOTES ──
window.addQuoteItem = () => {
  const id = Date.now();
  quoteItems.push({id, description:'', qty:1, price:0});
  renderQuoteItems();
};

function renderQuoteItems() {
  const wrap = document.getElementById('quote-items-wrap');
  if (!quoteItems.length) { addQuoteItem(); return; }
  wrap.innerHTML = quoteItems.map((item,i)=>`<div class="quote-row">
    <input class="form-input" placeholder="Product/Service" value="${item.description}" oninput="updateQItem(${i},'description',this.value)" style="font-size:12px;padding:7px">
    <input class="form-input" type="number" value="${item.qty}" oninput="updateQItem(${i},'qty',this.value)" style="font-size:12px;padding:7px">
    <input class="form-input" type="number" value="${item.price}" oninput="updateQItem(${i},'price',this.value)" style="font-size:12px;padding:7px" placeholder="0">
    <input class="form-input" value="KES ${(item.qty*item.price).toLocaleString()}" readonly style="font-size:12px;padding:7px;color:var(--text-muted)">
    <button onclick="removeQItem(${i})" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px" aria-label="Remove item"><i class="ti ti-x"></i></button>
  </div>`).join('');
  calcQuote();
}

window.updateQItem = (i,field,val) => { quoteItems[i][field] = field==='description'?val:parseFloat(val)||0; calcQuote(); };
window.removeQItem = i => { quoteItems.splice(i,1); renderQuoteItems(); };

function calcQuote() {
  const sub = quoteItems.reduce((s,i)=>s+(i.qty*i.price),0);
  const vat = sub*0.16; const total = sub+vat;
  document.getElementById('q-subtotal').textContent = fmt(sub);
  document.getElementById('q-vat').textContent = fmt(vat);
  document.getElementById('q-total').textContent = fmt(total);
}

async function loadQuotes() {
  try {
    const quotes = await getQuotations();
    const tb = document.getElementById('quotes-tbody');
    if (!quotes.length) { tb.innerHTML='<tr><td colspan="5" class="tbl-empty">No quotations yet.</td></tr>'; return; }
    tb.innerHTML = quotes.map(q=>`<tr>
      <td><strong>${q.quote_number}</strong></td>
      <td>${q.customer_name}</td>
      <td>${fmt(q.total)}</td>
      <td>${statusBadge(q.status)}</td>
      <td><button class="btn" style="padding:4px 8px;font-size:11px" onclick="convertToOrder('${q.id}','${q.status}')">→ Order</button></td>
    </tr>`).join('');
    document.getElementById('badge-quotes').textContent = quotes.filter(q=>q.status==='draft'||q.status==='sent').length || '—';
    if (!quoteItems.length) addQuoteItem();
  } catch(e) { notify('Failed to load quotations','error'); }
}

window.saveQuote = async (status) => {
  const customer = document.getElementById('q-customer').value.trim();
  if (!customer) { notify('Customer name required','error'); return; }
  if (!quoteItems.length || quoteItems.every(i=>!i.description)) { notify('Add at least one line item','error'); return; }
  const sub = quoteItems.reduce((s,i)=>s+(i.qty*i.price),0);
  const vat = sub*0.16;
  try {
    await createQuotation({
      customer_name:customer, project_type:document.getElementById('q-type').value,
      location:document.getElementById('q-location').value, status,
      valid_until:document.getElementById('q-valid').value||null,
      subtotal:sub, vat_rate:16, vat_amount:vat, total:sub+vat,
      quote_number:''
    }, quoteItems.map(i=>({ description:i.description, quantity:i.qty, unit_price:i.price })));
    notify(`Quotation ${status==='sent'?'sent':'saved as draft'}!`);
    quoteItems=[]; renderQuoteItems(); loadQuotes();
    document.getElementById('q-customer').value='';
  } catch(e) { notify(e.message||'Failed to save quotation','error'); }
};

window.convertToOrder = async (qId, status) => {
  if (status==='accepted') { notify('Already converted to order','error'); return; }
  if (!confirm('Convert this quotation to an order?')) return;
  try {
    const order = await createOrderFromQuote(qId);
    notify(`Order ${order.order_number} created!`);
    loadQuotes(); loadOrders();
  } catch(e) { notify(e.message||'Failed to create order','error'); }
};

// ── ORDERS ──
async function loadOrders() {
  try {
    const orders = await getOrders();
    const tb = document.getElementById('orders-tbody');
    if (!orders.length) { tb.innerHTML='<tr><td colspan="8" class="tbl-empty">No orders yet. Convert a quotation to get started.</td></tr>'; return; }
    tb.innerHTML = orders.map(o=>`<tr>
      <td><strong>${o.order_number}</strong></td>
      <td>${o.customer_name}</td>
      <td>${fmt(o.total)}</td>
      <td>${fmt(o.amount_paid)}</td>
      <td style="color:${Number(o.balance)>0?'#f87171':'#4ade80'}">${fmt(o.balance)}</td>
      <td>${statusBadge(o.status)}</td>
      <td>${statusBadge(o.payment_status)}</td>
      <td style="display:flex;gap:6px">
        <select style="font-size:11px;padding:3px 6px;background:var(--dark-3);border:0.5px solid var(--border);color:var(--text);border-radius:5px" onchange="changeOrderStatus('${o.id}',this.value)">
          ${['pending','processing','shipped','delivered','cancelled'].map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${s}</option>`).join('')}
        </select>
        <button class="btn" style="padding:3px 8px;font-size:11px" onclick="openPaymentModal('${o.id}')"><i class="ti ti-cash"></i></button>
      </td>
    </tr>`).join('');
  } catch(e) { notify('Failed to load orders','error'); }
}

window.changeOrderStatus = async (id,status) => {
  try { await updateOrderStatus(id,status); notify(`Order updated to ${status}`); loadOrders(); }
  catch(e) { notify('Failed to update order','error'); }
};

window.openPaymentModal = (orderId) => { currentOrderId=orderId; openModal('modal-payment'); };

// ── PAYMENTS ──
async function loadPayments() {
  try {
    const { data, error } = await supabase.from('payments').select('*, orders(order_number, customer_name)').order('paid_at',{ascending:false});
    if (error) throw error;
    const tb = document.getElementById('payments-tbody');
    if (!data.length) { tb.innerHTML='<tr><td colspan="6" class="tbl-empty">No payments recorded yet.</td></tr>'; return; }
    tb.innerHTML = data.map(p=>`<tr>
      <td>${fmtDate(p.paid_at)}</td>
      <td>${p.orders?.order_number||'—'}</td>
      <td>${p.orders?.customer_name||'—'}</td>
      <td><strong>${Number(p.amount).toLocaleString()}</strong></td>
      <td><span class="badge badge-blue">${p.method}</span></td>
      <td style="color:var(--text-muted)">${p.reference||'—'}</td>
    </tr>`).join('');
  } catch(e) { notify('Failed to load payments','error'); }
}

window.submitPayment = async () => {
  const amount = parseFloat(document.getElementById('pay-amount').value);
  if (!amount || !currentOrderId) { notify('Amount and order required','error'); return; }
  try {
    // Get customer_id for this order
    const { data: ord } = await supabase.from('orders').select('customer_id').eq('id',currentOrderId).single();
    await recordPayment({ order_id:currentOrderId, customer_id:ord?.customer_id, amount, method:document.getElementById('pay-method').value, reference:document.getElementById('pay-ref').value, notes:document.getElementById('pay-notes').value });
    closeModal('modal-payment'); notify('Payment recorded!');
    loadOrders(); loadPayments();
    document.getElementById('pay-amount').value='';
    document.getElementById('pay-ref').value='';
    document.getElementById('pay-notes').value='';
  } catch(e) { notify(e.message||'Failed to record payment','error'); }
};

// ── REPORTS ──
async function loadReports() {
  try {
    const [orders, quotes] = await Promise.all([
      supabase.from('orders').select('id,status,total'),
      supabase.from('quotations').select('id,status')
    ]);
    const completed = orders.data?.filter(o=>o.status!=='cancelled');
    const avg = completed?.length ? completed.reduce((s,o)=>s+Number(o.total),0)/completed.length : 0;
    const accepted = quotes.data?.filter(q=>q.status==='accepted').length||0;
    const conv = quotes.data?.length ? Math.round(accepted/quotes.data.length*100) : 0;
    document.getElementById('rpt-avg').textContent = fmt(avg);
    document.getElementById('rpt-conv').textContent = conv+'%';
    document.getElementById('rpt-orders').textContent = orders.data?.length||0;

    const rev = await getRevenueByMonth();
    if (chartInstances.rptRev) chartInstances.rptRev.destroy();
    chartInstances.rptRev = new Chart(document.getElementById('rptRevChart'), {
      type:'line', data:{ labels:rev.map(r=>new Date(r.month).toLocaleDateString('en-KE',{month:'short',year:'2-digit'})), datasets:[{ data:rev.map(r=>Number(r.revenue)), borderColor:'#D4A017', backgroundColor:'rgba(212,160,23,0.08)', fill:true, tension:0.4, pointRadius:4, label:'Revenue' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ticks:{color:'#666',font:{size:11}},grid:{color:'rgba(255,255,255,0.04)'}}, y:{ticks:{color:'#666',font:{size:11}},grid:{color:'rgba(255,255,255,0.04)'}} } }
    });

    const statuses = ['pending','processing','shipped','delivered','cancelled'];
    const counts = statuses.map(s=>orders.data?.filter(o=>o.status===s).length||0);
    if (chartInstances.rptStatus) chartInstances.rptStatus.destroy();
    chartInstances.rptStatus = new Chart(document.getElementById('rptStatusChart'), {
      type:'doughnut', data:{ labels:statuses, datasets:[{ data:counts, backgroundColor:['#f59e0b','#D4A017','#3b82f6','#22c55e','#ef4444'], borderWidth:0 }] },
      options:{ responsive:true, maintainAspectRatio:false, cutout:'60%', plugins:{ legend:{ display:true, position:'bottom', labels:{ color:'#666', font:{size:11}, boxWidth:10, padding:8 } } } }
    });
  } catch(e) { notify('Failed to load reports','error'); }
}

// ── STAFF ──
async function loadStaff() {
  try {
    const { data, error } = await supabase.from('profiles').select('*').order('full_name');
    if (error) throw error;
    const tb = document.getElementById('staff-tbody');
    if (!data.length) { tb.innerHTML='<tr><td colspan="5" class="tbl-empty">No staff members found.</td></tr>'; return; }
    tb.innerHTML = data.map(s=>`<tr>
      <td><div style="display:flex;align-items:center;gap:10px"><div class="user-av" style="width:28px;height:28px;font-size:10px">${(s.full_name||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div><strong>${s.full_name}</strong></div></td>
      <td>${statusBadge(s.role)}</td>
      <td>${s.department||'—'}</td>
      <td>${s.location||'—'}</td>
      <td style="color:var(--text-muted)">${s.email}</td>
    </tr>`).join('');
  } catch(e) { notify('Failed to load staff','error'); }
}

// ── Init ──
init();
</script>
</body>
</html>
