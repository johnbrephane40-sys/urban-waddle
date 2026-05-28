<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Megawatt Ingenieria Ltd — Login</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --gold:#D4A017;
  --gold-dark:#b8880f;
  --gold-light:#fef3c7;
  --dark:#111111;
  --dark-2:#1a1a1a;
  --dark-3:#242424;
  --text:#f5f5f5;
  --text-muted:#888;
  --border:rgba(255,255,255,0.08);
}
html,body{height:100%;background:var(--dark)}
body{font-family:'DM Sans',sans-serif;display:flex;align-items:stretch;min-height:100vh}

.left-panel{
  flex:1;background:var(--dark-2);
  display:flex;flex-direction:column;justify-content:space-between;
  padding:48px;position:relative;overflow:hidden;
  border-right:0.5px solid var(--border)
}
.left-panel::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(ellipse 80% 60% at 20% 80%, rgba(212,160,23,0.12) 0%, transparent 60%);
  pointer-events:none
}
.brand{display:flex;align-items:center;gap:14px}
.brand-icon{
  width:48px;height:48px;background:var(--gold);border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  font-size:24px;color:var(--dark)
}
.brand-name{font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:var(--text);line-height:1.2}
.brand-sub{font-size:12px;color:var(--text-muted);font-weight:400}
.hero{flex:1;display:flex;flex-direction:column;justify-content:center;padding:40px 0}
.hero h1{font-family:'Syne',sans-serif;font-size:42px;font-weight:800;color:var(--text);line-height:1.1;margin-bottom:16px}
.hero h1 span{color:var(--gold)}
.hero p{font-size:15px;color:var(--text-muted);line-height:1.7;max-width:360px}
.features{display:flex;flex-direction:column;gap:12px;margin-top:32px}
.feature{display:flex;align-items:center;gap:12px;font-size:13px;color:var(--text-muted)}
.feature-dot{width:6px;height:6px;border-radius:50%;background:var(--gold);min-width:6px}
.deco-grid{
  position:absolute;right:-60px;top:50%;transform:translateY(-50%);
  display:grid;grid-template-columns:repeat(6,1fr);gap:6px;opacity:0.04
}
.deco-cell{width:40px;height:40px;border:1px solid var(--gold);border-radius:4px}

