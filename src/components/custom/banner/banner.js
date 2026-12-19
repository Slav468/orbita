import './banner.scss';

import { formatNumber, formatNumericInput } from '@js/common/functions';

const PRICE = {
	default: 0,
	base: 2990,
	extended: 5000,
	max: 15000,
};

const COST = 299;

if (document.querySelector('#banner-form')) {
	initBanner();
}

function initBanner() {
	const bannerSelect = document.querySelector('#banner-select');
	const bannerInput = document.querySelector('#banner-input');
	const bannerValue = document.querySelector('#banner-value');
	bannerSelect.addEventListener('fls-select:change', (e) => {
		setBannerValue();
	});

	bannerInput.addEventListener('change', (e) => {
		formatNumericInput(bannerInput);
		setBannerValue();
	});

	function getInputValue() {
		return bannerInput.value;
	}

	function getSelectValue() {
		return bannerSelect.value;
	}

	function calculateCost(valueSelect, valueInput) {
		const cost =
			PRICE[valueSelect] + Number(valueInput.replace(/\s+/g, '')) * COST;
		return cost.toFixed();
	}

	function setCost(cost) {
		const formate = formatNumber(cost);
		bannerValue.value = `${formate} ₽`;
	}

	function setBannerValue() {
		const valueSelect = getSelectValue();
		const valueInput = getInputValue();
		if (valueSelect !== 'default' && valueInput) {
			const cost = calculateCost(valueSelect, valueInput);
			setCost(cost);
		}

		if (valueSelect !== 'default' && !valueInput) {
			setCost(PRICE[valueSelect]);
		}

		if (valueSelect === 'default') {
			setCost(PRICE.default);
		}
	}
}
