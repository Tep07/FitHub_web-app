const fs = require('fs');
const path = require('path');

const WORDS_FILE = path.join(__dirname, '../utils/profanity-words.json');

function loadProfanityWords() {
  try {
    const raw = fs.readFileSync(WORDS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (error) {
    console.warn('Profanity word list could not be loaded:', error.message);
    return [];
  }
}

const PROFANITY_WORDS = loadProfanityWords();

function filterProfanity(reviewText) {
  if (typeof reviewText !== 'string' || !reviewText.trim()) {
    return reviewText;
  }

  let cleaned = reviewText;
  PROFANITY_WORDS.forEach((word) => {
    if (!word) return;
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedWord}\\b`, 'gi');
    cleaned = cleaned.replace(regex, (match) => '*'.repeat(match.length));
  });

  return cleaned;
}

module.exports = { filterProfanity, PROFANITY_WORDS };
