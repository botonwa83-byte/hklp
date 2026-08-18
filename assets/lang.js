(function(){
  var TITLE_ZH = document.documentElement.getAttribute('data-title-zh') || document.title;
  var TITLE_EN = document.documentElement.getAttribute('data-title-en') || document.title;
  var titleEl = document.querySelector('title');

  function applyLang(l){
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-HK';
    if(titleEl) titleEl.textContent = l === 'en' ? TITLE_EN : TITLE_ZH;
    var btn = document.querySelector('.lang-toggle');
    if(btn) btn.textContent = l === 'en' ? '中' : 'EN';
    var nodes = document.querySelectorAll('[data-en]');
    for(var i=0;i<nodes.length;i++){
      var el = nodes[i];
      if(!el.getAttribute('data-zh')) el.setAttribute('data-zh', el.innerHTML);
      el.innerHTML = l === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
    }
    try{ localStorage.setItem('grlang', l); }catch(e){}
  }

  var saved = 'zh';
  try{ saved = localStorage.getItem('grlang') || 'zh'; }catch(e){}
  applyLang(saved);

  var btn = document.querySelector('.lang-toggle');
  if(btn){
    btn.addEventListener('click', function(){
      var cur = document.documentElement.lang === 'en' ? 'en' : 'zh';
      applyLang(cur === 'en' ? 'zh' : 'en');
    });
  }
})();
