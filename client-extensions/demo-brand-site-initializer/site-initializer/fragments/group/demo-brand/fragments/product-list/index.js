(function () {
	var SITE_URL = '/web/ecommerce_demo';

	var grid = fragmentElement.querySelector('[data-products-grid]');
	var status = fragmentElement.querySelector('[data-products-status]');

	var maxProducts = parseInt(configuration.maxProducts, 10) || 12;
	var channelId = parseInt(configuration.channelId, 10) || 34869;

	function showStatus(message) {
		status.textContent = message;
		status.hidden = false;
	}

	function toRelativeUrl(url) {
		// The API returns an absolute URL with the wrong scheme, so keep the path only.

		try {
			var parsed = new URL(url, window.location.origin);

			return parsed.pathname + parsed.search;
		}
		catch (error) {
			return url;
		}
	}

	function getLowestPrice(skus) {
		var lowest = null;

		(skus || []).forEach(function (sku) {
			if (!sku.price || sku.price.priceOnApplication) {
				return;
			}

			if (lowest === null || sku.price.price < lowest.price.price) {
				lowest = sku;
			}
		});

		return lowest ? lowest.price.priceFormatted : '';
	}

	function createCard(product) {
		var card = document.createElement('article');

		card.className = 'demo-product';

		var slug = product.slug || (product.urls && product.urls.en_US) || '';
		var productUrl = SITE_URL + '/p/' + slug;

		if (product.urlImage) {
			var image = document.createElement('img');

			image.alt = product.name;
			image.className = 'demo-product__image';
			image.loading = 'lazy';
			image.src = toRelativeUrl(product.urlImage);

			card.appendChild(image);
		}

		var body = document.createElement('div');

		body.className = 'demo-product__body';

		var name = document.createElement('h3');

		name.className = 'demo-product__name';
		name.textContent = product.name;

		body.appendChild(name);

		if (product.shortDescription) {
			var text = document.createElement('p');

			text.className = 'demo-product__text';
			text.textContent = product.shortDescription;

			body.appendChild(text);
		}

		var price = getLowestPrice(product.skus);

		if (price) {
			var priceElement = document.createElement('p');

			priceElement.className = 'demo-product__price';
			priceElement.textContent = 'From ' + price;

			body.appendChild(priceElement);
		}

		var button = document.createElement('a');

		button.className = 'demo-product__button';
		button.href = productUrl;
		button.textContent = 'View product';

		body.appendChild(button);
		card.appendChild(body);

		return card;
	}

	fetch(
		'/o/headless-commerce-delivery-catalog/v1.0/channels/' +
			channelId +
			'/products?nestedFields=skus&pageSize=' +
			maxProducts,
		{headers: {Accept: 'application/json'}}
	)
		.then(function (response) {
			if (!response.ok) {
				throw new Error('HTTP ' + response.status);
			}

			return response.json();
		})
		.then(function (data) {
			var products = data.items || [];

			if (!products.length) {
				showStatus('No products available yet.');

				return;
			}

			status.hidden = true;

			products.forEach(function (product) {
				grid.appendChild(createCard(product));
			});
		})
		.catch(function () {
			showStatus('Products could not be loaded. Please try again later.');
		});
})();
