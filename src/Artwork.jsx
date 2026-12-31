import React from 'react';

export function ProjectArt({type}) {
  const id='art-'+type;
  return <svg className="project-art" viewBox="0 0 400 220" role="img" aria-label={type==='map'?'Illustrated GPS tree mapping globe':type==='jarvis'?'Illustrated AI core':'Illustrated e-commerce product display'}>
    <defs>
      <radialGradient id={id+'bg'} cx="52%" cy="53%" r="68%"><stop stopColor={type==='map'?'#205a4b':type==='jarvis'?'#254d70':'#633d36'}/><stop offset="1" stopColor="#0b151f"/></radialGradient>
      <radialGradient id={id+'orb'} cx="32%" cy="24%" r="80%"><stop stopColor={type==='map'?'#6bcbb0':type==='jarvis'?'#97dcff':'#f2bd79'}/><stop offset=".5" stopColor={type==='map'?'#267e69':type==='jarvis'?'#2776a8':'#b67047'}/><stop offset="1" stopColor="#12212e"/></radialGradient>
      <pattern id={id+'grid'} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#b9d3e8" strokeOpacity=".09" strokeWidth="1"/></pattern>
      <clipPath id={id+'clip'}><circle cx="200" cy="110" r="69"/></clipPath>
    </defs>
    <rect width="400" height="220" fill={'url(#'+id+'bg)'}/>
    <rect width="400" height="220" fill={'url(#'+id+'grid)'}/>
    <g fill="none" stroke="#a6c7d5" strokeOpacity=".22">
      <path d="M18 36V18h18M364 18h18v18M18 184v18h18M364 202h18v-18"/>
      <path d="M25 110h30m290 0h30M200 12v13m0 170v13" strokeDasharray="3 4"/>
    </g>
    {type==='map' && <>
      <ellipse cx="200" cy="174" rx="85" ry="12" fill="#071712" opacity=".6"/>
      <circle cx="200" cy="110" r="70" fill={'url(#'+id+'orb)'} stroke="#76d7ba" strokeOpacity=".65"/>
      <g clipPath={'url(#'+id+'clip)'} fill="none" stroke="#a2e8c7" strokeOpacity=".35">
        {[20,40,60].map(r=><ellipse key={r} cx="200" cy="110" rx={r} ry="69"/>)}
        {[-48,-24,0,24,48].map(y=><ellipse key={y} cx="200" cy={110+y} rx="74" ry="12"/>)}
      </g>
      <g fill="#75e9af" stroke="#163f33" strokeWidth="1.3">
        {[[164,76],[207,59],[232,95],[178,123],[218,145]].map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}><path d="M0 9l-5-8a6 6 0 1 1 10 0z"/><circle cy="-2" r="2" fill="#164b3a"/></g>)}
      </g>
      <ellipse cx="200" cy="110" rx="98" ry="30" transform="rotate(-19 200 110)" fill="none" stroke="#82d7ad" strokeOpacity=".55"/>
    </>}
    {type==='jarvis' && <>
      <circle cx="200" cy="110" r="63" fill={'url(#'+id+'orb)'} stroke="#80d8ff"/>
      <g fill="none" stroke="#a0dfff" strokeOpacity=".62">
        {[0,30,60,90,120,150].map(a=><ellipse key={a} cx="200" cy="110" rx="63" ry="23" transform={'rotate('+a+' 200 110)'}/>)}
      </g>
      <g fill="none" stroke="#7ec9ef"><ellipse cx="200" cy="110" rx="91" ry="38" transform="rotate(-23 200 110)" strokeOpacity=".7"/><circle cx="200" cy="110" r="78" strokeDasharray="2 7" strokeOpacity=".7"/></g>
      <circle cx="269" cy="81" r="3" fill="#d0f4ff"/><circle cx="139" cy="140" r="3" fill="#d0f4ff"/>
    </>}
    {type==='store' && <>
      <g transform="translate(140 53) rotate(-9 60 60)">
        <path d="M12 37L69 15l46 21-57 25z" fill="#f6c889"/>
        <path d="M12 37l46 24v61l-46-25z" fill="#a75c39"/>
        <path d="M58 61l57-25v59l-57 27z" fill="#d88e53"/>
        <path d="M38 27l46 23v62l11-5V45L50 22z" fill="#f4d29c" opacity=".85"/>
      </g>
      <g transform="translate(229 116) rotate(13)"><rect width="40" height="47" rx="4" fill="#e1a56c"/><path d="M7 9h26M7 15h19M7 21h23" stroke="#8b4b35" strokeWidth="2"/></g>
      <ellipse cx="200" cy="179" rx="87" ry="9" fill="#22140e" opacity=".55"/>
    </>}
    <g fill="#c0d4df" fontFamily="monospace" fontSize="8" opacity=".7"><text x="25" y="31">FIG. {type==='map'?'01':type==='jarvis'?'02':'03'}</text><text x="25" y="193">RESEARCH ARCHIVE</text></g>
  </svg>;
}

