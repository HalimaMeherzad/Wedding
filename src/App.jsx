import React, { useEffect, useMemo, useState } from 'react';
import { Music2, MapPin, Heart, Menu, X, CheckCircle2, Clock3, Sparkles, CalendarDays, Users, Flower2, HandHeart, Utensils, PartyPopper } from 'lucide-react';

const WEDDING_DATE = '2026-12-18T17:00:00+04:30';
const YOUTUBE_VIDEO_ID = '19StO6rP_Q8'; // Maher Zain — For the Rest of My Life
const copy = {
 fa:{
  nav:['داستان ما','برنامه مراسم','مکان','پیام‌های عشق','پاسخ دعوت'],invite:'با افتخار شما را به عروسی‌مان دعوت می‌کنیم',date:'۱۸ دسامبر ۲۰۲۶ · کابل',
  hero:'با عشق، شما را به جشن آغاز زندگی مشترک‌مان دعوت می‌کنیم.',discover:'داستان ما را ببینید',storyK:'A LOVE STORY',storyTitle:'داستان ما',
  storyLead:'دو قلب، یک مسیر و فصلی تازه از زندگی؛ خوشحال می‌شویم این لحظه زیبا را با ما شریک شوید.',together:'با هم، برای همیشه',
  story:'هر داستان زیبایی با یک لحظه آغاز می‌شود. ما آماده‌ایم فصل تازه‌ای را با عشق، احترام و امید آغاز کنیم. حضور شما این روز را برای ما به‌یادماندنی‌تر می‌سازد.',
  count:'تا روز عروسی',countSub:'لحظه‌شماری برای دیدار شما',countUnits:['روز','ساعت','دقیقه','ثانیه'],schedule:'برنامه مراسم',scheduleSub:'برای همراهی در لحظه‌های ویژه این روز',
  events:['پذیرایی مهمانان','شب خینه','مراسم نکاح','صرف طعام','پایان جشن'],venue:'Almas Continental',venueText:'کابل، افغانستان · تالار مجلل عروسی' ,
  map:'مسیریابی در گوگل مپس',moments:'مودت و رحمت؛ زیباترین   پیوند',momentsLead:'زندگی مشترک با مهربانی، احترام و آرامش معنا پیدا می‌کند.',
  quran:'«و از نشانه‌های او این است که برای شما از جنس خودتان همسرانی آفرید تا در کنار آنان آرامش یابید و میان شما مودت و رحمت قرار داد.»',
  quranRef:'قرآن کریم، سوره روم، آیه ۲۱',
  hadith:'«بهترین شما کسی است که برای خانواده‌اش بهترین باشد؛ و من بهترین شما برای خانواده‌ام هستم.»',
  hadithRef:'پیامبر اکرم ﷺ · جامع ترمذی، حدیث ۳۸۹۵',
  rsvp:'حضور شما برای ما ارزشمند است',rsvpSub:'لطفاً فورم زیر را تکمیل کنید تا از حضور شما آگاه شویم.',
  name:'نام و نام خانوادگی',phone:'شماره تماس',attendance:'آیا در مراسم شرکت می‌کنید؟',yes:'با خوشحالی می‌آیم',no:'متأسفانه نمی‌توانم بیایم',
  guests:'تعداد مهمانان',message:'پیام یا تبریکی شما (اختیاری)',send:'ارسال پاسخ',sending:'در حال ارسال…',
  success:'سپاس! پاسخ شما با موفقیت ثبت شد.',error:'ارسال پاسخ ناموفق بود. لطفاً دوباره کوشش کنید.',
  contact:'با مهر و سپاس',contactText:'برای پرسش‌های مربوط به مراسم، لطفاً با برگزارکننده تماس بگیرید.',
  music:'پخش آهنگ ما',pause:'توقف آهنگ',footer:'یک آغاز، هزاران خاطره',mapNote:'برای دیدن موقعیت تالار روی نقشه کلیک کنید.'
 },
 ps:{
  nav:['زموږ کیسه','د مراسمو مهالوېش','ځای','د مینې پیغامونه','د ګډون ځواب'],invite:'تاسو زموږ د واده مراسمو ته رابلل شوي یاست',date:'۱۸ دسمبر ۲۰۲۶ · کابل',
  hero:'په مینه، تاسو زموږ د ګډ ژوند د پیل جشن ته رابولو.',discover:'زموږ کیسه وګورئ',storyK:'A LOVE STORY',storyTitle:'زموږ کیسه',
  storyLead:'دوه زړونه، یوه لار او د ژوند نوی فصل؛ خوښ یو چې دا ښکلې شېبه له تاسو سره شریکه کړو.',together:'یوځای، د تل لپاره',
  story:'هره ښکلې کیسه له یوې شېبې پیلېږي. موږ چمتو یو چې د مینې، درناوي او هیلې نوی فصل پیل کړو. ستاسو شتون به دا ورځ زموږ لپاره لا نه هېریدونکې کړي.',
  count:'تر واده پورې',countSub:'ستاسو د لیدو شېبې شمېرو',countUnits:['ورځې','ساعتونه','دقیقې','ثانیې'],schedule:'د مراسمو مهالوېش',scheduleSub:'د دې ځانګړې ورځې د شېبو لپاره',
  events:['د مېلمنو هرکلی','د نکریزو شپه','د نکاح مراسم','ډوډۍ خوړل','د جشن پای'],venue:'Almas Continental',venueText:'الماس کانټیننټل، کابل، افغانستان',
  map:'په ګوګل نقشه کې لارښوونې',moments:'مینه او رحمت؛ تر ټولو ښکلی تړون',momentsLead:'ګډ ژوند په مهربانۍ، درناوي او ارامښت ښکلی کېږي.',
  quran:'«او د هغه له نښو څخه دا ده چې ستاسو لپاره یې ستاسو له جنس څخه جوړې جوړې پیدا کړې، څو ورسره ارام ومومئ، او ستاسو ترمنځ یې مینه او رحمت پیدا کړل.»',
  quranRef:'قرآن کریم، د روم سورت، ۲۱ آیت',
  hadith:'«په تاسو کې غوره هغه څوک دی چې له خپلې کورنۍ سره غوره چلند کوي؛ او زه له خپلې کورنۍ سره ستاسو تر ټولو غوره چلند کوونکی یم.»',
  hadithRef:'رسول الله ﷺ · جامع ترمذي، ۳۸۹۵ حدیث',
  rsvp:'ستاسو ګډون زموږ لپاره ارزښت لري',rsvpSub:'مهرباني وکړئ لاندې فورمه ډکه کړئ او خپل ګډون تایید کړئ.',
  name:'بشپړ نوم',phone:'د اړیکې شمېره',attendance:'ایا ګډون کوئ؟',yes:'هو، په خوښۍ راځم',no:'بښنه غواړم، نه شم راتلای',
  guests:'د مېلمنو شمېر',message:'ستاسو پیغام یا مبارکي (اختیاري)',send:'ځواب ولېږئ',sending:'لېږل کېږي…',
  success:'مننه! ستاسو ځواب په بریالیتوب ثبت شو.',error:'ځواب ونه لېږل شو. مهرباني وکړئ بیا هڅه وکړئ.',
  contact:'په مینه او مننه',contactText:'د مراسمو په اړه د پوښتنو لپاره له تنظیموونکي سره اړیکه ونیسئ.',
  music:'زموږ سندره غږول',pause:'سندره ودرول',footer:'یو پیل، زرګونه خاطرې',mapNote:'د تالار موقعیت په نقشه کې وګورئ.'
 },
 en:{
  nav:['Our Story','Schedule','Venue','Words of Love','RSVP'],invite:'YOU ARE INVITED TO OUR WEDDING',date:'18 DECEMBER 2026 · KABUL',
  hero:'With love, we invite you to celebrate the beginning of our life together.',discover:'DISCOVER OUR STORY',storyK:'A LOVE STORY',storyTitle:'Our Story',
  storyLead:'Two hearts, one path, and a beautiful new chapter. We would love to share this special moment with you.',together:'Together, forever',
  story:'Every beautiful story begins with a moment. We are ready to begin a new chapter filled with love, respect, and hope. Your presence will make this day even more memorable.',
  count:'Counting down to our day',countSub:'We cannot wait to celebrate with you',countUnits:['DAYS','HOURS','MINUTES','SECONDS'],schedule:'Wedding Schedule',scheduleSub:'A few special moments throughout the day',
  events:['Guest Reception','Henna Night','Nikah Ceremony','Dinner','End of Celebration'],venue:'Almas Continental',venueText:'Kabul, Afghanistan · Wedding Reception Hall',
  map:'GET DIRECTIONS ON GOOGLE MAPS',moments:'Love & Mercy: The Beautiful Bond',momentsLead:'A marriage flourishes through kindness, respect, and tranquility.',
  quran:'“And among His signs is that He created for you spouses from among yourselves so that you may find comfort in them; and He has placed between you affection and mercy.”',
  quranRef:'The Holy Quran, Surah Ar-Rum 30:21',
  hadith:'“The best of you are those who are best to their families, and I am the best of you to my family.”',
  hadithRef:'Prophet Muhammad ﷺ · Jamiʿ at-Tirmidhi 3895',
  rsvp:'Your presence means the world to us',rsvpSub:'Please complete the form below to let us know if you can join us.',
  name:'Full name',phone:'Phone number',attendance:'Will you attend?',yes:'Joyfully accepts',no:'Regretfully declines',
  guests:'Number of guests',message:'Your wishes or message (optional)',send:'SEND RSVP',sending:'SENDING…',
  success:'Thank you! Your RSVP has been received.',error:'Could not submit your RSVP. Please try again.',
  contact:'With love & gratitude',contactText:'For questions about the celebration, please contact the wedding organizer.',
  music:'Play our song',pause:'Pause song',footer:'One beginning, a thousand memories',mapNote:'Open the map to see the wedding venue.'
 }
};

