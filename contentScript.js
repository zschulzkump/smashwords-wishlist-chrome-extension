chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.message === "getBookDetails") {
        const bookDetails = GetBookDetails();
        sendResponse(bookDetails);
    }
})

function GetBookDetails() {

    const bookDetails = {};

    const authorsList = document.querySelectorAll('a[itemprop="author"]')

    const authorsArray = [];
 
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
    bookDetails.isbn = document.querySelector('span[itemprop="isbn"]').textContent.trim();
    bookDetails.title = document.querySelector('h1[itemprop="name"]').textContent.trim();
    bookDetails.description = document.querySelector('div[itemprop="description"]>div.card-body').textContent.trim().split("  ")[0];
    bookDetails.length = Number(document.querySelector('li[itemprop="datePublished"]').nextElementSibling.textContent.trim().split(":")[1].replace(',', '').trim());
    bookDetails.price = parseFloat(document.querySelector('span[itemprop="price"]').textContent.trim().split('\n')[0].trim().replace('$', ''));
    bookDetails.image = document.querySelector('a[title="Click to view full-sized"]').getAttribute('href');
    bookDetails.url = window.location.protocol + '//' + window.location.hostname + window.location.pathname;

    return bookDetails;
}