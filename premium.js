// Premium codes for XEN GAMES. Each code gives one stretch of premium time and works only once.
const fs = require('fs');
const crypto = require('crypto');

// Letters and digits without the easily confused ones (0, O, 1, I, L)
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const DURATIONS = { 1: '1 day', 7: '1 week', 30: '1 month', 180: '6 months', 365: '1 year' };

function normalize(code) {
  return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}
function format(code) {
  return code.slice(0, 4) + '-' + code.slice(4);
}

function createPremiumStore(file) {
  let data = { codes: {} };
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { data = { codes: {} }; }
  if (!data.codes) data.codes = {};
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { fs.writeFileSync(file, JSON.stringify(data)); }
      catch (e) { console.error('Could not save premium codes:', e.message); }
    }, 500);
  }
  function newCode() {
    let c = '';
    const bytes = crypto.randomBytes(8);
    for (let i = 0; i < 8; i++) c += ALPHABET[bytes[i] % ALPHABET.length];
    return c;
  }
  return {
    durations: DURATIONS,
    create(days) {
      days = Math.floor(Number(days));
      if (!DURATIONS[days]) return { ok: false, error: 'Pick 1, 7, 30, 180 or 365 days' };
      let code;
      do { code = newCode(); } while (data.codes[code]);
      data.codes[code] = { days, created: Date.now(), used: false, usedAt: null };
      save();
      return { ok: true, code: format(code), days, label: DURATIONS[days] };
    },
    redeem(input) {
      const code = normalize(input);
      const rec = data.codes[code];
      if (!rec) return { ok: false, error: 'That code isn’t right.' };
      if (rec.used) return { ok: false, error: 'That code was already used.' };
      rec.used = true;
      rec.usedAt = Date.now();
      save();
      return { ok: true, days: rec.days, label: DURATIONS[rec.days] };
    },
    list() {
      return Object.keys(data.codes)
        .map(code => ({ code: format(code), days: data.codes[code].days, label: DURATIONS[data.codes[code].days] || data.codes[code].days + ' days', created: data.codes[code].created, used: data.codes[code].used, usedAt: data.codes[code].usedAt }))
        .sort((a, b) => b.created - a.created);
    },
    remove(input) {
      const code = normalize(input);
      const rec = data.codes[code];
      if (!rec) return { ok: false, error: 'Code not found.' };
      if (rec.used) return { ok: false, error: 'Used codes can’t be deleted.' };
      delete data.codes[code];
      save();
      return { ok: true };
    }
  };
}

module.exports = { createPremiumStore, DURATIONS };
