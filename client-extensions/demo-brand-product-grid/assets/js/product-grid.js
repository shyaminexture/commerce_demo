(function () {
	var SITE_URL = '/web/ecommerce_demo';

	function toRelativeUrl(url) {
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

			if (lowest === null || sku.price.price < lowest.price) {
				lowest = {
					formatted: sku.price.priceFormatted,
					price: sku.price.price
				};
			}
		});

		return lowest;
	}

	function getStrengths(product) {
		var values = [];

		(product.productOptions || []).forEach(function (option) {
			if (!/strength/i.test(option.name || option.key || '')) {
				return;
			}

			(option.productOptionValues || []).forEach(function (value) {
				values.push(value.name);
			});
		});

		return values;
	}

	function el(tag, className, text) {
		var node = document.createElement(tag);

		if (className) {
			node.className = className;
		}

		if (text !== undefined) {
			node.textContent = text;
		}

		return node;
	}

	class DemoProductGrid extends HTMLElement {
		connectedCallback() {
			var channelId = this.getAttribute('channel-id') || '34869';
			var max = this.getAttribute('max-products') || '12';
			var pouches = parseInt(this.getAttribute('pouches-per-can'), 10) || 20;

			var section = el('section', 'dpg');

			section.appendChild(
				el('h2', 'dpg__title', this.getAttribute('title') || 'Best sellers')
			);

			var status = el('p', 'dpg__status', 'Loading products...');
			var grid = el('div', 'dpg__grid');

			section.appendChild(status);
			section.appendChild(grid);

			this.textContent = '';
			this.appendChild(section);

			fetch(
				'/o/headless-commerce-delivery-catalog/v1.0/channels/' +
					channelId +
					'/products?nestedFields=skus,productOptions&pageSize=' +
					max,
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
						status.textContent = 'No products available yet.';

						return;
					}

					status.hidden = true;

					products.forEach(function (product, index) {
						var slug =
							product.slug ||
							(product.urls && product.urls.en_US) ||
							'';
						var lowest = getLowestPrice(product.skus);
						var strengths = getStrengths(product);
						var card = el('article', 'dpg__card');

						if (index === 0) {
							card.appendChild(el('span', 'dpg__badge', 'Best seller'));
						}

						if (product.urlImage) {
							var image = el('img', 'dpg__image');

							image.alt = product.name;
							image.loading = 'lazy';
							image.src = toRelativeUrl(product.urlImage);

							card.appendChild(image);
						}

						var body = el('div', 'dpg__body');

						body.appendChild(el('h3', 'dpg__name', product.name));
						body.appendChild(
							el('p', 'dpg__text', product.shortDescription || '')
						);

						if (strengths.length) {
							var chips = el('div', 'dpg__chips');

							strengths.forEach(function (strength) {
								chips.appendChild(el('span', 'dpg__chip', strength));
							});

							body.appendChild(chips);
						}

						if (lowest) {
							var price = el('p', 'dpg__price');

							price.appendChild(document.createTextNode('From '));
							price.appendChild(el('strong', '', lowest.formatted));
							price.appendChild(
								el(
									'span',
									'dpg__per',
									'$' + (lowest.price / pouches).toFixed(2) + ' per pouch'
								)
							);

							body.appendChild(price);
						}

						var button = el('a', 'dpg__button', 'View product');

						button.href = SITE_URL + '/p/' + slug;

						body.appendChild(button);
						card.appendChild(body);
						grid.appendChild(card);
					});
				})
				.catch(function () {
					status.textContent =
						'Products could not be loaded. Please try again later.';
				});
		}
	}

	if (!customElements.get('demo-product-grid')) {
		customElements.define('demo-product-grid', DemoProductGrid);
	}
})();
