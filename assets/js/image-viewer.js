(() => {
    const dialog = document.getElementById('image-viewer');
    if (typeof dialog?.showModal !== 'function') return;

    const closeButton = dialog.querySelector('.image-viewer__close');
    const caption = dialog.querySelector('.image-viewer__caption');
    const image = document.createElement('img');
    image.className = 'image-viewer__image';
    caption.before(image);

    let opener;
    let pressedBackdrop = false;

    function isBackdrop(event) {
        if (event.target !== dialog) return false;
        const bounds = dialog.getBoundingClientRect();
        return event.clientX < bounds.left || event.clientX > bounds.right
            || event.clientY < bounds.top || event.clientY > bounds.bottom;
    }

    for (const trigger of document.querySelectorAll('a[data-image-viewer]')) {
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.addEventListener('click', event => {
            if (event.defaultPrevented || event.button !== 0
                || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

            const description = trigger.dataset.imageCaption || '';
            image.alt = trigger.dataset.imageAlt ?? trigger.querySelector('img')?.alt ?? '';
            image.src = trigger.href;
            caption.textContent = description;
            caption.hidden = !description;
            dialog.setAttribute('aria-label', description ? `Enlarged image: ${description}` : 'Image viewer');
            opener = trigger;
            dialog.showModal();
            event.preventDefault();
        });
    }

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('pointerdown', event => {
        pressedBackdrop = isBackdrop(event);
    });
    dialog.addEventListener('click', event => {
        if (pressedBackdrop && isBackdrop(event)) dialog.close();
        pressedBackdrop = false;
    });
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        image.removeAttribute('src');
        opener?.focus({ preventScroll: true });
        opener = undefined;
        pressedBackdrop = false;
    });
})();
