import * as Utilities from './modules/utilities.js';
import * as API_Request from './modules/requests.js';
import * as Scrapers from './modules/scrapers.js';
import * as Book_Feed from './modules/bookfeed.js';


window.addEventListener('load', initLoad);

async function initLoad() {
    const tab = await getCurrentTab();
    const supported_site = getScraper(tab.url);
    const siteMatches = (supported_site !== null) ? await checkSiteMatch(tab.url, supported_site.pattern) : false;
    if (!siteMatches) {
        Utilities.toggleButtonDisabled('#saveBook', null, true);
    } else {
        const bookExists = await API_Request.check(tab.url);
        if (bookExists) Utilities.toggleButtonDisabled('#saveBook', 'Book Saved', true);
    }
    reloadFeed('.tab_panel_content.books>.books.feed', Book_Feed.Book);
}

document.querySelector('#saveBook').addEventListener('click', saveBook);

document.querySelector('section.books.feed').addEventListener('wheel', Utilities.fixedScrollWheelSteps.bind(null, 'section.books.feed'));

document.querySelector('section.books.feed').addEventListener('keydown', Utilities.fixedKeydownScrollSteps.bind(null, 'section.books.feed'));

document.querySelector('.previousButton.books').addEventListener('click', handlePagination.bind(null, '.books.feed', Book_Feed.Book));
document.querySelector('.nextButton.books').addEventListener('click', handlePagination.bind(null, '.books.feed', Book_Feed.Book));

document.addEventListener('booklinkclicked', (ev) => {
    chrome.tabs.create({url: ev.detail.bookLink, active: true})
});

document.addEventListener('bookdelete', (ev) => {
    API_Request.destroy(ev.detail.bookID).then(data =>{
        if (data === 204) {
            Utilities.toggleButtonDisabled('#saveBook', 'Save Book', false);
            reloadFeed('.tab_panel_content.books>.books.feed', Book_Feed.Book);
        }
    });  
});

async function handlePagination(feedSelector, createObjType, ev) {
    const direction = ev.target.name;
    const paginationControls = ev.target.parentNode;
    let link = null;
    if (direction === 'next') {
        link = paginationControls.getAttribute('data-next-page');
    } else if (direction === 'previous') {
        link = paginationControls.getAttribute('data-previous-page');
    }
    link = link.split('api')[1];
    reloadFeed(feedSelector, createObjType, null, link);    
}

function savePaginationInfo(paginationControls, paginationInfo) {
    paginationControls.setAttribute('data-current-page', paginationInfo.currentPage);
    paginationControls.setAttribute('data-total-pages', paginationInfo.totalPages);
    paginationControls.setAttribute('data-previous-page', paginationInfo.previousPage);
    paginationControls.setAttribute('data-next-page', paginationInfo.nextPage);
    paginationControls.querySelector('.currentPage_count').textContent = paginationInfo.currentPage + " / " + paginationInfo.totalPages;
    paginationControls.querySelector('.previousButton').disabled = (paginationInfo.previousPage === null);
    paginationControls.querySelector('.nextButton').disabled = (paginationInfo.nextPage === null);
}

async function saveBook() {
    const tab = await getCurrentTab();
    const supported_site =  getScraper(tab.url);
    const siteMatches = (supported_site !== null) ? await checkSiteMatch(tab.url, supported_site.pattern) : false;
    const bookExists = await API_Request.check(tab.url);
    if ((siteMatches) && (!bookExists)) {
        const bookDetails = await getBookDetails(tab.id, supported_site.scraper);
        API_Request.create(bookDetails).then(data => {
            if (data) {
                Utilities.toggleButtonDisabled('#saveBook', 'Book Saved', true);
                reloadFeed('.tab_panel_content.books>.books.feed', Book_Feed.Book);
            }
        })
    }
}

function getScraper(url) {
    let sitename = url.split('/')[2].split(".")
    let supported_site = null;
    sitename = sitename[sitename.length - 2];
    Scrapers.Supported_Sites.sites.forEach(function(siteObj) {
        if (siteObj.name === sitename) {
            supported_site = siteObj;
        }
    })
    return supported_site;
}

async function reloadFeed(feedSelector, createComponentType, params = null, path = null) {
    const Feed = document.querySelector(feedSelector);
    const paginationControls = (Feed.parentNode.querySelector('.pagination_controls')) ? Feed.parentNode.querySelector('.pagination_controls') : null;
    API_Request.search(params, path).then(data => {
        const Fragment = document.createDocumentFragment();
        const results = data.results
        for (const item in results) {
            if (Object.hasOwnProperty.call(results, item)) {
                const element = results[item];
                const newObj = createComponentType(element);
                const newComponent = newObj.createComponent();
                newComponent.style.display = "none";
                setTimeout(() => {
                        newComponent.style.display = "block";
                        newComponent.fadin = true;
                }, 160)
                
                Fragment.appendChild(newComponent);
            }
        }
        Feed.innerHTML = '';
        Feed.appendChild(Fragment);
        if (paginationControls !== null) {
            const paginationInfo = {"currentPage": data.current_page.toString(),"totalPages": data.total_pages.toString(), "previousPage": data.links.previous, "nextPage": data.links.next};
            savePaginationInfo(paginationControls, paginationInfo);
        }
        displayBookCount(data.count);
    })
}

function displayBookCount(bookCount) {
    document.querySelector('.book_count').textContent = Utilities.abbreviateNumber(bookCount);
}


async function checkSiteMatch(url, pattern) {
    const siteURLMatch = (url !== undefined) ? pattern.test(url) : false;
    return siteURLMatch;
}

async function getCurrentTab() {
    let queryOptions = {active: true, currentWindow: true};
    let [ tab ] = await chrome.tabs.query(queryOptions);
    return tab;
}

async function getBookDetails(tabID, Scraper) {
    const response = await chrome.scripting.executeScript({target: {tabId: tabID}, func: Scraper,});
    const data = (response.length === 1) ? response[0].result : null;
    return data;
}
