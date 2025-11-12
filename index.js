document.addEventListener('DOMContentLoaded', function () {
	const yesBtn = document.getElementById('yesBtn');
	const noBtn = document.getElementById('noBtn');
		const yesMessage = document.getElementById('yesMessage');

	// Убедимся, что кнопка "нет" фиксирована и стоит рядом с "да"
	function placeNoNearYes() {
		const r = yesBtn.getBoundingClientRect();
		// позиция справа от кнопки "да"
		const left = Math.min(window.innerWidth - noBtn.offsetWidth - 8, r.right + 12);
		const top = Math.max(8, Math.min(window.innerHeight - noBtn.offsetHeight - 8, r.top + (r.height - noBtn.offsetHeight) / 2));
		noBtn.style.left = left + 'px';
		noBtn.style.top = top + 'px';
	}

	// случайная позиция внутри окна
	function moveNoRandom() {
		const padding = 8;
		const maxX = Math.max(0, window.innerWidth - noBtn.offsetWidth - padding);
		const maxY = Math.max(0, window.innerHeight - noBtn.offsetHeight - padding);
		const x = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
		const y = Math.floor(Math.random() * (maxY - padding + 1)) + padding;
		noBtn.style.left = x + 'px';
		noBtn.style.top = y + 'px';
	}

	// Инициализация — адаптивное поведение

	let fleeingEnabled = false;

	const handleMouseEnter = moveNoRandom;
	const handleClick = function (e) { e.preventDefault(); moveNoRandom(); };
	const handleTouch = function (e) { e.preventDefault(); moveNoRandom(); };

	function enableFleeing() {
		if (fleeingEnabled) return;
		fleeingEnabled = true;
		noBtn.style.position = 'fixed';
		noBtn.style.transition = 'left .22s ease, top .22s ease';
		// позиционирование рядом с 'да'
		setTimeout(placeNoNearYes, 20);
		window.addEventListener('resize', placeNoNearYes);
		noBtn.addEventListener('mouseenter', handleMouseEnter);
		noBtn.addEventListener('click', handleClick);
		noBtn.addEventListener('touchstart', handleTouch, {passive:false});
	}

	function disableFleeing() {
		if (!fleeingEnabled) return;
		fleeingEnabled = false;
		window.removeEventListener('resize', placeNoNearYes);
		noBtn.removeEventListener('mouseenter', handleMouseEnter);
		noBtn.removeEventListener('click', handleClick);
		noBtn.removeEventListener('touchstart', handleTouch, {passive:false});
		// вернуть в поток документа — очистить инлайн-стили
		noBtn.style.cssText = '';
		console.log('Fleeing отключено: кнопка вернулась в поток');
	}

	function setupAdaptive() {
		const isMobile = window.innerWidth <= 480;
		console.log('setupAdaptive: width =', window.innerWidth, ', isMobile =', isMobile);
		if (isMobile) {
			disableFleeing();
		} else {
			enableFleeing();
		}
	}

	setupAdaptive();
	window.addEventListener('resize', function () {
		// при изменении ширины переключаем поведение
		setupAdaptive();
	});

	// Обработка "да" — показываем сообщение под кнопкой
	yesBtn.addEventListener('click', function () {
		yesMessage.textContent = 'ну я так и понял 😏';
		yesMessage.setAttribute('aria-hidden', 'false');
		yesMessage.classList.add('visible');
		// скрыть через 2.5 секунды
		setTimeout(function () {
			yesMessage.classList.remove('visible');
			yesMessage.setAttribute('aria-hidden', 'true');
		}, 2500);
	});
});
