// @ts-nocheck
const ink='#252139',pink='#ff8fab',purple='#9365fa',gold='#ffcf48'
export const colors=['#ffa34d','#80dfb2','#fd90b9','#8acaff','#cc9cff','#ffda56']
export function Buddy({av:[c,f,h]}){
return <svg viewBox="0 0 300 264" fill={colors[c]} stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
<ellipse cx="149" cy="246" rx="84" ry="9" stroke="none" fill="#342278" opacity=".16"/>
<path d="M116 185l-9 39m68-40 13 35M78 150Q38 154 35 116M217 155q30 8 46-18" fill="none" strokeWidth="10"/>
<path fill="white" d="M41 132c-17 4-36-13-28-19q4-3 12 4-14-25-4-26 5-1 11 15-2-25 7-21 6 1 4 22 9-14 14-8 5 7-8 24ZM251 146q-11-10-4-26 5-7 10 4 5-22 12-17 5 2 0 18 14-18 19-10 3 5-12 18 18-5 17 2-1 10-29 15Z"/>
<path fill={purple} d="M118 220Q93 197 73 227q-10 20 44 12ZM177 218q27-25 47 3 14 16-41 18Z"/>
<path stroke="white" strokeWidth="5" d="M77 232l35 1m76-2 34-5"/>
<g transform="rotate(-6 150 140)">
<path d="M150 52C95 52 64 101 61 158Q57 214 148 211T239 160C236 97 201 52 150 52Z"/>
<path d="M71 174Q100 209 183 194Q220 189 232 167Q230 206 151 206Q83 207 71 174" stroke="none" fill="#933319" opacity=".16"/>
{[100,201].map(x=><ellipse key={x} cx={x} cy="155" rx="14" ry="8" fill="#ff726a" stroke="none"/>)}
{f===1?<path d="M91 118h119l-10 29h-36l-11-22-10 22h-40Z" fill={ink}/>:f===2?<path d="M105 119l22 11-22 10m92-21-22 11 22 10" fill="none"/>:[123,177].map(x=><g key={x}><ellipse cx={x} cy="126" rx={f===3?21:15} ry="21" fill="white"/><ellipse cx={x+(f===4?-5:4)} cy="128" rx="7" ry="12" fill={ink} stroke="none"/></g>)}
{f===5?<ellipse cx="150" cy="163" rx="12" ry="15" fill={ink}/>:f===4?<path d="M126 161q24 22 48-1" fill="none"/>:<><path d="M128 154q22 6 44 0-2 29-22 28-20 0-22-28" fill={ink}/><path d="M136 172q14-11 28 0-13 16-28 0" fill={pink} stroke="none"/></>}
{[<g transform="rotate(17 155 66)" fill={purple}><circle cx="146" cy="22" r="7"/><path d="M85 77Q87 19 148 24q55 0 60 53Z"/><path d="M148 25q-28 7-28 46" fill="none" strokeWidth="3"/><path d="M87 77q51-15 100-14 54-2 52 13-1 10-51 5Z"/><path fill={gold} strokeWidth="3" d="M161 32l5 8 10 1-8 7 2 10-10-5-9 4 2-10-7-7 10-1Z"/></g>,<path fill={gold} d="M106 71L89 23l40 23 20-37 20 37 40-23-15 48Z"/>,<path fill="#62ce84" d="M147 54q-47-2-47-36 40 1 47 36 6-43 52-41-2 32-52 41Z"/>,<g fill={pink}><ellipse cx="122" cy="43" rx="14" ry="36"/><ellipse cx="169" cy="40" rx="14" ry="36"/></g>,<path fill="#fa6c64" d="M94 66q7-45 33-32 22-32 55-4 47-6 30 48Z"/>,null][h]}
</g></svg>}
export function Art({i}){
return <svg viewBox="0 0 110 84" stroke={ink} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" fill="white">
<path d="M11 31h10m-5-5v10m76 14h8m-4-4v8M83 10l-3 6m10 0-5 5" fill="none"/>
{[<g transform="rotate(39 55 42)"><rect x="40" y="5" width="29" height="54" rx="6" fill={pink}/><path d="M40 21h29v40L55 79 40 61Z" fill={gold}/><path d="M40 61h29L55 79Z" fill="#fff0ce"/><path d="M50 73h10l-5 6Z" fill={ink}/><path d="M50 24v34M40 16h29"/></g>,
<g transform="rotate(12 55 42)"><circle cx="55" cy="42" r="32" fill={gold}/><path d="M32 33l10-4-4-8 11 7-10 10m23-8 12-6m-12 6 11 4" fill={ink}/><path d="M37 46h37q-18 40-37 0" fill={ink}/><path d="M47 56q10-8 18 0v9a9 9 0 0 1-18 0Z" fill={pink}/></g>,
<g>{[0,1].map(j=><g key={j} transform={j?'rotate(12 64 45)':'rotate(-12 42 41)'}><rect x={22+j*29} y={14+j*10} width="38" height="44" rx="7" fill={j?'#91caff':'#fff'}/><text x={41+j*29} y={46+j*10} textAnchor="middle" fontSize="27" fontWeight="900" strokeWidth="1" fill={ink}>{j?'B':'A'}</text></g>)}</g>,
<g transform="rotate(-13 55 42)"><rect x="30" y="9" width="49" height="65" rx="8" fill="#76d9b8"/><rect x="38" y="17" width="33" height="16" rx="3"/>{Array.from({length:6},(_,j)=><circle key={j} cx={41+j%3*13} cy={45+Math.floor(j/3)*15} r="4" fill={j===5?gold:'white'}/>)}</g>,
<g transform="rotate(12 55 42)"><rect x="23" y="17" width="45" height="56" rx="7" fill={purple} transform="rotate(-25 45 43)"/><rect x="39" y="9" width="45" height="59" rx="7"/><path fill={pink} d="M61 53Q38 32 52 27q6-2 9 4 6-9 13-1 4 7-13 23Z"/></g>,
<path fill={gold} d="M55 8H79L61 34h20L37 78l10-30H29Z"/>][i]}</svg>}