function useReveal(){
 useEffect(()=>{
  const nodes=document.querySelectorAll('.reveal');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  nodes.forEach(node=>observer.observe(node));
  return()=>observer.disconnect();
 },[]);
}

export default function App(){
 const [lang,setLang]=useState('en');
 const [menu,setMenu]=useState(false),[toast,setToast]=useState(''),[sending,setSending]=useState(false),[playing,setPlaying]=useState(false);
 const [now,setNow]=useState(Date.now()); const t=copy[lang]; const rtl=lang!=='en';
 useReveal();
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?'rtl':'ltr';document.body.lang=lang;localStorage.setItem('weddingLang',lang)},[lang,rtl]);
 useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
 const countdown=useMemo(()=>{const diff=Math.max(0,new Date(WEDDING_DATE).getTime()-now);return [
  Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60
 ]},[now]);
 const navIds=['story','schedule','venue','moments','rsvp'];
 const [playerReady,setPlayerReady]=useState(false);
 useEffect(()=>{
  if(YOUTUBE_VIDEO_ID.startsWith('REPLACE_'))return;
  const createPlayer=()=>{
   if(!window.YT?.Player)return;
   if(window.weddingPlayer)return;
   window.weddingPlayer=new window.YT.Player('youtube-player',{
    videoId:YOUTUBE_VIDEO_ID,
    playerVars:{autoplay:1,controls:0,playsinline:1,rel:0,loop:1,playlist:YOUTUBE_VIDEO_ID},
    events:{
     onReady:e=>{
      e.target.setVolume(75);
      e.target.unMute();
      e.target.playVideo();
      setPlayerReady(true);
     },
     onStateChange:e=>{
      if(e.data===1)setPlaying(true);
      if(e.data===2||e.data===0)setPlaying(false);
     }
    }
   });
  };
  if(window.YT?.Player){createPlayer();return}
  if(!document.querySelector('script[data-youtube-api]')){
   const tag=document.createElement('script');
   tag.dataset.youtubeApi='true';
   tag.src='https://www.youtube.com/iframe_api';
   document.body.appendChild(tag);
  }
  const previous=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=()=>{previous?.();createPlayer()};
  return ()=>{};
 },[]);
 function toggleMusic(){if(YOUTUBE_VIDEO_ID.startsWith('REPLACE_')){setToast('لینک رسمی آهنگ را بفرست تا پخش مستقیم را فعال کنم.');return}
  if(playing){window.weddingPlayer?.pauseVideo?.();setPlaying(false)}
  else{window.weddingPlayer?.unMute?.();window.weddingPlayer?.setVolume?.(75);window.weddingPlayer?.playVideo?.()}
 }
 async function submit(e){
  e.preventDefault();setSending(true);
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  try{
   const response=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const result=await response.json();if(!response.ok)throw new Error(result.message||'Request failed');
   e.currentTarget.reset();setToast(t.success);
  }catch(err){setToast(t.error+' ('+err.message+')')}
  finally{setSending(false);setTimeout(()=>setToast(''),5000)}
 }
 return <div className={'app lang-'+lang} lang={lang}>
  <header className="topbar"><div className="wrap nav"><a className="brand" href="#top">Rafi <i>&</i> Halima</a>
   <nav className={menu?'navlinks open':'navlinks'}>{t.nav.map((label,i)=><a key={label} href={'#'+navIds[i]} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
   <div className="navtools"><select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)}><option value="fa">دری</option><option value="ps">پښتو</option><option value="en">EN</option></select>
    <button className={'music '+(playing?'playing':'')} onClick={toggleMusic} aria-label={playing?t.pause:t.music} title={playing?t.pause:t.music}><Music2 size={16}/>{playing?t.pause:t.music}</button><button className="menuBtn" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   </div></div></header>
  <div id="youtube-player" className="hiddenPlayer"/>
  <main>
   <section className="hero" id="top">
    <video className="heroVideo" autoPlay muted loop playsInline preload="metadata" poster="/images/royal-swans.png" aria-hidden="true">
     <source src="/videos/royal-swans-hero.mp4" type="video/mp4"/>
    </video>
    <div className="heroShade" aria-hidden="true"/>
    <div className="heroInner">
     <p className="eyebrow">{t.invite}</p>
     <h1 dir="ltr" lang="en">Rafi <span>&amp;</span> Halima</h1>
    
     <p className="heroDate">{t.date}</p>
     <p className="heroSub">{t.hero}</p>
     <a className="outlineBtn" href="#story">{t.discover}</a>
    </div>
   </section>
   <section className="section" id="story"><div className="wrap"><div className="sectionHead reveal"><p className="kicker">{t.storyK}</p><h2>{t.storyTitle}</h2><p>{t.storyLead}</p></div><div className="storyGrid"><div className="storyPhoto reveal" role="img" aria-label="Bride in an ivory veil and groom seen from behind at sunset"/><div className="storyCopy reveal"><h3>{t.together}</h3><p>{t.story}</p><blockquote>“A beautiful beginning to forever.”</blockquote></div></div></div></section>
   <section className="countdown"><div className="countInner reveal"><p className="kicker">SAVE THE DATE</p><h2>{t.count}</h2><div className="timer">{countdown.map((v,i)=><div className={'timebox timebox'+i} key={i}><strong>{String(v).padStart(i===0?3:2,'0')}</strong><span>{t.countUnits[i]}</span></div>)}</div><div className="countDate"><CalendarDays size={17}/> 18 · 12 · 2026</div></div></section>
   <section className="section" id="schedule"><div className="wrap"><div className="sectionHead reveal"><p className="kicker">THE CELEBRATION</p><h2>{t.schedule}</h2><p>{t.scheduleSub}</p></div><div className="schedule">{t.events.map((event,i)=>{const icons=[Users,Flower2,HandHeart,Utensils,PartyPopper];const EventIcon=icons[i];return <article className="event reveal" style={{'--delay':`${i*85}ms`}} key={i}><EventIcon/><b>{String(i+1).padStart(2,'0')}</b><span>{event}</span><i className="eventLine"/></article>})}</div></div></section>
   <section className="section venue" id="venue"><div className="venueBackdrop"/><div className="venueOverlay"/><div className="wrap venueContent"><div className="venueCopy reveal"><p className="kicker">THE WEDDING VENUE</p><h2>{t.venue}</h2><p>{t.venueText}</p><p className="venueAddress">Almas Continental · Kabul, Afghanistan</p><a className="mapTextLink" href="https://www.google.com/maps/search/?api=1&query=Almas+Continental%2C+Kabul%2C+Afghanistan" target="_blank" rel="noreferrer"><MapPin size={17}/>{t.map}</a></div></div></section>
   <section className="section moments" id="moments"><div className="wrap"><div className="sectionHead reveal"><p className="kicker">WORDS OF LOVE</p><h2>{t.moments}</h2><p>{t.momentsLead}</p></div><div className="wisdomGrid"><article className="wisdomCard reveal"><span className="wisdomIcon"><Heart/></span><p>{t.quran}</p><b>{t.quranRef}</b></article><article className="wisdomCard reveal"><span className="wisdomIcon"><Sparkles/></span><p>{t.hadith}</p><b>{t.hadithRef}</b></article></div></div></section>
   <section className="section rsvp" id="rsvp"><div className="wrap"><div className="sectionHead reveal"><p className="kicker">KINDLY RESPOND</p><h2>{t.rsvp}</h2><p>{t.rsvpSub}</p></div><form className="rsvpForm reveal" onSubmit={submit}>
    <label className="formField"><span>{t.name}</span><input name="name" required maxLength="120" placeholder={t.name}/></label>
    <label className="formField"><span>{t.phone}</span><input name="phone" maxLength="40" placeholder={t.phone}/></label>
    <label className="formField"><span>{t.attendance}</span><select name="attendance"><option value="yes">{t.yes}</option><option value="no">{t.no}</option></select></label>
    <label className="formField"><span>{t.guests}</span><select name="guests"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label>
    <label className="formField formMessage"><span>{t.message}</span><textarea name="message" maxLength="1000" placeholder={t.message}/></label>
    <button type="submit" disabled={sending}>{sending?t.sending:t.send}</button>
   </form></div></section>
   <section className="section contact"><div className="wrap reveal"><p className="kicker">WITH LOVE</p><h2>{t.contact}</h2><p>{t.contactText}</p><div className="seal">with love ♡</div><p className="signature">Rafi <span>&</span> Halima</p></div></section>
  </main><footer>RAFI & HALIMA <span>·</span> {t.footer}</footer>{toast&&<div className="toast" role="status"><CheckCircle2 size={17}/>{toast}</div>}
 </div>
}
