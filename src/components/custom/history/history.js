import './history.scss';

import { gsap, ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

if (document.getElementById('history-gsap')) {
	const horizontalSections = gsap.utils.toArray('.history__inner');

	horizontalSections.forEach(function (sec, i) {
		const pinWrap = sec.querySelector('.history__list');

		let pinWrapWidth;
		let horizontalScrollLength;

		function refresh() {
			pinWrapWidth = pinWrap.scrollWidth;
			horizontalScrollLength = pinWrapWidth + window.innerWidth / 3;
		}

		refresh();

		// Горизонтальный скролл
		gsap.to(pinWrap, {
			scrollTrigger: {
				scrub: true,
				trigger: sec,
				pin: sec,
				start: 'center center',
				end: () => `+=${pinWrapWidth}`,
				invalidateOnRefresh: true,
			},
			x: () => -horizontalScrollLength,
			ease: 'none',
		});

		ScrollTrigger.addEventListener('refreshInit', refresh);
	});
}
