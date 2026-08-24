const BWBookCardTemplate = document.createElement('template');
 
BWBookCardTemplate.innerHTML = `
    <style>
        @import url("../../css/icon-fonts.css");
        :host {
            display: block;
            max-width: max-content;
            max-height: max-content;
            margin-top: 20px;
            margin-bottom: 20px;
            margin-left: auto;
            margin-right: auto;
            box-sizing: border-box;
        }
        :host([hidden]) {
            display: none;
        }

        :host([fadin]) {
            animation: fadein 2s;
        }
        @keyframes fadein {
            from { opacity: 0; }
            to   { opacity: 1; }
        }

        .book_card {
            display: grid;
            grid-template-rows: 40px 160px 40px;
            grid-template-areas: 
                "title_options_section_area"
                "cover_blurb_section_area"
                "author_price_link_section_area";
            width: 360px;
            border-radius: 10px;
            background-color: var(--color-grayscale-70);
            color: var(--color-grayscale-10);
        }
        .book_card > .title_options_section {
            grid-area: title_options_section_area;
            display: grid;
            grid-template-columns: 1fr max-content 40px;
            grid-template-areas: "title_section_area options_panel_section_area options_trigger_section_area";
        }
        .book_card > .title_options_section > .title_section {
            grid-area: title_section_area;
            display: block;
            width: 100%;
            line-height: 40px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .book_card > .title_options_section > .options_trigger_section {
            grid-area: options_trigger_section_area;
            display: grid;
        }

        .book_card > .title_options_section > .options_trigger_section > .trigger {
            border: none;
            border-radius: 5px;
            width: 30px;
            height: 30px;
            font-size: 16px;
            justify-self: center;
            align-self: center;
            background-color: var(--color-grayscale-70);
            color: var(--color-grayscale-10);
            cursor:pointer;
        }
        .book_card > .title_options_section > .options_trigger_section > .trigger.open {
            box-shadow: inset 0px 0px 5px var(--color-grayscale-85);
        }
        .book_card > .title_options_section > .options_trigger_section > .trigger:hover {
            filter: brightness(80%);
            box-shadow: inset 0px 0px 5px var(--color-grayscale-80);
        }
        .book_card > .title_options_section > .options_panel_section {
            grid-area: options_panel_section_area;
            display: grid;

        }

        .book_card > .title_options_section > .options_panel_section > .options_panel {
            display: grid;
            border-radius: 5px;
            width: 0px;
            grid-template-columns: repeat(4, 30px);
            justify-self: center;
            align-self: center;
            box-shadow: inset 0px 0px 5px var(--color-grayscale-85);
            overflow: hidden;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel > .options {
            border: none;
            border-radius: 0px;
            width: 30px;
            height: 30px;
            font-size: 16px;
            justify-self: center;
            align-self: center;
            background-color: transparent;
            color: var(--color-grayscale-10);
            cursor:pointer;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel > .options.delete {
            border-top-left-radius: 5px;
            border-bottom-left-radius: 5px;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel > .options.favorite {
            border-top-right-radius: 5px;
            border-bottom-right-radius: 5px;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel > .options:hover {
            color: #ffe071;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel > .options.delete:hover {
            color: #ff8e8e;
        }

        
        .book_card > .title_options_section > .options_panel_section > .options_panel.open {
            animation: slide-in 0.5s linear forwards;
        }
        .book_card > .title_options_section > .options_panel_section > .options_panel.close {
            animation: slide-out 0.5s linear forwards;
        }
        
         
         @-webkit-keyframes slide-in {
              0% { width: 0px; }
             100% { width: 120px; }
         }

         @keyframes slide-out {
             0% { width: 120px; }
             100% { width: 0px; }
        }

        /* OPTIONS */
        .book_card > .cover_blurb_section {
            grid-area: cover_blurb_section_area;
            display: grid;
            grid-template-columns: max-content 1fr;
            grid-template-areas: "cover_area blurb_area";
            background-color: inherit;
            z-index: 50;
        }
        
        .book_card > .cover_blurb_section > .book_cover_section {
            grid-area: cover_area;
            padding-left: 10px;
        }
        .book_card > .cover_blurb_section > .book_blurb_section {
            grid-area: blurb_area;
            padding-left: 10px;
            padding-right: 10px;
        }
        .book_card > .author_price_link_section {
            grid-area: author_price_link_section_area;
            display: grid;
            grid-template-columns: max-content 1fr 40px 40px;
            grid-template-areas: "price_section_area author_section_area info_section_area link_section_area";
        }
        .book_card > .author_price_link_section > .price_section {
            grid-area: price_section_area;
            display: grid;
            padding-left: 10px;
            padding-right: 10px;
        }
        .book_card > .author_price_link_section > div > span {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 16px;
            font-weight: 600;
            align-self: center;
        }
        .book_card > .author_price_link_section > .author_section {
            grid-area: author_section_area;
            display: grid;
            padding-left: 10px;
        }
        .book_card > .author_price_link_section > .info_section {
            grid-area: info_section_area;
            display: grid;
        
        }
        .book_card > .author_price_link_section > .info_section > button {
            border: none;
            border-radius: 5px;
            width: 30px;
            height: 30px;
            font-size: 16px;
            justify-self: center;
            align-self: center;
            background-color: var(--color-grayscale-70);
            color: var(--color-grayscale-10);
            cursor:pointer;
        }
        .book_card > .author_price_link_section > .info_section > button:hover {
            filter: brightness(80%);
            box-shadow: inset 0px 0px 5px var(--color-grayscale-80);
        }
        .book_card > .author_price_link_section > .link_section {
            grid-area: link_section_area;
            display: grid;
        
        }
        .book_card > .author_price_link_section > .link_section > button {
            border: none;
            border-radius: 5px;
            width: 30px;
            height: 30px;
            font-size: 16px;
            justify-self: center;
            align-self: center;
            background-color: var(--color-grayscale-70);
            color: var(--color-grayscale-10);
            cursor:pointer;
        }
        .book_card > .author_price_link_section > .link_section > button:hover {
            filter: brightness(80%);
            box-shadow: inset 0px 0px 5px var(--color-grayscale-80);
        }
    </style>
    <div class="book_card">
        <div class="title_options_section">
            <div class="title_section">
                <slot name="book_title_slot"></slot>
            </div>
            <div class="options_panel_section">
                <div class="options_panel">
                    <button type="button" class="options delete nwc nwc-bin"></button>
                    <button type="button" class="options cart_add nwc nwc-cart"></button>
                    <button type="button" class="options tag nwc nwc-price-tag"></button>
                    <button type="button" class="options favorite nwc nwc-hearts"></button>
                </div>
            </div>
            <div class="options_trigger_section">
                <button type="button" class="options trigger nwc nwc-menu"></button>
            </div>
        </div>
        <div class="cover_blurb_section">
            <div class="book_cover_section">
                <slot name="book_cover_slot"></slot>
            </div>
            <div class="book_blurb_section">
                <slot name="book_blurb_slot"></slot>
            </div>
        </div>
        <div class="author_price_link_section">
            <div class="price_section">
                <slot name="book_price_slot"></slot>
            </div>
            <div class="author_section">
                <slot name="book_author_slot"></slot>
            </div>
            <div class="info_section">
                <button type="button" class="book_info nwc nwc-info"></button>
            </div>
            <div class="link_section">
                <button type="button" class="book_link nwc nwc-book"></button>
            </div>
        </div>
    </div>
`;
 
