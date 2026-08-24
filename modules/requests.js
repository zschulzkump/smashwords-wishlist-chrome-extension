const BASE_URL = 'http://192.168.1.143/api/';


async function create(data = {}, path = 'books/') {
    const response = await fetch(BASE_URL + path, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data) 
      
    });

    return response.json(); 
}

async function read(id = '', path = 'books/') {
    const response = await fetch(BASE_URL + path + id, {
      method: 'GET',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json'
      },
    });

    return response.json(); 
}

async function update(id, path = 'books/') {
    const response = await fetch(BASE_URL + path + id, {
      method: 'PUT',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json'
      },
    });

    return response.json(); 
}

async function destroy(id, path = 'books/') {
    const response = await fetch(BASE_URL + path + id, {
      method: 'DELETE',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json'
      },
    });

    return response.status; 
}

async function search(params = null, path = 'books/search/') {
    const query = (params !== null) ? ('?' + new URLSearchParams(params)) : '';
    path = (path !== null && path !== 'books/search/') ? path : 'books/search/';
    const response = await fetch(BASE_URL + path + query, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json'
        },
        
    });
    return response.json();  
}

async function check(url, path = 'books/search/') {
    const query = ('?' + new URLSearchParams({url:url}));
    const response = await fetch(BASE_URL + path + query, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json'
        },
        
    });
    let exists = await response.json().then(data => {
        return (data.results.length > 0)
    });
    return exists;
}

async function pagination(url) {
    const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json'
        },
        
    });
    return response.json();
}

export { create, read, update, destroy, search, check, pagination };