.right-panel{
  width:440px;min-width:440px;background:var(--dark);
  display:flex;flex-direction:column;justify-content:center;
  padding:48px 40px
}
.login-card{width:100%}
.tab-row{display:flex;gap:0;margin-bottom:32px;border:0.5px solid var(--border);border-radius:8px;overflow:hidden}
.tab{flex:1;padding:10px;text-align:center;font-size:13px;cursor:pointer;color:var(--text-muted);transition:all 0.2s;background:transparent;border:none;font-family:'DM Sans',sans-serif}
.tab.active{background:var(--gold);color:var(--dark);font-weight:500}
.login-title{font-family:'Syne',sans-serif;font-size:26px;font-weight:700;color:var(--text);margin-bottom:6px}
.login-sub{font-size:13px;color:var(--text-muted);margin-bottom:28px}
.form-group{margin-bottom:16px}
label{display:block;font-size:12px;color:var(--text-muted);margin-bottom:6px;letter-spacing:0.03em}
.input-wrap{position:relative}
.input-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-muted);font-size:16px}
input[type=email],input[type=password],input[type=text]{
  width:100%;padding:11px 12px 11px 38px;
  background:var(--dark-3);border:0.5px solid var(--border);
  border-radius:8px;color:var(--text);font-size:14px;
  font-family:'DM Sans',sans-serif;transition:border-color 0.2s
}
input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,160,23,0.1)}
.btn-login{
  width:100%;padding:13px;background:var(--gold);
  border:none;border-radius:8px;color:var(--dark);
  font-family:'Syne',sans-serif;font-size:14px;font-weight:600;
  cursor:pointer;transition:background 0.2s;margin-top:8px;
  display:flex;align-items:center;justify-content:center;gap:8px
}
.btn-login:hover{background:var(--gold-dark)}
.btn-login:disabled{opacity:0.6;cursor:not-allowed}
.divider{text-align:center;font-size:12px;color:var(--text-muted);margin:20px 0;position:relative}
.divider::before,.divider::after{content:'';position:absolute;top:50%;width:40%;height:0.5px;background:var(--border)}
.divider::before{left:0}.divider::after{right:0}
.role-hint{background:var(--dark-3);border:0.5px solid var(--border);border-radius:8px;padding:12px;margin-top:16px}
.role-hint p{font-size:11px;color:var(--text-muted);margin-bottom:6px}
.role-chips{display:flex;gap:6px}
.role-chip{font-size:11px;padding:3px 10px;border-radius:20px;cursor:pointer;border:0.5px solid var(--border);color:var(--text-muted);background:transparent;transition:all 0.15s;font-family:'DM Sans',sans-serif}
.role-chip:hover,.role-chip.active{background:var(--gold);color:var(--dark);border-color:var(--gold)}
.error-msg{color:#f87171;font-size:12px;margin-top:8px;display:none}
.error-msg.show{display:block}
.success-msg{color:#4ade80;font-size:12px;margin-top:8px;display:none}
.success-msg.show{display:block}
.spinner{width:16px;height:16px;border:2px solid rgba(0,0,0,0.3);border-top-color:var(--dark);border-radius:50%;animation:spin 0.6s linear infinite;display:none}
.spinner.show{display:block}
@keyframes spin{to{transform:rotate(360deg)}}
.forgot{text-align:right;font-size:12px;color:var(--text-muted);margin-top:6px;cursor:pointer;text-decoration:underline}
</style>
</head>
<body>

<div class="left-panel">
  <div class="brand">
    <div class="brand-icon"><i class="ti ti-bolt"></i></div>
    <div>
      <div class="brand-name">Megawatt</div>
      <div class="brand-sub">Ingenieria Ltd</div>
    </div>
  </div>

  <div class="hero">
    <h1>Power your<br>business with<br><span>solar energy.</span></h1>
    <p>Kenya's trusted engineering partner for solar systems, power lines, substations and fibre networks.</p>
    <div class="features">
      <div class="feature"><div class="feature-dot"></div>Manage customers, quotes & orders in one place</div>
      <div class="feature"><div class="feature-dot"></div>Real-time inventory and stock alerts</div>
      <div class="feature"><div class="feature-dot"></div>Role-based access for staff and customers</div>
      <div class="feature"><div class="feature-dot"></div>Automated quotation and invoice generation</div>
    </div>
  </div>

  <div style="font-size:11px;color:var(--text-muted)">© 2024 Megawatt Ingenieria Ltd · 8 Kabarnet Lane, Ngong Road, Nairobi</div>

  <!-- decorative grid -->
  <div class="deco-grid" aria-hidden="true">
    <script>for(let i=0;i<60;i++)document.write('<div class="deco-cell"></div>')</script>
  </div>
</div>

<div class="right-panel">
  <div class="login-card">
    <div class="tab-row">
      <button class="tab active" onclick="switchTab('login',this)">Sign In</button>
      <button class="tab" onclick="switchTab('register',this)">Create Account</button>
    </div>

    <!-- SIGN IN FORM -->
    <div id="form-login">
      <div class="login-title">Welcome back</div>
      <div class="login-sub">Sign in to your Megawatt portal</div>
      <div class="form-group">
        <label>Email Address</label>
        <div class="input-wrap">
          <i class="ti ti-mail input-icon"></i>
          <input type="email" id="login-email" placeholder="you@example.com" autocomplete="email">
        </div>
      </div>
      <div class="form-group">
        <label>Password</label>
        <div class="input-wrap">
          <i class="ti ti-lock input-icon"></i>
          <input type="password" id="login-password" placeholder="••••••••" autocomplete="current-password">
        </div>
        <div class="forgot" onclick="handleForgot()">Forgot password?</div>
      </div>
      <div class="error-msg" id="login-error"></div>
      <button class="btn-login" onclick="handleLogin()" id="login-btn">
        <span>Sign In</span>
        <div class="spinner" id="login-spinner"></div>
      </button>
    </div>

    <!-- REGISTER FORM -->
    <div id="form-register" style="display:none">
      <div class="login-title">Create account</div>
      <div class="login-sub">Get access to your Megawatt portal</div>
      <div class="form-group">
        <label>Full Name</label>
        <div class="input-wrap">
          <i class="ti ti-user input-icon"></i>
          <input type="text" id="reg-name" placeholder="Your full name">
        </div>
      </div>
      <div class="form-group">
        <label>Email Address</label>
        <div class="input-wrap">
          <i class="ti ti-mail input-icon"></i>
          <input type="email" id="reg-email" placeholder="you@example.com">
        </div>
      </div>
      <div class="form-group">
        <label>Password</label>
        <div class="input-wrap">
          <i class="ti ti-lock input-icon"></i>
          <input type="password" id="reg-password" placeholder="Min 8 characters">
        </div>
      </div>
      <div class="error-msg" id="reg-error"></div>
      <div class="success-msg" id="reg-success"></div>
      <button class="btn-login" onclick="handleRegister()" id="reg-btn">
        <span>Create Account</span>
        <div class="spinner" id="reg-spinner"></div>
      </button>
    </div>

    <!-- Demo role hints -->
    <div class="divider">or sign in as</div>
    <div class="role-hint">
      <p>Quick access (demo only — remove in production):</p>
      <div class="role-chips">
        <button class="role-chip active" onclick="fillDemo('admin',this)">Admin</button>
        <button class="role-chip" onclick="fillDemo('staff',this)">Staff</button>
        <button class="role-chip" onclick="fillDemo('customer',this)">Customer</button>
      </div>
    </div>
  </div>
</div>

<script type="module">
import { signIn, signUp, supabase } from './js/supabase.js';

// Demo credentials — replace with real ones in production
const DEMO = {
  admin:    { email: 'admin@megawattlimited.com',    password: 'Admin@1234' },
  staff:    { email: 'staff@megawattlimited.com',    password: 'Staff@1234' },
  customer: { email: 'customer@megawattlimited.com', password: 'Customer@1234' }
};

window.switchTab = (tab, el) => {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('form-login').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('form-register').style.display = tab === 'register' ? 'block' : 'none';
};

window.fillDemo = (role, el) => {
  document.querySelectorAll('.role-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('login-email').value = DEMO[role].email;
  document.getElementById('login-password').value = DEMO[role].password;
};

window.handleLogin = async () => {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');
  const spinner = document.getElementById('login-spinner');
  const btn = document.getElementById('login-btn');
  errEl.classList.remove('show');
  spinner.classList.add('show');
  btn.disabled = true;
  try {
    await signIn(email, password);
    window.location.href = 'index.html';
  } catch(e) {
    errEl.textContent = e.message || 'Sign in failed. Check your credentials.';
    errEl.classList.add('show');
  } finally {
    spinner.classList.remove('show');
    btn.disabled = false;
  }
};

window.handleRegister = async () => {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const errEl = document.getElementById('reg-error');
  const sucEl = document.getElementById('reg-success');
  const spinner = document.getElementById('reg-spinner');
  const btn = document.getElementById('reg-btn');
  errEl.classList.remove('show'); sucEl.classList.remove('show');
  if (!name || !email || !password) { errEl.textContent = 'Please fill all fields.'; errEl.classList.add('show'); return; }
  if (password.length < 8) { errEl.textContent = 'Password must be at least 8 characters.'; errEl.classList.add('show'); return; }
  spinner.classList.add('show'); btn.disabled = true;
  try {
    await signUp(email, password, name, 'customer');
    sucEl.textContent = 'Account created! Check your email to confirm, then sign in.';
    sucEl.classList.add('show');
  } catch(e) {
    errEl.textContent = e.message || 'Registration failed.';
    errEl.classList.add('show');
  } finally {
    spinner.classList.remove('show'); btn.disabled = false;
  }
};

window.handleForgot = async () => {
  const email = document.getElementById('login-email').value.trim();
  if (!email) { alert('Enter your email address first.'); return; }
  const { error } = await supabase.auth.resetPasswordForEmail(email);
  if (!error) alert('Password reset email sent! Check your inbox.');
};

// Auto redirect if already logged in
import { getSession } from './js/supabase.js';
getSession().then(s => { if (s) window.location.href = 'index.html'; });
</script>
</body>
</html>
