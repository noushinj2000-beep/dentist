// ============================================
// دنتالمارت — اسکریپت تعامل‌های دمو
// بدون هیچ وابستگی خارجی — JavaScript خالص
// ============================================

document.addEventListener('DOMContentLoaded', function () {
initScrollProgress();
initHeaderScroll();
initReveal();
initSmoothScroll();
initActionButtons();
});

/* ---------- 1. نوار پیشرفت اسکرول ---------- */
function initScrollProgress() {
var bar = document.createElement('div');
bar.className = 'scroll-progress';
document.body.appendChild(bar);

var ticking = false;
window.addEventListener('scroll', function () {
if (!ticking) {
window.requestAnimationFrame(function () {
var scrollTop = window.scrollY;
var docHeight = document.documentElement.scrollHeight - window.innerHeight;
var percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
bar.style.width = percent + '%';
ticking = false;
});
ticking = true;
}
}, { passive: true });
}

/* ---------- 2. افکت هدر هنگام اسکرول ---------- */
function initHeaderScroll() {
var header = document.querySelector('.header');
if (!header) return;

var ticking = false;
window.addEventListener('scroll', function () {
if (!ticking) {
window.requestAnimationFrame(function () {
if (window.scrollY > 20) {
header.classList.add('is-scrolled');
} else {
header.classList.remove('is-scrolled');
}
ticking = false;
});
ticking = true;
}
}, { passive: true });
}

/* ---------- 3. انیمیشن ورود عناصر با IntersectionObserver ---------- */
function initReveal() {
// احترام به تنظیم کاهش حرکت کاربر
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) return;

// عناصری که باید انیمیت شوند
var selectors = [
'.hero-copy',
'.hero-panel',
'.trust-item',
'.section-head',
'.cat-card',
'.prod-card',
'.cta-inner > div',
'.card',
'.side-card'
];

var elements = document.querySelectorAll(selectors.join(','));

// اگر مرورگر IntersectionObserver ندارد، همه را نمایان کن
if (!('IntersectionObserver' in window)) {
elements.forEach(function (el) { el.classList.add('is-visible'); });
return;
}

elements.forEach(function (el) {
el.classList.add('reveal');
});

// تأخیر پله‌ای برای کارت‌های داخل گرید
document.querySelectorAll('.cat-card, .prod-card, .trust-item, .spec-item').forEach(function (el, index) {
var delay = (index % 4) + 1;
if (delay <= 6) el.setAttribute('data-delay', String(delay));
});

var observer = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
entry.target.classList.add('is-visible');
observer.unobserve(entry.target);
}
});
}, {
threshold: 0.12,
rootMargin: '0px 0px -40px 0px'
});

elements.forEach(function (el) { observer.observe(el); });
}

/* ---------- 4. اسکرول نرم برای لینک‌های داخلی ---------- */
function initSmoothScroll() {
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
link.addEventListener('click', function (e) {
var targetId = link.getAttribute('href');
if (targetId && targetId.length > 1) {
var target = document.querySelector(targetId);
if (target) {
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
}
});
});
}

/* ---------- 5. دکمه‌های اقدام ---------- */
function initActionButtons() {
var actionButtons = document.querySelectorAll('.side-actions .btn, .btn-accent');

actionButtons.forEach(function (btn) {
btn.addEventListener('click', function (e) {
var text = btn.textContent.trim();

if (text.indexOf('استعلام') !== -1 || text.indexOf('مشاوره') !== -1) {
e.preventDefault();
showToast('درخواست استعلام ثبت شد — در نسخه واقعی به فرم متصل می‌شود.');
} else if (text.indexOf('سبد خرید') !== -1) {
e.preventDefault();
showToast('به سبد خرید اضافه شد (دمو).');
}
});
});
}

/* ---------- Toast ---------- */
function showToast(message) {
var existing = document.querySelector('.demo-toast');
if (existing) existing.remove();

var toast = document.createElement('div');
toast.className = 'demo-toast';
toast.textContent = message;
document.body.appendChild(toast);

// نمایش با تأخیر کوتاه برای اجرای transition
window.requestAnimationFrame(function () {
toast.classList.add('is-show');
});

setTimeout(function () {
toast.classList.remove('is-show');
setTimeout(function () { toast.remove(); }, 350);
}, 2500);
}