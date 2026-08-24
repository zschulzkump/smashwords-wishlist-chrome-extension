const NWCSearchBarTemplate = document.createElement('template');
 
NWCSearchBarTemplate.innerHTML = `
    <style>
        :host {
            display: inline-block;
            max-width: max-content;
            max-height: max-content;
            box-sizing: border-box;
        }
        :host([hidden]) {
            display: none;
        }
    </style>
    <div class="search-bar-wrapper">
    
    </div>
`;
 
class NWCSearchBar extends HTMLElement {
    constructor() {
        super();
         
        this.attachShadow({mode: 'open'});
        this.shadowRoot.appendChild(NWCSearchBarTemplate.content.cloneNode(true));
    }
 
    connectedCallback() {
 
    }
 
    disconnectedCallback() {
 
    }
 
    static get observedAttributes() {
        return ['attribute'];
    }
 
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'attribute') {
                this._propertyVar = newValue;
            }
        }
    }
}
 
window.customElements.define('nwc-search-bar', NWCSearchBar);