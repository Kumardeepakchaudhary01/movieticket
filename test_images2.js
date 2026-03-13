const urls = [
  'https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/c/c3/Pathaan_film_poster.jpg'
];
Promise.all(urls.map(u => fetch(u).then(r => console.log(r.status, u)).catch(e => console.log('error', u))));
