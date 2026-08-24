const NWCDropdownTemplate = document.createElement('template');

NWCDropdownTemplate.innerHTML = `
    <style>
        @import url("../../css/icon-fonts.css");
        :host {
            --nwc-dropdown-button-background-color: var(--color-grayscale-70);
            --nwc-dropdown-button-foreground-color: var(--color-grayscale-10);
            --nwc-dropdown-button-background-color-hover: var(--color-grayscale-55);
            --nwc-dropdown-button-foreground-color-hover: var(--color-grayscale-white);
            --nwc-dropdown-button-background-color-open: var(--color-grayscale-85);
            display: inline-block;
            vertical-align: middle;
            position: relative;
        }
        :host([hidden]) {
            display: none;
        }
        :host([open]) {
            --nwc-dropdown-button-background-color: var(--color-grayscale-85);
        }

        ::slotted(nwc-dropdown-menu) {
            display: none;
            position: absolute;
            /*top: 30px;*/
            z-index: 50;
        }

        .nwc {
            font-size: 16px;
        }

        .nwc-dropdown-button {
            user-select: none;
            width: max-content;
            height: 30px;
            display: grid;
            grid-template-columns: auto 30px;
            grid-template-areas: "textArea caretArea";
            background-color: var(--nwc-dropdown-button-background-color);
            color: var(--nwc-dropdown-button-foreground-color);
            cursor: pointer;
            box-sizing: border-box;
        }
        .nwc-dropdown-button:hover {
            background-color: var(--nwc-dropdown-button-background-color-hover);
            color: var(--nwc-dropdown-button-foreground-color-hover);
        }
        .nwc-dropdown-button-text {
            grid-area: textArea;
            justify-self: center;
            align-self: center;
            user-select: none;
            padding-left: 10px;
            padding-right: 5px;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            box-sizing: border-box;
        }
        .nwc-dropdown-button-caret {
            grid-area: caretArea;
            justify-self: center;
            align-self: center;
            user-select: none;
            box-sizing: border-box;
        }

    </style>
    <div part="base" class="nwc-dropdown-button">
        <span class="nwc-dropdown-button-caret nwc nwc-menu"></span>
    </div>
    <slot name="nwc-dropdown-panel"></slot>
`;

class NWCDropdown extends HTMLElement {
    #text;
    #open;
    #panelAlignment;
    #panelDistance;
    #boundingBox;
    #noClose;
    #root;
    constructor() {
        super();


        this.#text = null;
        this.#open = false;
        this.#panelAlignment = '0';
        this.#panelDistance = 0;
        this.#boundingBox = 'window';
        this.#noClose = null;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(NWCDropdownTemplate.content.cloneNode(true));
    }

