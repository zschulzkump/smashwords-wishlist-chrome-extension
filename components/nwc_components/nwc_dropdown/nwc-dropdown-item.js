const NWCDropdownItemTemplate = document.createElement('template');

NWCDropdownItemTemplate.innerHTML = `
    <style>
        @import url("../../css/icon-fonts.css");
        :host {
            --nwc-dropdown-item-background-color: var(--color-grayscale-85);
            --nwc-dropdown-item-foreground-color: var(--color-grayscale-10);
            --nwc-dropdown-item-background-color-hover: var(--color-grayscale-55);
            display: block;
            width: 100%;
            height: max-content;
        }
        :host([hidden]) {
            display: none;
            
        }
        .nwc-dropdown-item {
            user-select: none;
            padding-top: 10px;
            padding-bottom: 10px;
            padding-left: 10px;
            padding-right: 10px;
            cursor: pointer;
            background-color: var(--nwc-dropdown-item-background-color); 
            color: var(--nwc-dropdown-item-foreground-color);        
        }
        .nwc-dropdown-item:hover {
            background-color: var(--nwc-dropdown-item-background-color-hover);
        }
        .nwc-dropdown-item-text {
            user-select: none;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 16px;           
        }
    </style>
    <div part="base" class="nwc-dropdown-item">
        <span part="icon" class="nwc-dropdown-item-icon nwc"></span>
        <span part="text" class="nwc-dropdown-item-text"></span>
    </div>
`;

class NWCDropdownItem extends HTMLElement {
    #text;
    #icon;
    #iconStatus;
    #root;
    constructor() {
        super();

        this.#text = '';
        this.#icon = null;
        this.#iconStatus = false;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(NWCDropdownItemTemplate.content.cloneNode(true));
    }

    connectedCallback() {

        this.#root.querySelector('.nwc-dropdown-item').addEventListener('click', this.#createNWCDropdownItemClicked.bind(this))

        if (!this.hasAttribute('content')) {
            this.setAttribute('content', this.#text);
        }
        if (!this.hasAttribute('slot')) {
            this.setAttribute('slot', 'nwc-dropdown-menu');
        }

        this.#addText();
    }

    disconnectedCallback() {
        this.#root.querySelector('.nwc-dropdown-item').removeEventListener('click', this.#createNWCDropdownItemClicked.bind(this))
    }

    #createNWCDropdownItemClicked() {
        this.dispatchEvent(new CustomEvent('nwcDropdownItemClicked', {
            detail:{
            dropdownItem: this.#text
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }

    #addText() {
        this.#root.querySelector(".nwc-dropdown-item-text").textContent = this.#text;
    }
    #updateIcon() {
        (this.#iconStatus) ? this.setAttribute('icon', this.#icon) : this.removeAttribute('icon');
        this.#root.querySelector(".nwc-dropdown-item-icon").classList.toggle('nwc-'+this.#icon, this.#iconStatus);
    }

    get text() {
        return this.#text;
    }
    set text(Value) {
        this.#text = Value;
        this.setAttribute('content', Value);
    }

    get icon() {
        return this.#icon;
    }
    set icon(Value) {
        if (this.icon !== null || this.icon !== '') {
            this.#icon = Value;
            this.#iconStatus = true;
            this.#updateIcon();
        } else {
            this.#iconStatus = false;
            this.#updateIcon();
        }

    }

    static get observedAttributes() {
        return ['content', 'icon'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'content') {
                this.#text = newValue; 
            } else if (name === 'icon') {
                this.#icon = newValue;
                this.#iconStatus = true;
                this.#updateIcon();
            }
        }
    }
}

window.customElements.define('nwc-dropdown-item', NWCDropdownItem)