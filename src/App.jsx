import React, { useMemo, useState } from 'react';
import { Search, Music2, UploadCloud, Play, Download, Menu, X } from 'lucide-react';
import { tracks, artists, news } from './data';

function App(){
 const [query,setQuery]=useState('');
 const [menu,setMenu]=useState(false);
 const [playing,setPlaying]=useState(null);
 const filtered=useMemo(()=>tracks.filter(t=>(t.title+' '+t.artist+' '+t.genre).toLowerCase().includes(query.toLowerCase())),[query]);
 return <div className="simple-site">
  <div className="simple-top">MUSIVE — YOUR HOME FOR ZAMBIAN MUSIC</div>
  <header className="simple-header">
   <a className="simple-logo" href="#"><Music2 size={25}/> musive<span>.</span></a>
   <button className="simple-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?'simple-nav show':'simple-nav'}>
    <a href="/">Home</a><a href="#music">Music</a><a href="#gospel">Gospel</a><a href="#videos">Videos</a><a href="#news">News</a><a href="#artists">Artists</a>
   </nav>
   <a className="simple-upload" href="#upload"><UploadCloud size={16}/> Upload Music</a>
  </header>
  <main className="simple-main">
   <div className="simple-page-title"><h1>Latest Zambian Music</h1><p>Download and discover the latest songs from your favourite artists.</p></div>
   <label className="simple-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search songs or artists..."/></label>
   <section id="music" className="simple-section"><h2>🎵 Latest Music</h2><div className="simple-list">{filtered.map((t,i)=><article className="simple-track" key={t.id}><img src={t.cover} alt=""/><div className="simple-track-info"><a href="#music" className="simple-track-title">{t.title}</a><span>{t.artist} · {t.genre}</span><small>{t.duration||''}</small></div><button aria-label="Play preview" onClick={()=>setPlaying(playing===t.id?null:t.id)} className="simple-play"><Play size={17} fill="currentColor"/></button><a className="simple-download" href="#upload" title="Download"><Download size={17}/></a></article>)}{filtered.length===0&&<p>No songs found. Try another search.</p>}</div><a className="simple-more" href="#music">See more music →</a></section>
   <section id="gospel" className="simple-section"><h2>🙏 Gospel Music</h2><p className="simple-muted">Discover gospel releases and uplifting music.</p><div className="simple-list">{tracks.filter(t=>t.genre?.toLowerCase().includes('gospel')).slice(0,4).map(t=><article className="simple-track" key={t.id}><img src={t.cover} alt=""/><div className="simple-track-info"><a href="#gospel" className="simple-track-title">{t.title}</a><span>{t.artist}</span></div><button className="simple-play" onClick={()=>setPlaying(playing===t.id?null:t.id)}><Play size={17} fill="currentColor"/></button></article>)}</div></section>
   <section id="artists" className="simple-section"><h2>🎤 Featured Artists</h2><div className="simple-artist-list">{artists.slice(0,6).map(a=><div className="simple-artist" key={a.name}><img src={a.image} alt=""/><span>{a.name}</span></div>)}</div></section>
   <section id="news" className="simple-section"><h2>📰 Music News</h2><div className="simple-news-list">{news.slice(0,5).map(n=><a href="#news" className="simple-news" key={n.title}><img src={n.image} alt=""/><span><b>{n.title}</b><small>{n.category} · {n.date}</small></span></a>)}</div></section>
   <section id="videos" className="simple-section"><h2>▶ Music Videos</h2><p className="simple-muted">Music videos will be featured here.</p></section>
   <section id="upload" className="simple-upload-box"><div><h2>Are you an artist?</h2><p>Submit your music to be featured on Musive.</p></div><a href="mailto:artists@musive.com?subject=Music%20submission">Upload your music →</a></section>
  </main>
  <footer className="simple-footer"><b>musive<span>.</span></b><p>Zambian music, all in one place.</p><nav><a href="#music">Music</a><a href="#artists">Artists</a><a href="#upload">Upload Music</a><a href="#news">Contact</a></nav><small>© 2026 Musive. All rights reserved.</small></footer>
 </div>
}
export default App;
