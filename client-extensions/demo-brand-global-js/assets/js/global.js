(function () {
	// Do nothing inside the page editor, so editing stays clean.

	if (
		document.body.classList.contains('has-edit-mode-menu') ||
		window.location.search.indexOf('p_l_mode=edit') !== -1 ||
		window.location.pathname.indexOf('/layout_page_template') !== -1
	) {
		return;
	}

	var AGE_KEY = 'demoBrandAgeVerified';

	function addAnnouncementBars() {
		if (document.querySelector('.demo-announce')) {
			return;
		}

		var promo = document.createElement('div');

		promo.className = 'demo-announce';
		promo.textContent = 'Free shipping on US orders over $49';

		var warning = document.createElement('div');

		warning.className = 'demo-announce demo-announce--warning';
		warning.textContent =
			'Contains caffeine. Not for children, pregnant or nursing women. 21+ only.';

		document.body.insertBefore(warning, document.body.firstChild);
		document.body.insertBefore(promo, document.body.firstChild);
	}

	function addAgeGate() {
		try {
			if (window.localStorage.getItem(AGE_KEY) === 'yes') {
				return;
			}
		}
		catch (error) {
			return;
		}

		var overlay = document.createElement('div');

		overlay.className = 'demo-age';
		overlay.setAttribute('aria-modal', 'true');
		overlay.setAttribute('role', 'dialog');

		overlay.innerHTML =
			'<div class="demo-age__box">' +
			'<h2 class="demo-age__title">Are you 21 or older?</h2>' +
			'<p class="demo-age__text">You must be 21 or older to enter this site.</p>' +
			'<div class="demo-age__actions">' +
			'<button class="demo-age__button demo-age__button--yes" type="button">Yes, I am 21+</button>' +
			'<button class="demo-age__button demo-age__button--no" type="button">No</button>' +
			'</div>' +
			'<p class="demo-age__blocked" hidden>Sorry, you cannot enter this site.</p>' +
			'</div>';

		overlay
			.querySelector('.demo-age__button--yes')
			.addEventListener('click', function () {
				try {
					window.localStorage.setItem(AGE_KEY, 'yes');
				}
				catch (error) {}

				overlay.remove();
			});

		overlay
			.querySelector('.demo-age__button--no')
			.addEventListener('click', function () {
				overlay.querySelector('.demo-age__blocked').hidden = false;
			});

		document.body.appendChild(overlay);
	}

	addAnnouncementBars();
	addAgeGate();
})();
