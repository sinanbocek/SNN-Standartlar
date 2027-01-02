// Ekran dili denetçisinin proje profili. Hangi proje olduğu git'ten bulunur: çalışma ağacının
// klasör adı (worktree adı) proje adı değildir.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const PROFILES = path.join(__dirname, 'data', 'ui-voice-profiles.json');
const FAMILY = path.join(__dirname, 'data', 'family-projects.json');
const LOCAL_FILE = '.snn-ekran-dili.json';
const DEFAULTS = { address: null, terms: [], protected: [], exclude: [], ownChecker: false };

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));

// SAF: origin adresi ve ana klasör adından proje adı. Origin önce gelir: klasör adı değiştirilebilir.
function projectName({ originUrl, mainDir }, family = []) {
  const slug = String(originUrl || '').replace(/\.git$/, '').replace(/\/+$/, '').split(/[/:]/).slice(-2).join('/').toLowerCase();
  const listed = family.find((p) => p.repo.toLowerCase() === slug);
  if (listed) return listed.dir;
  return mainDir ? path.basename(mainDir) : slug.split('/').pop() || '';
}

// SAF: aile profili + projenin kendi dosyası (alan alan, proje kazanır).
function mergeProfile(shared, local) {
  return { ...DEFAULTS, ...(shared || {}), ...(local || {}) };
}

const git = (dir, args) => {
  try {
    return execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};

// IO: çalışma ağacının kökü için profil.
function loadProfile(root) {
  const common = git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir']);
  const name = projectName(
    { originUrl: git(root, ['remote', 'get-url', 'origin']), mainDir: common ? path.dirname(common) : root },
    readJson(FAMILY).projects,
  );
  let local = null;
  const file = path.join(root, LOCAL_FILE);
  if (fs.existsSync(file)) {
    try {
      local = readJson(file);
    } catch (e) {
      process.stderr.write(`${LOCAL_FILE} okunamadı, aile profili kullanıldı: ${e.message}\n`);
    }
  }
  return { name, ...mergeProfile(readJson(PROFILES).profiles[name], local) };
}

module.exports = { projectName, mergeProfile, loadProfile, git, DEFAULTS, LOCAL_FILE };
