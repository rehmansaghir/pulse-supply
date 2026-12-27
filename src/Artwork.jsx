import React, { useId } from 'react';
export default function Artwork({type='Headphones', className='', hero=false}) {
 const id = useId().replace(/:/g,'');
 const ref = name => 'url(#'+id+name+')';
 return <svg className={className} viewBox="0 0 320 250" role="img" aria-label={type+' illustration'} xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id={id+'metal'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0eaff"/><stop offset=".23" stopColor="#a995eb"/><stop offset=".53" stopColor="#7052b9"/><stop offset=".78" stopColor="#49327e"/><stop offset="1" stopColor="#211640"/></linearGradient>
 <linearGradient id={id+'dark'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#917bd0"/><stop offset=".35" stopColor="#493576"/><stop offset="1" stopColor="#201637"/></linearGradient>
 <linearGradient id={id+'light'} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fffaff"/><stop offset=".5" stopColor="#ded2ff"/><stop offset="1" stopColor="#9d86d6"/></linearGradient>
 <radialGradient id={id+'pad'}><stop stopColor="#211637"/><stop offset=".65" stopColor="#34234e"/><stop offset=".84" stopColor="#7960ac"/><stop offset="1" stopColor="#39265f"/></radialGradient>
 <filter id={id+'blur'} x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="8"/></filter>
 </defs>
 <ellipse cx="165" cy="219" rx="94" ry="12" fill="#251244" opacity=".24" filter={ref('blur')}/>
 {type==='Headphones' && <g transform="rotate(-13 160 125)">
 <path d="M65 139 C49 49 99 17 159 17 C229 17 268 67 255 141" fill="none" stroke={ref('dark')} strokeWidth="24" strokeLinecap="round"/>
 <path d="M65 133 C52 51 101 17 161 18 C220 18 262 63 253 133" fill="none" stroke={ref('metal')} strokeWidth="17" strokeLinecap="round"/>
 <path d="M70 94 C75 46 110 26 159 26 C205 26 239 50 249 92" fill="none" stroke="#c5b5f3" strokeOpacity=".65" strokeWidth="3"/>
 <path d="M70 99 C79 48 119 36 161 36 C204 36 238 55 246 100" fill="none" stroke={ref('pad')} strokeWidth="11" strokeLinecap="round"/>
 <path d="M64 112 L70 152 M254 110 L248 151" stroke={ref('metal')} strokeWidth="12" strokeLinecap="round"/>
 <g transform="rotate(-10 76 163)"><rect x="48" y="122" width="48" height="77" rx="23" fill={ref('metal')}/><rect x="67" y="125" width="35" height="72" rx="17" fill={ref('pad')}/><path d="M55 139 Q49 158 55 178" fill="none" stroke="#d4c6fa" strokeWidth="2" opacity=".7"/></g>
 <g transform="rotate(10 239 164)"><rect x="222" y="122" width="48" height="78" rx="23" fill={ref('metal')}/><rect x="213" y="125" width="35" height="72" rx="17" fill={ref('pad')}/><path d="M256 136 Q268 156 260 179" fill="none" stroke="#d4c6fa" strokeWidth="2" opacity=".7"/></g>
 </g>}
 {type==='Earbuds' && <g transform="rotate(-9 160 125)">
 <path d="M76 135 Q76 110 101 107 L220 107 Q245 110 245 135 L235 174 Q229 203 198 208 L120 208 Q89 201 84 175Z" fill={ref('metal')}/>
 <path d="M76 138 Q158 152 244 137" fill="none" stroke="#7257aa" strokeWidth="2"/>
 <path d="M85 115 Q87 91 110 88 L211 88 Q238 90 239 112 Q166 132 85 115Z" fill={ref('light')}/>
 <circle cx="161" cy="164" r="3" fill="#e9e1ff"/>
 {[112,205].map((x,i)=><g key={x} transform={'translate('+x+' '+(i?67:72)+') rotate('+(i?24:-24)+')'}><rect x="-9" y="1" width="18" height="43" rx="9" fill={ref('metal')}/><ellipse cy="-3" rx="20" ry="17" fill={ref('light')}/><ellipse cx={i?9:-9} cy="-5" rx="6" ry="8" fill={ref('dark')}/></g>)}
 </g>}
 {type==='Smartwatches' && <g transform="rotate(-17 160 125)">
 <rect x="129" y="12" width="62" height="221" rx="24" fill={ref('metal')}/>
 {[184,195,206,217].map(y=><circle key={y} cx="160" cy={y} r="3" fill="#44306c"/>)}
 <rect x="106" y="63" width="109" height="116" rx="29" fill={ref('metal')}/><rect x="113" y="70" width="95" height="102" rx="23" fill="#211737"/>
 <rect x="215" y="93" width="7" height="19" rx="3" fill={ref('dark')}/>
 <circle cx="160" cy="120" r="32" fill="none" stroke="#59448c" strokeWidth="6"/><path d="M160 88 A32 32 0 1 1 130 132" fill="none" stroke="#cdb2ff" strokeWidth="6" strokeLinecap="round"/>
 <path d="M160 100 V120 L175 130" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
 </g>}
 {type==='Speakers' && <g transform="rotate(-10 160 125)"><rect x="76" y="57" width="170" height="143" rx="39" fill={ref('metal')}/><rect x="86" y="65" width="150" height="125" rx="32" fill={ref('dark')}/>
 {Array.from({length:13},(_,r)=>Array.from({length:16},(_,c)=><circle key={r+'-'+c} cx={99+c*8} cy={79+r*8} r="1.5" fill="#b09ada" opacity=".6"/>))}
 <path d="M135 59 h12 m12 0 h12 m12 0 h12" stroke="#e8ddff" strokeWidth="3" strokeLinecap="round"/></g>}
 </svg>;
}
