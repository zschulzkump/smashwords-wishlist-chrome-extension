const BOOK_FEED_SELECTOR = '.books.feed';
const BOOK_FEED_SAVE_BUTTON_SELECTOR = '#saveBook';

function Book(object) {
    const bookObj = {};
    bookObj.id = object.id;
    bookObj.title = object.title;
    bookObj.authors = createAuthor(object.authors);
    bookObj.cover = object.cover;
    bookObj.blurb = object.blurb;
    bookObj.price = object.price;
    bookObj.erotica = object.erotica;
    bookObj.url = object.url;
    bookObj.added_on = object.added_on;
    bookObj.createComponent = createBookCard;


    function createAuthor(object) {
        if (typeof object === 'object') {
            const authorsList = [];
            for (const author in object) {
                if (Object.hasOwnProperty.call(object, author)) {
                    const element = object[author];
                    const authorObj = {};
                    authorObj.id = element.id;
                    authorObj.name = element.name;
                    authorObj.profile = element.profile;
                    authorObj.added_on = element.added_on;
                    authorsList.push(authorObj);
                }
            }
            return authorsList;
        }
    }

    function createBookCard() {
        const bookCard = document.createElement('bw-book-card');
        const bookTitle = document.createElement('span');
        bookTitle.slot = "book_title_slot";
        bookTitle.className = "book_title";
        bookTitle.textContent = bookObj.title;
        const bookCover = document.createElement('img');
        bookCover.slot = "book_cover_slot";
        bookCover.className = "book_cover";
        bookCover.src = bookObj.cover;
        const bookBlurb = document.createElement('p');
        bookBlurb.slot = "book_blurb_slot";
        bookBlurb.className = "book_blurb";
        bookBlurb.textContent = bookObj.blurb;
        const bookPrice = document.createElement('span');
        bookPrice.slot = "book_price_slot";
        bookPrice.className = "book_price";
        bookPrice.textContent = "$" + bookObj.price;
    
        bookCard.appendChild(bookTitle);
        bookCard.appendChild(bookCover);
        bookCard.appendChild(bookBlurb);
        bookCard.appendChild(bookPrice);
    
        bookObj.authors.forEach((author, i) => {
            const bookAuthor = document.createElement('a');
            bookAuthor.slot = "book_author_slot";
            bookAuthor.className = "book_author";
            if (i === 0) bookAuthor.classList.add('primary');
            bookAuthor.textContent = author.name;
            bookAuthor.href = author.profile;
            bookAuthor.target = "_blank";
            bookCard.appendChild(bookAuthor);
        })
    
        bookCard.init(bookObj);
        
        return bookCard;
    }
    return bookObj;
}


export { Book }