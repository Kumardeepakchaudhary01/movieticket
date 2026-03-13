const urls = [
  'https://m.media-amazon.com/images/M/MV5BOWI5YTUxOWEtZmRiMC00YTkxLTgwNDktYzlhYWUyNDZiNDNlXkEyXkFqcGdeQXVyNTkzNDQ4ODc@._V1_FMjpg_UX1000_.jpg',
  'https://m.media-amazon.com/images/M/MV5BM2QzM2JiNTMtYjU4OS00ZWVkLTg4MzYtYmFkZjNhMzhjZjJmXkEyXkFqcGdeQXVyNTgwNzIyNzc@._V1_FMjpg_UX1000_.jpg',
  'https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_FMjpg_UX1000_.jpg'
];
Promise.all(urls.map(u => fetch(u).then(r => console.log(r.status, u)).catch(e => console.log('error', u))));
