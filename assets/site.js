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