    connectedCallback() {

        this.#root.querySelector('.nwc-dropdown-button').addEventListener('click', this.#triggerClicked.bind(this), true);
        this.addEventListener('nwcDropdownItemClicked', this.#handleMenuItemClicked.bind(this), true);

        this.addEventListener('nwcClosePanels', this.#handleNWCClosePanels.bind(this), true);

        if (!this.hasAttribute('panel-alignment')) {
            this.setAttribute('panel-alignment', this.#panelAlignment);
        }
        if (!this.hasAttribute('panel-distance')) {
            this.setAttribute('panel-distance', this.#panelDistance);
        }
        if (!this.hasAttribute('panel-alignment')) {
            this.setAttribute('bounding-box', this.#boundingBox);
        }
    }

    disconnectedCallback() {

        this.#root.querySelector('.nwc-dropdown-button').removeEventListener('click', this.#triggerClicked.bind(this), true);
        this.removeEventListener('nwcDropdownItemClicked', this.#handleMenuItemClicked.bind(this), true);
        this.removeEventListener('nwcClosePanels', this.#handleNWCClosePanels.bind(this), true);
    }

    #handleNWCClosePanels(event) {
        if (event.detail.type === 'mouseup' && (event.detail.elementClicked.includes(this))) return
        if (this.#open) this.#closePanel();
    }

    #handleMenuItemClicked() {
        if (!this.hasAttribute('no-close')) {
            this.#closePanel()
        }
    }

    #updateText() {
        if (this.#root.querySelector(".nwc-dropdown-button-text")) {
            this.#root.querySelector(".nwc-dropdown-button-text").textContent = this.#text;
        } else {
            let dropdownText = document.createElement('span');
            dropdownText.className = 'nwc-dropdown-button-text';
            dropdownText.textContent = this.#text;
            this.#root.querySelector(".nwc-dropdown-button").appendChild(dropdownText);
        }
        
    }

    hidePanel() {
        this.#closePanel();
    }
    
    #determinePanel_X_Coordinate(dropdownButtonRect, dropdownMenuRect, adjusted = null) {

        if (this.querySelector("nwc-dropdown-menu")) {
            let x = null;
            if (this.#panelAlignment === 'left' && adjusted === null) {
                x = (dropdownMenuRect.left - dropdownButtonRect.left);
            } else if (this.#panelAlignment === 'right' && adjusted === null) {
                x = -(Math.abs(dropdownMenuRect.width - dropdownButtonRect.width));
            } else if (this.#panelAlignment === 'center' && adjusted === null) {
                x = -(Math.abs((dropdownMenuRect.width - dropdownButtonRect.width) / 2));
            } else if (!isNaN(this.#panelAlignment)) {
                x = (this.#panelAlignment);
            } else if (adjusted === 'left' && (this.#panelAlignment === 'left' || this.#panelAlignment === 'right' || this.#panelAlignment === 'center' || !isNaN(this.#panelAlignment))) {
                x = -dropdownMenuRect.width;
            } else if (adjusted === 'right' && (this.#panelAlignment === 'left' || this.#panelAlignment === 'right' || this.#panelAlignment === 'center' || !isNaN(this.#panelAlignment))) {
                x = dropdownMenuRect.width;
            }
            return x;
        }    
    }

    #determinePanel_Y_Coordinate(boundingBoxRect, dropdownButtonRect, dropdownMenuRect, flipped = false, adjusted = null) {
        let y = null;
        if (!flipped && adjusted === null) {

            y = dropdownButtonRect.height;

        } else if (flipped && adjusted === null) {

            y = dropdownMenuRect.height;

        } else if (!flipped && (adjusted === 'left' || adjusted === 'right')) {
            const MenuBottomToBoundingBoxBottom = (boundingBoxRect.height - ((dropdownMenuRect.top - boundingBoxRect.top) + dropdownMenuRect.height));


            if ((MenuBottomToBoundingBoxBottom + dropdownButtonRect.height >= 0)) {

                y = 0;

            } else if ((MenuBottomToBoundingBoxBottom + dropdownButtonRect.height < 0)) {

                y = MenuBottomToBoundingBoxBottom + dropdownButtonRect.height;

            }

        }

        return (this.#panelDistance === 0 && adjusted === null) ? y 
        : (this.#panelDistance !== 0 && adjusted === null) ? (y + this.#panelDistance)
        : y;
    }

    #determineBoundingBox() {
        return (this.#boundingBox !== 'window') ? document.querySelector(this.#boundingBox) : window;
    }

    #determinePanelLocation(boundingBox) {
        if (boundingBox.self !== window) {
            // compare menu height to bounding box height
            // check distance from bottom of menu to the bottom of the bounding box
            // check if enough room to flip menu - distance from top of menu to the top of the bounding box
            // check if enough room to push left or right
            this.querySelector('nwc-dropdown-menu').style.visibility = 'hidden';
            this.querySelector('nwc-dropdown-menu').style.display = 'block';

            const boundingBoxRect = boundingBox.getBoundingClientRect();

            const dropdownButtonRect = this.getBoundingClientRect();
            
            const dropdownMenuRect = this.querySelector('nwc-dropdown-menu').getBoundingClientRect();

            this.querySelector('nwc-dropdown-menu').style.display = 'none';
            this.querySelector('nwc-dropdown-menu').style.visibility = 'visible';

            let x = null;
            let y = null;
            let insufficientRoom = false;
            
            if (dropdownMenuRect.height > boundingBoxRect.height) {
                insufficientRoom = true;
            } else if ((boundingBoxRect.height - ((dropdownMenuRect.top - boundingBoxRect.top) + dropdownMenuRect.height)) >= 0) {
                
                x = this.#determinePanel_X_Coordinate(dropdownButtonRect, dropdownMenuRect);
                y = this.#determinePanel_Y_Coordinate(boundingBoxRect, dropdownButtonRect, dropdownMenuRect);

                
            } else if ((dropdownMenuRect.top - boundingBoxRect.top) >= (dropdownMenuRect.height + dropdownButtonRect.height)) {
                
                x = this.#determinePanel_X_Coordinate(dropdownButtonRect, dropdownMenuRect);
                y = -this.#determinePanel_Y_Coordinate(boundingBoxRect, dropdownButtonRect, dropdownMenuRect, true);

            } else if (((dropdownMenuRect.left - boundingBoxRect.left) > (dropdownMenuRect.width + dropdownButtonRect.width))) {
                
                x = this.#determinePanel_X_Coordinate(dropdownButtonRect, dropdownMenuRect, 'left');
                y = this.#determinePanel_Y_Coordinate(boundingBoxRect, dropdownButtonRect, dropdownMenuRect,  false, 'left');

            } else if (((boundingBoxRect.width - (dropdownMenuRect.right - boundingBoxRect.left)) > (dropdownMenuRect.width + dropdownButtonRect.width))) {
                
                x = this.#determinePanel_X_Coordinate(dropdownButtonRect, dropdownMenuRect, 'right');
                y = this.#determinePanel_Y_Coordinate(boundingBoxRect, dropdownButtonRect, dropdownMenuRect, false, 'right');

            }

            return (!insufficientRoom) ? {"x": x, "y": y} : null;
            
        }
    }

    #updateOpenAttribute() {
        this.toggleAttribute('open', this.#open);
    }

    #triggerClicked() {
        if (!this.#open) {           
            this.#openPanel();
        } else {
            this.#closePanel();
        }
    }

    #openPanel() {
        if (this.querySelector('nwc-dropdown-menu')) {

            const boundingBox = this.#determineBoundingBox();
            
           

            const panelCoordinates = this.#determinePanelLocation(boundingBox);

            if (panelCoordinates !== null) {
                this.querySelector('nwc-dropdown-menu').style.left = panelCoordinates.x + "px";
                this.querySelector('nwc-dropdown-menu').style.top = panelCoordinates.y + "px";
                this.querySelector('nwc-dropdown-menu').style.display = 'block';
            }

            this.#open = true;
            this.#updateOpenAttribute();
            this.#dispatchPanelStatus();

        }
    }

    #dispatchPanelStatus() {
        this.dispatchEvent(new CustomEvent('nwcDropdownPanelStatus', {
            detail: {
                status: this.#open,
                element: this
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }

    #closePanel() {
        if (this.querySelector('nwc-dropdown-menu')) {
            this.querySelector('nwc-dropdown-menu').style.top = this.getBoundingClientRect().height+"px";
            this.querySelector('nwc-dropdown-menu').style.display = 'none';

            this.#open = false;
            this.#updateOpenAttribute();
        }
        this.#dispatchPanelStatus();
    }



    get text() {
        return this.#text;
    }
    set text(Value) {
        if (Value !== this.#text) {
            this.#text = Value;
            if (Value !== null) {
                this.setAttribute('content', Value);
                this.#updateText();
            } else {
                this.removeAttribute('content');
            }

        }
    }
    get PanelAlignment() {
        return this.#panelAlignment;
    }
    set PanelAlignment(Value) {
        Value = Value.trim().toLowerCase();
        this.#panelAlignment = Value;
        this.setAttribute('panel-alignment', Value);
    }  
    get boundingBox() {
        return this.#boundingBox;
    }
    set boundingBox(Value) {
        Value = Value.trim();
        this.#boundingBox = Value;
        this.setAttribute('bounding-box', Value);
    }  
    get panelDistance() {
        return this.#panelDistance;
    }
    set panelDistance(Value) {
        Value = Value.trim();
        this.#panelDistance = Number(Value);
        this.setAttribute('panel-distance', Number(Value));
    }  

    static get observedAttributes() {
        return ["content", "panel-alignment", "panel-distance", "bounding-box"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === "content") {
                this.#text = newValue;
                this.#updateText();
            } else if (name === "panel-alignment") {
                this.#panelAlignment = newValue;
            } else if (name === "panel-distance") {
                this.#panelDistance = Number(newValue);
            } else if (name === "bounding-box") {
                this.#boundingBox = newValue;
            }
        }
    }
}

window.customElements.define('nwc-dropdown', NWCDropdown)