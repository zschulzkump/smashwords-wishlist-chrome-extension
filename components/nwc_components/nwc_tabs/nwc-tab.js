const NWCTabTemplate = document.createElement('template');
 
NWCTabTemplate.innerHTML = `
    <style>
        @import url("../../css/icon-fonts.css");
        :host {
            --nwc-tab-activity-color-active: var(--primary-accent-color);
            --nwc-tab-activity-color-inactive: var(--color-grayscale-90);
            --nwc-tab-background-color: var(--color-grayscale-80);
            --nwc-tab-foreground-color: var(--color-grayscale-15);
            --nwc-tab-focus-ring-color: skyblue;
            display: grid;
            max-width: 100%;
            max-height: 100%;
            box-sizing: border-box;
            cursor: pointer;
        }
        :host([hidden]) {
            display: none;
        }
        :host([active]) {
            border-bottom: 4px solid var(--nwc-tab-activity-color-active);
        }
        :host(:not([active])) {
            border-bottom: 4px solid var(--nwc-tab-activity-color-inactive);
        }
        :host(:focus) {
            outline: none;
            box-shadow: 0px 0px 2px 4px var(--nwc-tab-focus-ring-color);
            z-index: 1;
        }
        .nwc-tab-wrapper {
            display: grid;
            width: 100%;
            height: 100%;
            background-color: var(--nwc-tab-background-color);
            border: none;
            border-radius: none;
            cursor: pointer;
            
            box-sizing: border-box;
        }
        .nwc-tab-wrapper:hover {
            filter: brightness(80%);
        }
        .nwc-tab-wrapper>div {
            display: grid;
            justify-self: center;
            align-self: center;
            padding-top: 4px;
            color: var(--nwc-tab-foreground-color);
            box-sizing: border-box;
        }
    </style>
    <button class="nwc-tab-wrapper" part="base" tabindex="-1">
        <div></div>
    </button>
`;
 
class NWCTab extends HTMLElement {
    #active;
    #icon;
    #tabGroup;
    #presetId;
    #presetAria;
    #root;
    constructor() {
        super();
    
        this.#active = false;
        this.#icon = null;
        this.#tabGroup = null;
        this.#presetId = false;
        this.#presetAria = false;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(NWCTabTemplate.content.cloneNode(true));
    }
 
    connectedCallback() {
        if (this.#icon != null) {
            this.#updateIcon();
        }
        if (!this.hasAttribute('slot')) {
            this.setAttribute('slot', 'tabs-slot');
        }
        if (!this.hasAttribute('tab-group')) {
            this.#throwException('The tab-group attribute must be set for the nwc-tab component');
        }
        if (this.#presetId) {
            this.#updatePresetID();
        }
        if (this.#presetAria) {
            this.#updatePresetAria();
        }
        this.addEventListener('mousedown', this.#handleClick.bind(this));
    }
 
    disconnectedCallback() {
        this.removeEventListener('mousedown', this.#handleClick.bind(this));
    }

    #handleClick(ev) {
        ev.preventDefault();
        this.dispatchEvent(new CustomEvent('tabclicked', {
            detail:{
                tabGroup: this.#tabGroup
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }

    #setActiveState() {
        (this.#active) ? this.toggleAttribute('active', true) : this.toggleAttribute('active', false);
        if (this.#active) {
            this.parentElement.querySelector('nwc-tab[tabindex="0"]').setAttribute('tabindex', '-1');
            this.setAttribute('tabindex', '0');
        }
        this.#setAriaAttributes();
    }

    #updateIcon() {
        const iconClass = 'nwc nwc-' + this.#icon;
        this.#root.querySelector('div').className = iconClass;
        if (this.getAttribute('icon') != this.#icon) this.setAttribute('icon', this.#icon);
    }

    #updateTabGroup() {
        if (this.getAttribute('tab-group') != this.#tabGroup) this.setAttribute('tab-group', this.#tabGroup);
    }

    #setAriaAttributes() {
        const tabElement = this;
        if (this.#tabGroup !== null && (this.#presetAria)) {
            tabElement.setAttribute('aria-label', this.#tabGroup + " tab");
            tabElement.setAttribute('role', "tab");
            tabElement.setAttribute('aria-controls', "panel-" + this.#tabGroup);
            tabElement.setAttribute('aria-selected', this.#active.toString());
        } else if (this.#tabGroup !== null && (!this.#presetAria)) {
            tabElement.removeAttribute('aria-label');
            tabElement.removeAttribute('role');
            tabElement.removeAttribute('aria-controls');
            tabElement.removeAttribute('aria-selected');
        }
    }

    #updatePresetAria() {
        this.toggleAttribute('preset-aria', this.#presetAria);
        this.#setAriaAttributes();
    }

    #setIdAttribute() {
        if (this.#tabGroup !== null && (this.#presetId)) {
            this.setAttribute('id', "tab-" + this.#tabGroup);
        } else if (this.#tabGroup !== null && (!this.#presetId)) {
            this.removeAttribute('id');
        }
    }

    #updatePresetID() {
        this.toggleAttribute('preset-id', this.#presetId);
        this.#setIdAttribute();
    }

    #throwException(message) {
        throw "Error: " + message;
    }

    get active() {
        return this.#active;
    }

    set active(Value) {
        if (typeof Value === 'boolean') {
            this.#active = Value;
            this.#setActiveState();
            this.#setAriaAttributes()
        }
    }

    get presetAria() {
        return this.#presetAria;
    }

    set presetAria(Value) {
        if (typeof Value === 'boolean') {
            this.#presetAria = Value;
            this.#updatePresetAria();
        }
    }

    get presetId() {
        return this.#presetId;
    }

    set presetId(Value) {
        if (typeof Value === 'boolean') {
            this.#presetId = Value;
            this.#updatePresetID();
        }
    }

    get tabGroup() {
        return this.#tabGroup;
    }

    set tabGroup(Value) {
        if (typeof Value === 'string') {
            this.#tabGroup = Value;
            this.#updateTabGroup();
        }
    }

    get icon() {
        return this.#icon;
    }

    set icon(Value) {
        this.#icon = Value;
        this.#updateIcon();
    }
 
    static get observedAttributes() {
        return ['active','icon', 'tab-group', 'preset-aria', 'preset-id'];
    }
 
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'active') {
                this.#active = (newValue === '' || newValue === 'true');
                this.#setActiveState();
                this.#setAriaAttributes()
            } else if (name === 'icon') {
                this.#icon = newValue;
                this.#updateIcon();
            } else if (name === 'tab-group') {
                this.#tabGroup = newValue;
                this.#updateTabGroup();
            } else if (name === 'preset-aria') {
                this.#presetAria = (newValue === '' || newValue === 'true');
                this.#updatePresetAria();
            } else if (name === 'preset-id') {
                this.#presetId = (newValue === '' || newValue === 'true');
                this.#updatePresetID();
            }
        }
    }
}
 
window.customElements.define('nwc-tab', NWCTab);