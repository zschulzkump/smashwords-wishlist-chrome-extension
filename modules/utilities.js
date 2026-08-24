function getElementDimensions(element) {
    const elementStyle = window.getComputedStyle(element);
    const elementDimensions = {};
    elementDimensions.width = createDimensionProperties(elementStyle.width);
    elementDimensions.height = createDimensionProperties(elementStyle.height);
    elementDimensions.paddingTop = createDimensionProperties(elementStyle.paddingTop);
    elementDimensions.paddingRight = createDimensionProperties(elementStyle.paddingRight);
    elementDimensions.paddingBottom = createDimensionProperties(elementStyle.paddingBottom);
    elementDimensions.paddingLeft = createDimensionProperties(elementStyle.paddingLeft);
    elementDimensions.borderTop = createDimensionProperties(elementStyle.borderTop);
    elementDimensions.borderRight = createDimensionProperties(elementStyle.borderRight);
    elementDimensions.borderBottom = createDimensionProperties(elementStyle.borderBottom);
    elementDimensions.borderLeft = createDimensionProperties(elementStyle.borderLeft);
    elementDimensions.marginTop = createDimensionProperties(elementStyle.marginTop);
    elementDimensions.marginRight = createDimensionProperties(elementStyle.marginRight);
    elementDimensions.marginBottom = createDimensionProperties(elementStyle.marginBottom);
    elementDimensions.marginLeft = createDimensionProperties(elementStyle.marginLeft);
    return elementDimensions;

    function createDimensionProperties(property) {
        const properties = {};
        properties.string = property
        properties.numeric = convertUnitsToNumber(property);
        return properties;
    }
    
    function convertUnitsToNumber(value) {
        return Number(value.replace(/[a-zA-Z%]/gm, ''));
    }
}

function abbreviateNumber(value) {
    let newValue = value;
    if (value >= 1000) {
        let suffixes = ["", "k", "m", "b","t"];
        let suffixNum = Math.floor( (""+value).length/3 );
        let shortValue = '';
        for (let precision = 2; precision >= 1; precision--) {
            shortValue = parseFloat( (suffixNum != 0 ? (value / Math.pow(1000,suffixNum) ) : value).toPrecision(precision));
            let dotLessShortValue = (shortValue + '').replace(/[^a-zA-Z 0-9]+/g,'');
            if (dotLessShortValue.length <= 2) { break; }
        }
        if (shortValue % 1 != 0)  shortValue = shortValue.toFixed(1);
        newValue = shortValue+suffixes[suffixNum];
    }
    return newValue;
}

function fixedScrollWheelSteps(element, ev) {
    ev.preventDefault();
    const targetElement = document.querySelector(element);
    const firstChildElement = getElementDimensions(targetElement.firstElementChild);
    const step = firstChildElement.height.numeric + firstChildElement.marginTop.numeric;
    const y = (ev.deltaY > 0) ? step : -step;
    targetElement.scrollBy(0, y);
}

function fixedKeydownScrollSteps(element, ev) {
    ev.preventDefault();
    if (ev.keyCode === 38 || ev.keyCode === 40) {
        const targetElement = document.querySelector(element);
        const firstChildElement = getElementDimensions(targetElement.firstElementChild);
        const step = firstChildElement.height.numeric + firstChildElement.marginTop.numeric;
        
        const y = (ev.keyCode === 38) ? -step : step;

        targetElement.scrollBy(0, y);
    }

}

function clearList(FeedElement) {
    if (FeedElement.childElementCount === 0) return;
    while (FeedElement.firstChild) {
        FeedElement.removeChild(FeedElement.lastChild);
    }
}

function toggleButtonDisabled(selector,text = null, disabled = false) {
    const button = document.querySelector(selector);
    if (text !== null) button.textContent = text;
    button.disabled = disabled;
    button.style.cursor = (disabled) ? 'not-allowed' : 'pointer';
}

export { abbreviateNumber, fixedScrollWheelSteps, fixedKeydownScrollSteps, clearList, toggleButtonDisabled };