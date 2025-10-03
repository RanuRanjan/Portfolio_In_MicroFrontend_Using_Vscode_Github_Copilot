// src/index.js
// ⚠️ DO NOT import React, ReactDOM, or App here
// This file only lazy-loads bootstrap so federation can initialize first.

import("./bootstrap").catch((err) => {
  console.error("❌ Host bootstrap failed:", err);
});