class BWBookCard extends HTMLElement {
    #bookID;
    #title;
    #authors;
    #cover;
    #blurb;
    #price;
    #link;
    #added_on;
    #options;
    #fadin;
    #root;
    constructor() {
        super();
        
        this.#bookID = null;
        this.#options = false;
        this.#fadin = false;
        this.#root = this.attachShadow({mode: 'open'});
        this.#root.appendChild(BWBookCardTemplate.content.cloneNode(true));
    }

    connectedCallback() {
        this.#root.querySelector('.book_link').addEventListener('click', this.#handleBookLinkClick.bind(this));
        this.#root.querySelector('.book_info').addEventListener('click', this.#handleBookInfoClick.bind(this));
        this.#root.querySelector('.trigger').addEventListener('click', this.#handleOptionsTriggerClick.bind(this));
        this.#root.querySelector('.delete').addEventListener('click', this.#handleOptionsDeleteClick.bind(this));
        this.#root.querySelector('.options_panel').addEventListener('animationend', this.#handleAnimationEnd.bind(null, this));
        this.addEventListener('animationend', this.#handleAnimationEnd.bind(null, this));
        
    }
 
    disconnectedCallback() {
        this.#root.querySelector('.book_link').removeEventListener('click', this.#handleBookLinkClick.bind(this));
        this.#root.querySelector('.book_info').removeEventListener('click', this.#handleBookInfoClick.bind(this));
        this.#root.querySelector('.trigger').removeEventListener('click', this.#handleOptionsTriggerClick.bind(this));
        this.#root.querySelector('.delete').removeEventListener('click', this.#handleOptionsDeleteClick.bind(this));
        this.#root.querySelector('.options_panel').removeEventListener('animationend', this.#handleAnimationEnd.bind(null, this));
        this.removeEventListener('animationend', this.#handleAnimationEnd.bind(null, this));
        
    }

    #handleOptionsTriggerClick() {
        this.#options = (!this.#options) ? true : false;
        this.#toggleOptionsPanel();

    }

    #handleAnimationEnd(myThis, ev)  {
        if (ev.animationName === 'slide-out') {
            myThis.#root.querySelector('.options_panel').classList.remove('close');
        } else if (ev.animationName === 'fadein') {
            myThis.fadin = false;
        }
    }

