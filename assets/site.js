(function () {
  var key = 'dr-lang';
  var query = new URLSearchParams(window.location.search).get('lang');
  var lang = query === 'bg' || query === 'en' ? query : null;
  try { lang = lang || window.localStorage.getItem(key); } catch (e) { }
  if (lang !== 'bg' && lang !== 'en') {
	lang = (navigator.language || 'en').toLowerCase().indexOf('bg') === 0 ? 'bg' : 'en';
  }

  function apply(value) {
	document.documentElement.setAttribute('data-lang', value);
	document.documentElement.lang = value;
	try { window.localStorage.setItem(key, value); } catch (e) { }
	var buttons = document.querySelectorAll('[data-set-lang]');
	for (var i = 0; i < buttons.length; i++) {
	  buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-set-lang') === value ? 'true' : 'false');
	}
  }

  document.addEventListener('click', function (event) {
	var button = event.target.closest && event.target.closest('[data-set-lang]');
	if (button) { apply(button.getAttribute('data-set-lang')); }
  });

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () { apply(lang); });
})();

/* Home page: reveal on scroll and the hero's Local / All of Europe switch. */
(function () {
  document.documentElement.classList.add('js');

  var offers = {
	europe: {
	  bg: { a: 'Магазин А · България', b: 'Магазин Б · Германия', c: '12 оферти, подредени' },
	  en: { a: 'Shop A · Bulgaria', b: 'Shop B · Germany', c: '12 offers, sorted' },
	  prices: { a: '€1 549', b: '€1 499', c: { bg: 'от €1 449', en: 'from €1 449' }, best: '€1 449' }
	},
	local: {
	  bg: { a: 'Магазин А · България', b: 'Магазин Г · България', c: '7 оферти, подредени' },
	  en: { a: 'Shop A · Bulgaria', b: 'Shop D · Bulgaria', c: '7 offers, sorted' },
	  prices: { a: '€1 549', b: '€1 519', c: { bg: 'от €1 499', en: 'from €1 499' }, best: '€1 499' }
	}
  };

  function fill(stage, scope) {
	var lang = document.documentElement.getAttribute('data-lang') === 'bg' ? 'bg' : 'en';
	var o = offers[scope];
	var set = function (key, text) { var el = stage.querySelector('[data-v="' + key + '"]'); if (el) { el.textContent = text; } };
	set('a-name', o[lang].a); set('b-name', o[lang].b); set('c-name', o[lang].c);
	set('a-price', o.prices.a); set('b-price', o.prices.b); set('c-price', o.prices.c[lang]); set('best-price', o.prices.best);
	var buttons = stage.querySelectorAll('[data-scope]');
	for (var i = 0; i < buttons.length; i++) {
	  buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-scope') === scope ? 'true' : 'false');
	}
	stage.setAttribute('data-scope', scope);
  }

  function swap(stage, scope) {
	stage.classList.add('swap');
	setTimeout(function () { fill(stage, scope); stage.classList.remove('swap'); }, 320);
  }

  document.addEventListener('DOMContentLoaded', function () {
	var stage = document.getElementById('stage');
	if (stage) {
	  fill(stage, 'europe');
	  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	  var timer = reduced ? null : setInterval(function () {
		swap(stage, stage.getAttribute('data-scope') === 'europe' ? 'local' : 'europe');
	  }, 5200);
	  stage.addEventListener('click', function (event) {
		var button = event.target.closest && event.target.closest('[data-scope]');
		if (!button) { return; }
		if (timer) { clearInterval(timer); timer = null; }
		swap(stage, button.getAttribute('data-scope'));
	  });
	  document.addEventListener('click', function (event) {
		if (event.target.closest && event.target.closest('[data-set-lang]')) { fill(stage, stage.getAttribute('data-scope') || 'europe'); }
	  });
	}

	var items = document.querySelectorAll('.reveal');
	if (!('IntersectionObserver' in window)) {
	  for (var i = 0; i < items.length; i++) { items[i].classList.add('in'); }
	  return;
	}
	var io = new IntersectionObserver(function (entries) {
	  entries.forEach(function (entry) {
		if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
	  });
	}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
	for (var j = 0; j < items.length; j++) { items[j].classList.add('in-wait'); io.observe(items[j]); }
  });
})();
