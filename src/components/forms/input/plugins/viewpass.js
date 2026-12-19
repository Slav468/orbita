// Функціонал "Показати пароль"
function viewPass() {
	document.addEventListener('click', function (e) {
		let targetElement = e.target;
		const parent = targetElement.closest('[data-fls-viewpass-parent]');

		if (targetElement.closest('[data-fls-input-viewpass]')) {
			let inputType = parent.classList.contains('--viewpass-active')
				? 'password'
				: 'text';

			parent.querySelector('input').setAttribute('type', inputType);

			parent.classList.toggle('--viewpass-active');
		}
	});
}
document.querySelector('[data-fls-input-viewpass]')
	? window.addEventListener('load', viewPass)
	: null;
