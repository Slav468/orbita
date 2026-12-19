import './data.scss';

import { formatNumber, formatNumericInput } from '@js/common/functions';

function initCircle() {
	const wrapper = document.querySelector('.circle');
	if (!wrapper) return;

	const bar = wrapper.querySelector('.bar');
	const percentEl = wrapper.querySelector('.percent');

	function applyProgress(percent) {
		wrapper.style.setProperty('--progress', percent);
		percentEl.textContent = `+${percent}%`;
	}

	function animateFromZero() {
		const target = Number(wrapper.dataset.progress) || 0;

		bar.style.transition = 'none';
		applyProgress(0);

		requestAnimationFrame(() => {
			bar.style.transition =
				'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)';
			applyProgress(target);
		});
	}

	animateFromZero();

	const observer = new MutationObserver(() => {
		const percent = Number(wrapper.dataset.progress) || 0;
		applyProgress(percent);
	});

	observer.observe(wrapper, {
		attributes: true,
		attributeFilter: ['data-progress'],
	});
}

function initPoints() {
	const list = document.querySelector('.data-points__list');
	if (!list) return;
	function render() {
		const total = Number(list.dataset.points) || 0;
		const active = Number(list.dataset.pointsActive) || 0;
		list.innerHTML = '';
		for (let i = 0; i < total; i++) {
			const item = document.createElement('div');
			item.classList.add('data-points__item');
			list.appendChild(item);
		}
		const items = [...list.children];
		for (let i = 0; i < active; i++) {
			const index = items.length - 1 - i;
			setTimeout(() => {
				items[index].classList.add('active');
			}, i * 40);
		}
	}
	render();
	new MutationObserver(render).observe(list, {
		attributes: true,
		attributeFilter: ['data-points', 'data-points-active'],
	});
}

function runWhenVisible(selector, callback) {
	const el = document.querySelector(selector);
	if (!el) return;

	const io = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				callback();
				observer.disconnect(); // запускаем ОДИН раз
			}
		});
	});

	io.observe(el);
}

if (document.querySelector('.circle')) {
	// круг
	runWhenVisible('.circle', initCircle);
}

if (document.querySelector('.data-points')) {
	// точки
	runWhenVisible('.data-points', initPoints);
}

const RATE = {
	fulfillment: 3.5,
	seller: 5.5,
};

const PRICE = 15000;

function calcProfit() {
	const select = document.querySelector('#data-select');
	const quantity = document.querySelector('#data-quantity');
	const salary = document.querySelector('#data-salary');
	const result = document.querySelector('#data-result');
	const progress = document.querySelector('#data-progress');
	const points = document.querySelector('#data-points');

	select.addEventListener('fls-select:change', (e) => {
		setResult(select, quantity, salary, result, progress, points);
	});
	quantity.addEventListener('change', (e) => {
		formatNumericInput(quantity);
		setResult(select, quantity, salary, result, progress, points);
	});
	salary.addEventListener('change', (e) => {
		formatNumericInput(salary);
		setResult(select, quantity, salary, result, progress, points);
	});
}

function getSelectValue(select) {
	return select.value;
}

function getInputValue(input) {
	return input.value;
}

function calculateCost(selectValue, quantityValue, salaryValue) {
	const cost =
		Number(quantityValue.replace(/\s+/g, '')) * RATE[selectValue] +
		Number(salaryValue.replace(/\s+/g, ''));
	return cost.toFixed();
}

function setCost(cost, result) {
	const formate = formatNumber(cost);

	result.textContent = `${formate} ₽`;
}

function setResult(select, quantity, salary, result, progress, points) {
	const selectValue = getSelectValue(select);
	const quantityValue = getInputValue(quantity);
	const salaryValue = getInputValue(salary);

	if (selectValue && quantityValue && salaryValue) {
		const cost = calculateCost(selectValue, quantityValue, salaryValue);
		const maxCost =
			(Number(salaryValue.replace(/\s+/g, '')) +
				Number(quantityValue.replace(/\s+/g, ''))) *
			12;

		setPercent(maxCost, progress, points);
		setCost(cost, result);
	} else {
		progress.dataset.progress = 0;
		setCost(0, result);
	}
}

function setPercent(maxCost, progress, points) {
	const percent = ((PRICE / maxCost) * 100).toFixed();

	if (percent > 100) {
		progress.dataset.progress = 0;
		points.dataset.pointsActive = 0;

		return;
	} else {
		setPoints(percent, points);
		progress.dataset.progress = `${100 - percent}`;
	}
}

function setPoints(percent, points) {
	console.log(percent);
	points.dataset.pointsActive = points.dataset.points - percent;
}

window.addEventListener('load', (e) => {
	if (document.querySelector('#data-select')) {
		calcProfit();
	}
});
