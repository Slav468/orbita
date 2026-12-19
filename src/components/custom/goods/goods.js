import './goods.scss';

if (document.querySelector('.goods')) {
	const goods = document.querySelectorAll('.goods__list');

	if (goods) {
		for (let good of goods) {
			good.addEventListener('click', function (e) {
				const target = e.target;
				if (target.closest('.goods__button')) {
					target.closest('.goods__button').classList.toggle('active');
				}
			});
		}
	}
}
