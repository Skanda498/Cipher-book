const localtunnel = require('localtunnel');

(async () => {
  // Start the tunnel on your local server port
  const tunnel = await localtunnel({ port: 3000, subdomain: 'cipher-ebook' });

  console.log('Cipher-eBook is now publicly available!');
  console.log('Your public URL is:', tunnel.url);

  // Log each incoming request
  tunnel.on('request', (info) => {
    console.log('Incoming request:', info);
  });

  // Keep the tunnel alive
  process.on('SIGINT', async () => {
    console.log('\nClosing tunnel...');
    await tunnel.close();
    process.exit();
  });
})();
