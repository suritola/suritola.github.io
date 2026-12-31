/* 소식 글의 영상을 언어에 맞는 판으로 바꾼다. */
(function () {
  function swap() {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'ko';
    document.querySelectorAll('video[data-ko]').forEach(function (v) {
      var src = v.getAttribute('data-' + lang), poster = v.getAttribute('data-poster-' + lang);
      if (v.getAttribute('src') === src) return;
      v.pause(); v.setAttribute('src', src); if (poster) v.setAttribute('poster', poster); v.load();
    });
  }
  swap();
  document.addEventListener('mg:lang', swap);
})();
