const fs = require('node:fs');
const path = require('node:path');

const webDirectory = process.env.TODO_WEB_DIR || path.join(__dirname, '..', '..', 'public');

function sendAsset(res, name, type) {
  const asset = fs.readFileSync(path.join(webDirectory, name));
  res.writeHead(200, {
    'Content-Type': type + '; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(asset);
}

function handleShowBoard(req, res) {
  sendAsset(res, 'index.html', 'text/html');
}

function handleShowScript(req, res) {
  sendAsset(res, 'app.js', 'application/javascript');
}

function handleShowStyles(req, res) {
  sendAsset(res, 'styles.css', 'text/css');
}

module.exports = { handleShowBoard, handleShowScript, handleShowStyles };
