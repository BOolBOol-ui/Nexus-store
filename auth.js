// ===== أدوات مساعدة (Login + Sign up) =====
const $ = s => document.querySelector(s);
const getUsers = () => JSON.parse(localStorage.getItem('nx_users') || '[]');
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
// يعرض رسالة الخطأ تحت الحقل، ويرجع true لو مفيش خطأ
const setErr = (el, msg) => { el.closest('.field').querySelector('.err').textContent = msg; return !msg; };

// إظهار/إخفاء الباسورد
document.querySelectorAll('.eye').forEach(b => b.onclick = () => {
  const i = b.previousElementSibling;
  i.type = i.type === 'password' ? 'text' : 'password';
  b.firstElementChild.className = i.type === 'password' ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
});

// ===== تسجيل الدخول =====
const lf = $('#loginForm');
if (lf) lf.addEventListener('submit', e => {
  e.preventDefault();
  const em = $('#email'), pw = $('#password'), email = em.value.trim().toLowerCase();
  const a = setErr(em, !email ? 'Email is required' : !emailOk(email) ? 'Enter a valid email' : '');
  const b = setErr(pw, pw.value ? '' : 'Password is required');
  $('#formErr').textContent = '';
  if (!a || !b) return;
  const u = getUsers().find(x => x.email === email && x.password === pw.value);
  if (!u) { $('#formErr').textContent = 'Invalid email or password'; return; }
  localStorage.setItem('nx_session', JSON.stringify({ name: u.name, email: u.email }));
  location.href = 'games.html';
});

// ===== إنشاء حساب =====
const sf = $('#signupForm');
if (sf) sf.addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#name'), em = $('#email'), pw = $('#password'), cf = $('#confirm');
  const email = em.value.trim().toLowerCase(), users = getUsers();
  const r = [
    setErr(n, n.value.trim().length < 2 ? 'Enter your full name' : ''),
    setErr(em, !emailOk(email) ? 'Enter a valid email' : users.some(u => u.email === email) ? 'This email is already registered' : ''),
    setErr(pw, pw.value.length < 8 ? 'Use at least 8 characters' : ''),
    setErr(cf, !cf.value || cf.value !== pw.value ? 'Passwords do not match' : '')
  ];
  if (r.includes(false)) return;
  users.push({ name: n.value.trim(), email, password: pw.value });
  localStorage.setItem('nx_users', JSON.stringify(users));
  $('#formMsg').textContent = 'Account created! Taking you to log in...';
  setTimeout(() => location.href = 'login.html', 1500);
});
