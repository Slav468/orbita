import './price.scss';

if (document.querySelector('.price')) {
	const plans = document.querySelectorAll('.price-item');

	setListener(plans);
}

function setListener(plans) {
	for (let plan of plans) {
		plan.addEventListener('click', (e) => {
			const target = e.target;
			const button = target.closest('button');
			if (button) {
				const value = getButtonValue(button);
				getSelect(value);
			}
		});
	}
}

function getButtonValue(button) {
	const plainName = button.dataset.planValue;
	return plainName;
}

function getSelect(value) {
	const instance = window.flsSelectAPI.getBySelector('#banner-select');
	instance.setValue(value);
}
