importScripts("./stockfish-19-lite-single.js");

self.addEventListener("error", function (e) {
  self.postMessage("ERROR: " + e.message);
});

self.addEventListener("message", function (e) {
  // Pesan UCI diteruskan ke Stockfish melalui worker.
});
