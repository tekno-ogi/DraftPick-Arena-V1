(function () {
  var titleEls = document.querySelectorAll('.hero__title');
  if (!titleEls.length) return;

  titleEls.forEach(function (titleEl) {
    var text = titleEl.textContent;
    titleEl.textContent = '';

    for (var i = 0; i < text.length; i++) {
      var span = document.createElement('span');
      span.className = 'letter';
      span.textContent = text[i];
      span.style.animationDelay = i * 0.06 + 's';
      titleEl.appendChild(span);
    }
  });
})();
