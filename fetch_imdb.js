const https = require('https');
const getImdbPoster = (id) => {
  return new Promise((resolve, reject) => {
    https.get('https://www.imdb.com/title/' + id + '/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/<meta property="og:image" content="([^"]+)"/);
        resolve(match ? match[1] : null);
      });
    }).on('error', reject);
  });
};
Promise.all(['tt15354916', 'tt12844910'].map(getImdbPoster)).then(console.log);
