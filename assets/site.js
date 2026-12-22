(function () {
  var key = 'dr-lang';
  var langs = ['bg', 'en', 'de', 'fr', 'nl', 'ro', 'ru', 'it', 'es', 'pl', 'el'];
  var known = function (value) { return langs.indexOf(value) >= 0; };
  var query = new URLSearchParams(window.location.search).get('lang');
  var lang = known(query) ? query : null;
  try { lang = lang || window.localStorage.getItem(key); } catch (e) { }
  if (!known(lang)) {
	var device = (navigator.language || 'en').toLowerCase().slice(0, 2);
	lang = known(device) ? device : 'en';
  }

  /* A block that has no text in the chosen language shows its English text instead. */
  function markFallbacks(value) {
	var english = document.querySelectorAll('[data-l="en"]');
	for (var i = 0; i < english.length; i++) {
	  var el = english[i];
	  var missing = value !== 'bg' && value !== 'en' && !(el.parentNode && el.parentNode.querySelector(':scope > [data-l="' + value + '"]'));
	  el.classList.toggle('l-fb', missing);
	  if (missing) { el.setAttribute('lang', 'en'); } else { el.removeAttribute('lang'); }
	}
  }

  function apply(value) {
	document.documentElement.setAttribute('data-lang', value);
	document.documentElement.lang = value;
	try { window.localStorage.setItem(key, value); } catch (e) { }
	markFallbacks(value);
	var buttons = document.querySelectorAll('[data-set-lang]');
	for (var i = 0; i < buttons.length; i++) {
	  buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-set-lang') === value ? 'true' : 'false');
	}
  }

  function closeMenus(except) {
	var menus = document.querySelectorAll('details.lang[open]');
	for (var i = 0; i < menus.length; i++) { if (menus[i] !== except) { menus[i].removeAttribute('open'); } }
  }

  document.addEventListener('click', function (event) {
	var target = event.target;
	var button = target.closest && target.closest('[data-set-lang]');
	if (button) { lang = button.getAttribute('data-set-lang'); apply(lang); closeMenus(null); return; }
	closeMenus(target.closest ? target.closest('details.lang') : null);
  });
  document.addEventListener('keydown', function (event) {
	if (event.key === 'Escape') { closeMenus(null); }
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
	  de: { a: 'Shop A · Bulgarien', b: 'Shop B · Deutschland', c: '12 Angebote, sortiert' },
	  fr: { a: 'Boutique A · Bulgarie', b: 'Boutique B · Allemagne', c: '12 offres, triées' },
	  nl: { a: 'Winkel A · Bulgarije', b: 'Winkel B · Duitsland', c: '12 aanbiedingen, gesorteerd' },
	  ro: { a: 'Magazin A · Bulgaria', b: 'Magazin B · Germania', c: '12 oferte, sortate' },
	  ru: { a: 'Магазин A · Болгария', b: 'Магазин B · Германия', c: '12 предложений по цене' },
	  it: { a: 'Negozio A · Bulgaria', b: 'Negozio B · Germania', c: '12 offerte, ordinate' },
	  es: { a: 'Tienda A · Bulgaria', b: 'Tienda B · Alemania', c: '12 ofertas, ordenadas' },
	  pl: { a: 'Sklep A · Bułgaria', b: 'Sklep B · Niemcy', c: '12 ofert, posortowane' },
	  el: { a: 'Κατάστημα A · Βουλγαρία', b: 'Κατάστημα B · Γερμανία', c: '12 προσφορές, ταξινομημένες' },
	  prices: { a: '€1 549', b: '€1 499', c: { bg: 'от €1 449', en: 'from €1 449', de: 'ab €1 449', fr: 'dès €1 449', nl: 'vanaf €1 449', ro: 'de la €1 449', ru: 'от €1 449', it: 'da €1 449', es: 'desde €1 449', pl: 'od €1 449', el: 'από €1 449' }, best: '€1 449' }
	},
	local: {
	  bg: { a: 'Магазин А · България', b: 'Магазин Г · България', c: '7 оферти, подредени' },
	  en: { a: 'Shop A · Bulgaria', b: 'Shop D · Bulgaria', c: '7 offers, sorted' },
	  de: { a: 'Shop A · Bulgarien', b: 'Shop D · Bulgarien', c: '7 Angebote, sortiert' },
	  fr: { a: 'Boutique A · Bulgarie', b: 'Boutique D · Bulgarie', c: '7 offres, triées' },
	  nl: { a: 'Winkel A · Bulgarije', b: 'Winkel D · Bulgarije', c: '7 aanbiedingen, gesorteerd' },
	  ro: { a: 'Magazin A · Bulgaria', b: 'Magazin D · Bulgaria', c: '7 oferte, sortate' },
	  ru: { a: 'Магазин A · Болгария', b: 'Магазин D · Болгария', c: '7 предложений по цене' },
	  it: { a: 'Negozio A · Bulgaria', b: 'Negozio D · Bulgaria', c: '7 offerte, ordinate' },
	  es: { a: 'Tienda A · Bulgaria', b: 'Tienda D · Bulgaria', c: '7 ofertas, ordenadas' },
	  pl: { a: 'Sklep A · Bułgaria', b: 'Sklep D · Bułgaria', c: '7 ofert, posortowane' },
	  el: { a: 'Κατάστημα A · Βουλγαρία', b: 'Κατάστημα D · Βουλγαρία', c: '7 προσφορές, ταξινομημένες' },
	  prices: { a: '€1 549', b: '€1 519', c: { bg: 'от €1 499', en: 'from €1 499', de: 'ab €1 499', fr: 'dès €1 499', nl: 'vanaf €1 499', ro: 'de la €1 499', ru: 'от €1 499', it: 'da €1 499', es: 'desde €1 499', pl: 'od €1 499', el: 'από €1 499' }, best: '€1 499' }
	}
  };

  function fill(stage, scope) {
	var o = offers[scope];
	var lang = document.documentElement.getAttribute('data-lang');
	if (!o[lang]) { lang = 'en'; }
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
	  var timer = setInterval(function () {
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
