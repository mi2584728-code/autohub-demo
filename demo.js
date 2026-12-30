/* نسخة تجريبية ثابتة: الصفحات متجمّدة، والفورمات مش بتحفظ. */
(function () {
  var ar = document.documentElement.lang === 'ar';
  function toast(msg) {
    var box = document.getElementById('demo-toast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'demo-toast';
      box.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:99999;background:#1b1b1b;color:#fff;padding:12px 18px;border-radius:10px;font:600 14px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:92vw;text-align:center';
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.style.opacity = '1';
    clearTimeout(window.__demoT);
    window.__demoT = setTimeout(function () { box.style.opacity = '0'; box.style.transition = 'opacity .4s'; }, 4200);
  }
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = ar ? 'دي نسخة تجريبية ثابتة — الحفظ والتعديل شغالين في النسخة الكاملة.' : 'Static demo - saving and editing work in the full version.';
    toast(text);
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (/logout|\/language/i.test(a.getAttribute('href') || '')) {
      e.preventDefault();
      toast(ar ? 'دي نسخة تجريبية — تسجيل الخروج مش متاح.' : 'Static demo - sign out is not available.');
    }
  }, true);
})();