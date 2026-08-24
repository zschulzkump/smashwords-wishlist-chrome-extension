const NWCTabPanelTemplate = document.createElement('template');
 
NWCTabPanelTemplate.innerHTML = `
    <style>
        :host {
            display: none;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
        }
        :host([active]) {
            display: grid;
        }
        .tab-panel-wrapper {
            display: grid;
            width: 100%;
            height: 100%;
        }
    </style>
    <div class="tab-panel-wrapper"><slot name="tab-panel-content-slot"></slot></div>
`;
 
class NWCTabPanel extends HTMLElement {
    #active;
    #tabGroup;
    #presetId;
    #presetAria;
    #root;
    constructor() {
        super();

        this.#active = false;
        this.#tabGroup = null;
        this.#presetId = false;
        this.#presetAria = false;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(NWCTabPanelTemplate.content.cloneNode(true));
    }
 
    connectedCallback() {
        if (!this.hasAttribute('slot')) {
            this.setAttribute('slot', 'tab-panel-slot');
        }

        if (!this.hasAttribute('tab-group')) {
            this.#throwException('The tab-group attribute must be set for the nwc-tab-panel component');
        }
        if (this.#presetId) {
            this.#updatePresetID();
        }
        if (this.#presetAria) {
            this.#updatePresetAria();
        }
    }
 
    disconnectedCallback() {
 
    }

    #setAriaAttributes() {
        const tabPanelElement = this;
        if (this.#tabGroup !== null && (this.#presetAria)) {
            tabPanelElement.setAttribute('aria-label', this.#tabGroup + " panel");
            tabPanelElement.setAttribute('role', "tabpanel");
            tabPanelElement.setAttribute('aria-labelledby', "tab-" + this.#tabGroup);
        } else if (this.#tabGroup !== null && (!this.#presetAria)) {
            tabPanelElement.removeAttribute('aria-label');
            tabPanelElement.removeAttribute('role');
            tabPanelElement.removeAttribute('aria-labelledby');
        }
    }

    #updatePresetAria() {
        this.toggleAttribute('preset-aria', this.#presetAria);
        this.#setAriaAttributes();
    }

    #setIdAttribute() {
        if (this.#tabGroup !== null && (this.#presetId)) {
            this.setAttribute('id', "panel-" + this.#tabGroup);
        } else if (this.#tabGroup !== null && (!this.#presetId)) {
            this.removeAttribute('id');
        }
    }

    #updatePresetID() {
        this.toggleAttribute('preset-id', this.#presetId);
        this.#setIdAttribute();
    }

    #updateTabGroup() {
        if (this.getAttribute('tab-group') != this.#tabGroup) this.setAttribute('tab-group', this.#tabGroup);
    }

    #setActiveState() {
        this.toggleAttribute('active', this.#active)
    }

    #throwException(message) {
        throw "Error: " + message;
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

    get active() {
        return this.#active;
    }

    set active(Value) {
        if (typeof Value === 'boolean') {
            this.#active = Value;
            this.#setActiveState();
        }
    }

    get tabGroup() {
        return this.#active;
    }

    set tabGroup(Value) {
        if (typeof Value === 'string') {
            this.#tabGroup = Value;
            this.#updateTabGroup();
        }
    }
 
    static get observedAttributes() {
        return ['tab-group', 'active', 'preset-aria', 'preset-id'];
    }
 
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'tab-group') {
                this.#tabGroup = newValue;
                this.#updateTabGroup();
            } else if (name === 'active') {
                this.#active = (newValue === '' || newValue === 'true');
                this.#setActiveState();
            }else if (name === 'preset-aria') {
                this.#presetAria = (newValue === '' || newValue === 'true');
                this.#updatePresetAria();
            } else if (name === 'preset-id') {
                this.#presetId = (newValue === '' || newValue === 'true');
                this.#updatePresetID();
            }
        }
    }
}
 
window.customElements.define('nwc-tab-panel', NWCTabPanel);