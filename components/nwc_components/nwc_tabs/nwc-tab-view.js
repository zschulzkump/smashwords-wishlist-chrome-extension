const NWCTabViewTemplate = document.createElement('template');
 
NWCTabViewTemplate.innerHTML = `
    <style>
        :host {
            --tabs-section-height: 30px;
            --tab-panel-section-height: minmax(0px, 1fr);
            display: grid;
            max-width: 100%;
            max-height: 100%;
            box-sizing: border-box;
        }
        :host([hidden]) {
            display: none;
        }
        .tab-view {
            display: grid;
            grid-template-rows: var(--tabs-section-height) var(--tab-panel-section-height);
            grid-template-areas:
                "tabsSectionArea"
                "tabPanelSectionArea";
            background-color: inherit;
        }
        .tabs-section {
            grid-area: tabsSectionArea;
            width: 100%;
            height: 100%;
            background-color: inherit;
        }
        .tabs-section > slot {
            display: grid;
            height: 100%;
            grid-template-columns: repeat(auto-fit, minmax(30px, 1fr));
            background-color: inherit;
        }
        .tab-panel-section {
            grid-area: tabPanelSectionArea;
            width: 100%;
            height: 100%;
            background-color: inherit;
        }
        .tab-panel-section > slot {
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-rows: 1fr;
            background-color: inherit;
        }
    </style>
    <div class="tab-view">
        <div class="tabs-section" part="tabs-section"><slot name="tabs-slot"></slot></div>
        <div class="tab-panel-section" part="tab-panel-section"><slot name="tab-panel-slot"></slot></div>
    </div>
`;
 
class NWCTabView extends HTMLElement {
    #tabFocus;
    #root;
    constructor() {
        super();
        
        this.#tabFocus = 0;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(NWCTabViewTemplate.content.cloneNode(true));
    }
 
    connectedCallback() {
        this.addEventListener('tabclicked', this.#handleTabClicked.bind(this));
        this.#root.querySelector('slot[name="tabs-slot"]').addEventListener('keydown', this.#handleFocus.bind(this));
    }
 
    disconnectedCallback() {
        this.removeEventListener('tabclicked', this.#handleTabClicked.bind(this));
        this.#root.querySelector('slot[name="tabs-slot"]').removeEventListener('keydown', this.#handleFocus.bind(this));
    }

    #handleTabClicked(ev) {
        const tabData = this.#switchTabs(ev.detail.tabGroup);
        this.dispatchEvent(new CustomEvent('tabswitched', {
            detail:{
                tabswitchedData: tabData
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }

    #handleFocus(ev) {
        const tabs = this.querySelectorAll('[role="tab"]');

        if (ev.keyCode === 39 || ev.keyCode === 37) {
            tabs[this.#tabFocus].setAttribute('tabindex', -1);
            if (ev.keyCode === 39) {
              this.#tabFocus++;
              if (this.#tabFocus >= tabs.length) {
                this.#tabFocus = 0;
              }
            } else if (ev.keyCode === 37) {
                this.#tabFocus--;
              // If we're at the start, move to the end
              if (this.#tabFocus < 0) {
                this.#tabFocus = tabs.length - 1;
              }
            }
      
            tabs[this.#tabFocus].setAttribute('tabindex', 0);
            tabs[this.#tabFocus].focus();
        } else if (ev.keyCode === 13 || ev.keyCode === 32) {
            this.#switchTabs(this.querySelector('nwc-tab[tabindex="0"]').tabGroup);
            this.querySelector('nwc-tab[tabindex="0"]').blur();
        }
    }

    #switchTabs(tabGroup) {
        const oldTab = {tab: this.querySelector('nwc-tab[active]'), panel: this.querySelector('nwc-tab-panel[active]')}
        this.querySelector('nwc-tab[active]').active = false;
        this.querySelector('nwc-tab-panel[active]').active = false;
        this.querySelector('nwc-tab[tab-group='+ tabGroup +']').active = true;
        this.querySelector('nwc-tab-panel[tab-group='+ tabGroup +']').active = true;
        const newTab = {tab: this.querySelector('nwc-tab[active]'), panel: this.querySelector('nwc-tab-panel[active]')}
        return {currentlyActiveTab: newTab, previouslyActiveTab: oldTab};
    }

    switchTabs(tabGroup) {
        if (typeof tabGroup === 'string') {
           let value = this.#switchTabs(tabGroup);
           return value;
        }
    }

}
 
window.customElements.define('nwc-tab-view', NWCTabView);