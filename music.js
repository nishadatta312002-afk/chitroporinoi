// Owner-managed Vercel backend. Read-only for guests; no public write or upload route.
const defaults = require('../music-settings.json');
function getMusic(){
  const title = (process.env.WEDDING_MUSIC_TITLE || defaults.title || 'Wedding music').trim();
  const value = process.env.WEDDING_MUSIC_VOLUME ?? defaults.volume;
  const n = Number(value);
  const volume = Number.isFinite(n) ? Math.max(0, Math.min(1,n)) : 0.45;
  const candidate = (process.env.WEDDING_MUSIC_URL || defaults.file || '/WhatsApp Audio 2026-12-04 at 11.46.07 AM.mpeg').trim();
  let url = '/WhatsApp Audio 2026-12-04 at 11.46.07 AM.mpeg';
  if (/^\/assets\/[A-Za-z0-9._/-]+$/.test(candidate) && !candidate.includes('..')) url = candidate;
  else { try {const u = new URL(candidate); if(u.protocol==='https:' && !u.username && !u.password) url=u.href;}catch{} }
  return {title,volume,url};
}
module.exports = function(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET'&&req.method!=='HEAD'){res.setHeader('Allow','GET, HEAD');return res.status(405).end();}
  const music=getMusic();
  if(req.query?.config==='1')return res.status(200).json({backend:true,title:music.title,volume:music.volume});
  res.setHeader('Location',music.url);return res.status(307).end();
};
