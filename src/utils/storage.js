// Small helpers for reading and writing LocalStorage.

// Read a value. If nothing is saved (or the data is broken), return the fallback.
export function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key); // returns null if the key doesn't exist
    if (saved === null) return fallback;
    return JSON.parse(saved); // text -> real JavaScript data
  } catch (error) {
    // JSON.parse throws if the text is damaged; we don't want the app to crash
    console.error("Could not read from LocalStorage:", error);
    return fallback;
  }
}

// Save a value. JSON.stringify turns data into text, since LocalStorage only stores text.
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Can fail if the storage is full or disabled (e.g. some private modes)
    console.error("Could not save to LocalStorage:", error);
  }
}
