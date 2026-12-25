/* 兩個匿名計數，只記次數，不記是誰：
   end-read-…  文章讀到最後（內文結尾進入畫面，而且頁面開著滿 10 秒）
   end-game-…  遊戲或測驗玩到結局（由各遊戲在結局處呼叫 gameEnd）
   同一次開頁，每一項最多記一次。 */
(function () {
  var sent = {};
  function send(path, title, tries) {
    var g = window.goatcounter;
    if (g && g.count) return g.count({path: path, title: title, event: true});
    if ((tries || 0) < 30) setTimeout(function () { send(path, title, (tries || 0) + 1); }, 1000);
  }
  function once(path, title) {
    if (sent[path]) return;
    sent[path] = 1;
    send(path, title);
  }
  var name = document.title.replace(/｜月下譯經人$/, '');

  window.gameEnd = function (id, part) {
    once('end-game-' + id, '玩到結局：' + name + (part ? '（' + part + '）' : ''));
  };

  var ju = document.querySelectorAll('article.ju');
  var body = document.getElementById('abody') || ju[ju.length - 1];
  if (!body) return;
  var opened = Date.now();
  function check() {
    if (Date.now() - opened < 10000 || document.hidden) return;
    if (body.getBoundingClientRect().bottom > innerHeight) return;
    removeEventListener('scroll', check);
    clearInterval(timer);
    once('end-read-' + location.pathname.replace(/^\/|\/(index\.html)?$/g, '').replace(/\//g, '-'), '讀到最後：' + name);
  }
  addEventListener('scroll', check, {passive: true});
  var timer = setInterval(check, 2000);
})();
