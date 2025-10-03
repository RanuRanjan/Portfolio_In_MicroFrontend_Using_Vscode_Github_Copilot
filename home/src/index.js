// index.js
// Do not import React or your component here.
// Only defer to bootstrap to avoid eager React consumption.

import("./bootstrap").catch((e) => {
  console.error("Remote bootstrap load failed", e);
});
