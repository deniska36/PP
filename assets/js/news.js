(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  const titleEl = document.getElementById('news-title');
  const imgEl = document.getElementById('news-img');
  const dateEl = document.getElementById('news-date');
  const descEl = document.getElementById('news-desc');
  const textEl = document.getElementById('news-text');

  if (!id || !news[id]) {
    titleEl.textContent = 'Новость не найдена';
    descEl.textContent = 'Возможно, вы перешли по неверной ссылке.';
    imgEl.style.display = 'none';
    dateEl.textContent = '';
    textEl.textContent = '';
    return;
  }

  const n = news[id];

  titleEl.textContent = n.title;
  imgEl.src = n.img;
  imgEl.alt = n.title;
  dateEl.textContent = n.date;
  descEl.textContent = n.desc;
  textEl.textContent = n.text;
})();