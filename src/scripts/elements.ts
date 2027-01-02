document.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLElement)) return;
    const trigger = event.target.closest<HTMLElement>('[data-entry-openable]');
    if (!trigger) return;

    // if (!(trigger.dataset.action === 'toggle')) return;
    // const target = document.querySelector<HTMLElement>(trigger.dataset.target ?? '')
    // if (!target) return;

    document.dispatchEvent(new CustomEvent('lcars:entry', {
        detail: {
            dataset: trigger.dataset
        }
    }))
});