export function RockyArt() {
  return <svg className="rocky-art" viewBox="0 0 150 125" aria-hidden="true">
    <defs>
      <linearGradient id="rockface" x1="0" x2=".8" y1="0" y2="1"><stop stopColor="#d7b68b"/><stop offset=".5" stopColor="#9a7658"/><stop offset="1" stopColor="#584335"/></linearGradient>
      <linearGradient id="rocklimb" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#c6a47e"/><stop offset="1" stopColor="#624737"/></linearGradient>
    </defs>
    <ellipse cx="75" cy="111" rx="48" ry="7" fill="#070a0d" opacity=".35"/>
    <g className="rock-limbs" stroke="#4a352c" strokeWidth="2" strokeLinejoin="round">
      <path d="M54 55L31 40 14 46 8 60 15 64 23 53 32 52 46 68z" fill="url(#rocklimb)"/>
      <path d="M96 53l24-14 18 8 5 15-8 3-8-11-10-2-14 17z" fill="url(#rocklimb)"/>
      <path d="M48 69L28 75 19 94 23 105 31 103 31 94 40 86 57 84z" fill="url(#rocklimb)"/>
      <path d="M98 69l22 9 9 18-4 10-9-3 1-9-11-8-16-3z" fill="url(#rocklimb)"/>
      <path d="M67 78l-6 17 7 18 12 4 5-6-10-8 1-16 6-10z" fill="url(#rocklimb)"/>
      <g fill="#d3ad80" strokeWidth="1"><path d="M14 46l9 7 9-1-1-12z"/><path d="M120 39l-3 13 10 2 11-7z"/><path d="M28 75l12 11-9 8-12 0z"/><path d="M120 78l-14 8 11 8 12 2z"/><path d="M61 95l14 8 5 14-12-4z"/></g>
    </g>
    <g className="rock-body" stroke="#584032" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M42 54l10-21 19-10 22 5 15 17 3 21-14 17-23 7-25-10-9-15z" fill="url(#rockface)"/>
      <path d="M52 33l19-10 22 5-13 13-23 5z" fill="#c9a47a"/>
      <path d="M42 54l10-21 5 13-7 17z" fill="#ac8968"/>
      <path d="M57 46l23-5 13-13 15 17-18 9-17 1z" fill="#b38a63"/>
      <path d="M50 63l7-17 16 9 17-1 7 18-24 9z" fill="#997251"/>
      <path d="M90 54l18-9 3 21-14 17-7-10z" fill="#71503b"/>
      <path d="M49 80l-9-15 10-2 23 18 1 9z" fill="#77523d"/>
      <path d="M57 51l9 2-5 5m19-13 7 4m-19 16 9 5 8-2m-27 6 8 4m27-13 6-5" fill="none" stroke="#d5ab7c" strokeOpacity=".65" strokeWidth="1.3"/>
    </g>
  </svg>;
}
