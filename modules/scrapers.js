export const Supported_Sites = {
    "sites": [
        {
            "name":"smashwords",
            "pattern": /https:\/\/www.smashwords.com\/books\/view\/[0-9]+/i,
            "scraper": Smashwords_Scraper
        }
    ]
};

async function Smashwords_Scraper() {
    const BOOK_TITLE_ELEMENT_SELECTOR = 'h1[itemprop="name"]';
    const BOOK_AUTHORS_LIST_ELEMENT_SELECTOR = 'a[itemprop="author"]';
    const BOOK_DESCRIPTION_ELEMENT_SELECTOR = 'div[itemprop="description"]>div.card-body';
    const BOOK_COVER_ELEMENT_SELECTOR = 'a[title="Click to view full-sized"]';
    const BOOK_PRICE_ELEMENT_SELECTOR = 'span[itemprop="price"]';
    const BOOK_CATEGORIES_ELEMENT_SELECTOR = 'li[itemprop="genre"]';
    const BOOK_KEYWORDS_ELEMENT_SELECTOR = 'span[itemprop="keywords"]';

    const bookDetails = {};

    const authorsList = document.querySelectorAll(BOOK_AUTHORS_LIST_ELEMENT_SELECTOR);
    const categories = document.querySelectorAll(BOOK_CATEGORIES_ELEMENT_SELECTOR);
    const keywords = document.querySelectorAll(BOOK_KEYWORDS_ELEMENT_SELECTOR);
    
    const categorySet = new Set();
    const keywordSet = new Set();
    

    fillSet(categories, categorySet);
    fillSet(keywords, keywordSet);

    function fillSet(list, set) {
        for (let i = 0; i < list.length; i++) {
            addCategory(list[i].getElementsByTagName('A'));
        }
    
        function addCategory(listItems) {
            for (const item in listItems) {
                if (Object.hasOwnProperty.call(listItems, item)) {
                    const element = listItems[item];
                    set.add(element.textContent.toLowerCase());
                }
            }
        }
    }

    function MergeSets(...args) {
        const tempSet = new Set();
        for (const set in args) {
            if (Object.hasOwnProperty.call(args, set)) {
                const element = args[set];
                element.forEach(value => {
                    tempSet.add(value);
                });
            }
        }
        return tempSet;
    }

    const authorsArray = [];

    const price = document.querySelector(BOOK_PRICE_ELEMENT_SELECTOR).textContent.trim().split('\n')[0].trim();

    const book_price = (price === 'Free!' || price === 'You set the price!') ? 0.00 : price.replace('$', '');
 
    for (const author in authorsList) {
        if (Object.hasOwnProperty.call(authorsList, author)) {
            const element = authorsList[author];
            const authorDetails = {};
            authorDetails.name = element.textContent.trim().toLowerCase();
            authorDetails.profile = window.location.protocol + '//' + window.location.hostname + element.getAttribute('href');
 
            authorsArray.push(authorDetails);
        }
    }

    bookDetails.authors = authorsArray;
    bookDetails.title = document.querySelector(BOOK_TITLE_ELEMENT_SELECTOR).textContent.trim();
    bookDetails.blurb = document.querySelector(BOOK_DESCRIPTION_ELEMENT_SELECTOR).textContent.trim().replace(/\s\sMore/ig, "").trim();
    bookDetails.price = parseFloat(book_price);
    bookDetails.cover = document.querySelector(BOOK_COVER_ELEMENT_SELECTOR).getAttribute('href');
    bookDetails.url = window.location.protocol + '//' + window.location.hostname + window.location.pathname;
    bookDetails.tags = Array.from(MergeSets(categorySet, keywordSet));

    return bookDetails;
}


