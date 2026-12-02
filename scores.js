// Leaderboard storage for XEN GAMES. Keeps each player's best score per game.
const fs = require('fs');

const GAME_RE = /^[a-z0-9-]{1,40}$/;
const NAME_RE = /^[A-Za-z0-9 _.\-!]{1,16}$/;
const KEEP_PER_GAME = 100;
// Names are checked with letters only (lowercased, no spaces or symbols), so tricks like "F.U.C.K" are caught too
const BAD_WORDS = ['fuck', 'shit', 'bitch', 'cunt', 'nig', 'coc', 'dic', 'faggot', 'fagg', 'retard', 'asshole', 'dick'];
function isBadName(name) {
  const flat = name.toLowerCase().replace(/[^a-z]/g, '');
  return BAD_WORDS.some(w => flat.includes(w));
}

function createStore(file) {
  let data = {};
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { data = {}; }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { fs.writeFileSync(file, JSON.stringify(data)); }
      catch (e) { console.error('Could not save scores:', e.message); }
    }, 500);
  }
  return {
    submit(game, name, score) {
      if (typeof game !== 'string' || !GAME_RE.test(game)) return { ok: false, error: 'bad game id' };
      if (typeof name !== 'string') return { ok: false, error: 'bad name' };
      name = name.trim();
      if (!NAME_RE.test(name)) return { ok: false, error: 'bad name' };
      if (isBadName(name)) return { ok: false, error: 'name not allowed' };
      const s = Math.floor(Number(score));
      if (!Number.isFinite(s) || s < 0 || s > 1e9) return { ok: false, error: 'bad score' };
      const list = data[game] || (data[game] = []);
      const row = list.find(r => r.name.toLowerCase() === name.toLowerCase());
      if (row) { if (s > row.score) row.score = s; else return { ok: true, best: row.score }; }
      else list.push({ name, score: s });
      list.sort((a, b) => b.score - a.score);
      if (list.length > KEEP_PER_GAME) list.length = KEEP_PER_GAME;
      save();
      const best = list.find(r => r.name.toLowerCase() === name.toLowerCase());
      return { ok: true, best: best ? best.score : s };
    },
    remove(game, name) {
      const list = data[game];
      if (!list) return { ok: true, removed: 0 };
      const before = list.length;
      data[game] = list.filter(r => r.name.toLowerCase() !== String(name).toLowerCase());
      save();
      return { ok: true, removed: before - data[game].length };
    },
    clear(game) {
      const had = (data[game] || []).length;
      delete data[game];
      save();
      return { ok: true, removed: had };
    },
    top(game, n) {
      if (typeof game !== 'string' || !GAME_RE.test(game)) return [];
      return (data[game] || []).slice(0, n).map(r => ({ name: r.name, score: r.score }));
    }
  };
}

module.exports = { createStore };
