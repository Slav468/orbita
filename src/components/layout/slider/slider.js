// Документація слайдера: https://swiperjs.com/
// Сніппет(HTML): swiper
import { throttle } from '@js/common/functions';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

// Стилі Swiper
// Підключення базових стилів
import './slider.scss';
// Повний набір стилів з node_modules
// import 'swiper/css/bundle';

// Список активних слайдеров
const toolsSliders = [];
const priceSliders = [];
const reviewSliders = [];

// Ініціалізація слайдерів
function initToolsSliders() {
	// Список слайдерів
	// Перевіряємо, чи є слайдер на сторінці
	if (document.querySelector('.tools-slider')) {
		const slider = document.querySelector('.tools-slider');
		const sliderParent = slider.closest('[data-fls-slider-parent]');

		let navigation = {};
		let pagination = {};

		if (sliderParent) {
			navigation = {
				prevEl: sliderParent.querySelector('.swiper-button-prev'),
				nextEl: sliderParent.querySelector('.swiper-button-next'),
			};

			pagination = {
				el: sliderParent.querySelector('.swiper-pagination'),
			};
		} else {
			navigation = {
				prevEl: slider.querySelector('.swiper-button-prev'),
				nextEl: slider.querySelector('.swiper-button-next'),
			};

			pagination = {
				el: slider.querySelector('.swiper-pagination'),
			};
		}

		const swiper = new Swiper(slider, {
			modules: [Navigation],
			observer: true,
			observeParents: true,
			slidesPerView: 1,
			spaceBetween: 16,
			speed: 800,

			navigation: {
				prevEl: navigation.prevEl,
				nextEl: navigation.nextEl,
			},

			on: {},
		});

		toolsSliders.push(swiper);
	}
}

function initPriceSliders() {
	if (document.querySelector('.price-slider')) {
		const slider = document.querySelector('.price-slider');
		const sliderParent = slider.closest('[data-fls-slider-parent]');

		let navigation = {};
		let pagination = {};

		if (sliderParent) {
			navigation = {
				prevEl: sliderParent.querySelector('.swiper-button-prev'),
				nextEl: sliderParent.querySelector('.swiper-button-next'),
			};

			pagination = {
				el: sliderParent.querySelector('.swiper-pagination'),
			};
		} else {
			navigation = {
				prevEl: slider.querySelector('.swiper-button-prev'),
				nextEl: slider.querySelector('.swiper-button-next'),
			};

			pagination = {
				...pagination,
			};
		}

		const swiper = new Swiper(slider, {
			modules: [Navigation, Pagination],
			observer: true,
			observeParents: true,
			slidesPerView: 1,
			spaceBetween: 16,
			speed: 800,

			navigation: {
				prevEl: navigation.prevEl,
				nextEl: navigation.nextEl,
			},

			// Пагінація
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},

			on: {},
		});

		priceSliders.push(swiper);
	}
}

function initReviewSliders() {
	// Список слайдерів
	// Перевіряємо, чи є слайдер на сторінці
	if (document.querySelector('.review-slider')) {
		const slider = document.querySelector('.review-slider');
		const sliderParent = slider.closest('[data-fls-slider-parent]');

		let navigation = {};
		let pagination = {};

		if (sliderParent) {
			navigation = {
				prevEl: sliderParent.querySelector('.swiper-button-prev'),
				nextEl: sliderParent.querySelector('.swiper-button-next'),
			};

			pagination = {
				el: sliderParent.querySelector('.swiper-pagination'),
			};
		} else {
			navigation = {
				prevEl: slider.querySelector('.swiper-button-prev'),
				nextEl: slider.querySelector('.swiper-button-next'),
			};

			pagination = {
				el: slider.querySelector('.swiper-pagination'),
			};
		}

		const swiper = new Swiper(slider, {
			modules: [Navigation, Pagination],
			observer: true,
			observeParents: true,
			slidesPerView: 2,
			spaceBetween: 16,
			speed: 800,

			navigation: {
				prevEl: navigation.prevEl,
				nextEl: navigation.nextEl,
			},

			// Пагінація
			pagination: {
				...pagination,
				clickable: true,
			},

			on: {},
		});

		reviewSliders.push(swiper);
	}
}

function slidersDestroy(array) {
	array.forEach((slider) => {
		slider.destroy(true, true);
	});
	array = [];
}

if (document.querySelector('[data-fls-slider]')) {
	const throttleToolsSlider = throttle(initToolsSliders, 400);
	const throttlePriceSlider = throttle(initPriceSliders, 400);
	const throttleReviewSlider = throttle(initReviewSliders, 400);

	window.addEventListener('load', (e) => {
		if (window.innerWidth <= 830) {
			initToolsSliders();
		} else {
			slidersDestroy(toolsSliders);
		}

		if (window.innerWidth <= 991) {
			initPriceSliders();
		} else {
			slidersDestroy(priceSliders);
		}

		if (window.innerWidth >= 991) {
			initReviewSliders();
		} else {
			slidersDestroy(reviewSliders);
		}
	});

	window.addEventListener('resize', (e) => {
		if (window.innerWidth <= 830) {
			throttleToolsSlider();
		} else {
			slidersDestroy(toolsSliders);
		}

		if (window.innerWidth <= 991) {
			throttlePriceSlider();
		} else {
			slidersDestroy(priceSliders);
		}

		if (window.innerWidth >= 991) {
			throttleReviewSlider();
		} else {
			slidersDestroy(reviewSliders);
		}
	});
}
