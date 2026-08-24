document.addEventListener('nwcDropdownPanelStatus', (ev) => {
    if (ev.detail.status) {
        document.addEventListener('keydown', handleKeydown.bind(null, ev.detail.element));
        document.addEventListener('mouseup', handleMouseup.bind(null, ev.detail.element));
    } else {
        document.removeEventListener('keydown', handleKeydown.bind(null, ev.detail.element));
        document.removeEventListener('mouseup', handleMouseup.bind(null, ev.detail.element));
    }
});

function handleKeydown(element, ev) {
    if (ev.key === 'Escape') {
        element.dispatchEvent(new CustomEvent('nwcClosePanels', {
            detail: {
                type: 'keydown',
                elementClicked: null
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }
}
function handleMouseup(element, ev) {
    const path = ev.composedPath();
    element.dispatchEvent(new CustomEvent('nwcClosePanels', {
        detail: {
            type: 'mouseup',
            elementClicked: path
        },
        bubbles: true,
        cancelable: false,
        composed: true
    }))
}