    #toggleOptionsPanel() {
        if (this.#options) {
            this.#root.querySelector('.options_panel').classList.add('open');
        } else {
            this.#root.querySelector('.options_panel').classList.remove('open');
            this.#root.querySelector('.options_panel').classList.add('close');
        }
        this.#root.querySelector('.trigger').classList.toggle('open', this.#options);
    }

    #handleOptionsDeleteClick() {
        this.dispatchEvent(new CustomEvent('bookdelete', {
            detail:{
                bookID: this.#bookID,
                element: this
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }));
    }

    #handleBookLinkClick() {
        this.dispatchEvent(new CustomEvent('booklinkclicked', {
            detail:{
                bookLink: this.#link
            },
            bubbles: true,
            cancelable: false,
            composed: true
        }))
    }

    #handleBookInfoClick() {
        // this.dispatchEvent(new CustomEvent('bookinfoclicked', {
        //     detail:{
        //         bookDetails: this.#bookDetails
        //     },
        //     bubbles: true,
        //     cancelable: false,
        //     composed: true
        // }))
    }

    #updateBookLink() {
        if (!this.hasAttribute('book-link')) this.setAttribute('book-link', this.#link);
        if (this.getAttribute('book-link') != this.#link) this.setAttribute('book-link', this.#link);
    }

    init(object) {
        if (typeof object === 'object') {
            this.#bookID = object.id;
            this.#title = object.title;
            this.#authors = object.authors;
            this.#cover = object.cover;
            this.#blurb = object.blurb;
            this.#price = object.price;
            this.#link = object.url;
            this.#added_on = object.added_on;

        }
    }
    
    get link() {
        return this.#link;
    }

    set link(value) {
        if (this.#link !== value) {
            this.#link = value;
            this.#updateBookLink();
        }
    }

    get authors() {
        return this.#authors;
    }

    set authors(value) {
        if ((this.#authors !== value)) {
            this.#authors = value;
        }
    }

    get fadin() {
        return this.#fadin;
    }
    set fadin(value) {
        if (typeof value === 'boolean') {
            this.#fadin = value;
            this.toggleAttribute('fadin', this.#fadin);
        }
    }

    static get observedAttributes() {
        return ['book-link'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'book-link') {
                this.#link = newValue;
            }
        }
    }
}
 
window.customElements.define('bw-book-card', BWBookCard);