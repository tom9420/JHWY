/* All features share one drawing coordinate space; no independently translated head pieces. */
window.creationFigure=function(sex,v,id='figure'){
if(id==='entry'&&sex===0&&v.every(n=>n===1))return '<img class="character-art painted-character" src="assets/creation-male-painted-v2.png" alt="男侠客" draggable="false">';
if(sex===0&&v.every(n=>n===1))return '<span class="character-art source-character" role="img" aria-label="默认男侠客：实机原始人物切片"></span>';
const [hair,fringe,brow,beard,skin,face,eyes,nose,mouth,mark]=v,f=sex===1;
const skinColor=skin===1?'#ddbc97':'#ad805d',shade=skin===1?'#b48a68':'#83583d',jaw=17+face*.65,eyeY=84+(eyes%3),eyew=5+eyes%4;
const line='#42372d',h=hair%5,bangs=(fringe-1)*.5;
const backHair=f||h===2||h===3?`<path d="M85 69 Q75 103 ${74-h*2} 164 L85 159 89 181 101 153 120 166 127 149 137 158 Q135 112 123 69Z" fill="url(#${id}hair)"/><path d="M83 90Q77 136 87 166M126 93Q138 129 124 153" fill="none" stroke="#625147"/>`:'';
const braid=h===3?`<path d="M119 54 Q160 70 144 127 Q140 148 148 166" stroke="#302a26" stroke-width="13" fill="none"/><path d="M120 55Q153 74 140 128" stroke="#71604b" stroke-width="2" fill="none"/>`:'';
return `<svg class="character-art" viewBox="0 0 210 340" role="img" aria-label="${f?'女':'男'}侠客外观预览"><defs>
<linearGradient id="${id}skin" x2="1" y2=".3"><stop stop-color="${shade}"/><stop offset=".45" stop-color="${skinColor}"/><stop offset=".8" stop-color="${skinColor}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
<linearGradient id="${id}cloth"><stop stop-color="${f?'#655c72':'#4e626a'}"/><stop offset=".35" stop-color="${f?'#aba1af':'#9daaaa'}"/><stop offset=".65" stop-color="${f?'#c2b5be':'#c0c5bc'}"/><stop offset="1" stop-color="${f?'#6f647e':'#687c80'}"/></linearGradient>
<linearGradient id="${id}hair"><stop stop-color="#242523"/><stop offset=".5" stop-color="#4a3f34"/><stop offset="1" stop-color="#282522"/></linearGradient>
<radialGradient id="${id}shadow"><stop stop-color="#332e25" stop-opacity=".4"/><stop offset="1" stop-color="#332e25" stop-opacity="0"/></radialGradient>
<filter id="${id}grain"><feTurbulence baseFrequency=".38" numOctaves="3" seed="8" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="in" result="n"/><feBlend in="SourceGraphic" in2="n" mode="soft-light"/></filter></defs>
<ellipse cx="108" cy="315" rx="65" ry="13" fill="url(#${id}shadow)"/>
<g stroke="${line}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
${braid}${backHair}
<path d="M87 186 Q80 220 83 256 L83 283 99 286 106 236 111 209 113 253 118 286 135 282 132 244 132 187Z" fill="url(#${id}cloth)"/>
<path d="M89 204L94 240 87 269M124 207L118 238 129 266M106 199L113 209M88 260L98 256M120 260L130 255" fill="none" stroke="#5c6263" stroke-width="1.4"/>
<path d="M82 277L99 279 98 298Q102 305 100 310L71 311 70 306Q76 297 80 294Z M117 279L134 277 136 297Q147 303 147 308L117 311 114 305Z" fill="#353b3b"/>
<path d="M71 307L100 307M117 307L146 305" stroke="#b3a287" stroke-width="3"/>
<path d="M83 278L96 286 82 292 97 297M121 280L133 286 120 292 134 297" fill="none" stroke="#9c9989" stroke-width="2.4"/>
<path d="M92 105L91 117 80 123 74 151 81 177 80 200Q102 207 135 200L129 177 136 149 128 122 116 116 115 104Z" fill="url(#${id}skin)"/>
${f?`<path d="M91 116L100 128 114 128 119 117 123 142 129 178 133 201Q109 210 81 201L89 176 89 143Z" fill="url(#${id}cloth)"/><path d="M91 116L98 128M116 116L114 128" stroke="#524753" stroke-width="4"/><path d="M91 147Q107 152 122 145M91 169Q107 174 124 168" fill="none" stroke="#83778e"/>`:`<path d="M93 123Q98 131 108 132Q119 132 125 125M109 134L109 166M87 148Q96 153 104 148M114 148Q124 153 129 146M99 166Q107 169 118 166" fill="none" stroke="${shade}" stroke-width="1.7"/>`}
<path d="M81 122Q71 124 70 139L66 166 61 189 62 204 68 209 73 206 75 199 72 190 80 169 87 143M129 123Q139 124 141 141L145 167 150 190 150 203 144 209 139 205 137 198 140 189 133 169 126 145" fill="url(#${id}skin)"/>
<path d="M64 195L67 203M68 192L71 201M143 194L145 202M147 192L149 199" stroke="${shade}" stroke-width="1"/>
<path d="M81 190Q109 197 132 190L133 200Q105 207 80 200Z" fill="#423c36"/><path d="M103 194L114 195 113 202 103 201Z" fill="#a78c5d"/><path d="M110 201L105 233 115 230 118 202" fill="#73604b"/>
<path d="M88 75Q79 69 81 84Q81 94 89 95M122 75Q131 70 130 84Q129 94 123 95" fill="url(#${id}skin)"/>
<path d="M84 64Q104 45 127 65L125 90Q${105+jaw} 106 106 114Q${106-jaw} 105 85 89Z" fill="url(#${id}skin)"/>
<path d="M90 ${eyeY}Q96 ${eyeY-(eyes%4)-1} 102 ${eyeY+1}M112 ${eyeY+1}Q119 ${eyeY-(eyes%3)-2} 125 ${eyeY-2}" fill="none" stroke-width="${f?2:1.8}"/>
<path d="M92 ${eyeY+2}l${eyew} 1M114 ${eyeY+2}l${eyew} -1" stroke="#f0ddbc" stroke-width="2.4"/><path d="M98 ${eyeY}v4M118 ${eyeY-1}v4" stroke="#2e2b28" stroke-width="2.6"/>
<path d="M89 ${eyeY-7}L102 ${eyeY-6-(brow%4)}M112 ${eyeY-6-(brow%4)}L125 ${eyeY-8}" stroke="#3c3028" stroke-width="${1+brow*.28}"/>
<path d="M108 87l${(nose%3)-2} ${7+nose%4} 4 1" fill="none" stroke="${shade}" stroke-width="1.3"/>
<path d="M101 ${102-mouth%2}q6 ${mouth%4-1} 12 -1" fill="none" stroke="${f?'#925e58':'#7d5641'}" stroke-width="${1+mouth%3*.3}"/>
${mark>1?f?`<circle cx="${mark%2?120:93}" cy="${93+mark}" r="1.1" fill="#5d3f35" stroke="none"/>`:`<path d="M${mark%2?92:119} 89l${mark%2?5:-5} ${6+mark}" stroke="#a1705a" stroke-width="1.3"/>`:''}
${!f&&beard>1?`<path d="M98 101Q105 ${99+beard%3} 112 101M98 105Q107 ${114+beard} 117 103L112 ${111+beard} 104 ${112+beard}Z" fill="#47392e" stroke-width="1"/>`:''}
<path d="M82 79Q72 51 89 45Q91 31 111 39Q136 37 132 69L125 85 124 63Q106 71 93 61L89 85Z" fill="url(#${id}hair)"/>
${h===0||h===1?`<path d="M97 44Q85 ${22-h*5} 105 ${20+h*2}Q126 20 123 39L114 45Z" fill="url(#${id}hair)"/><path d="M97 37L121 38" stroke="#9d8d70" stroke-width="3"/><path d="M100 26Q109 22 117 32" stroke="#72614e" fill="none"/>`:''}
${h===4?'<path d="M83 60L72 53 80 52 76 43 89 47 95 34 100 44 119 37 118 44 139 48 130 56 138 64 126 67" fill="#37312a"/>':''}
<path d="M87 54Q103 43 124 53M86 59Q99 51 113 51M126 58L129 69" stroke="#79634b" stroke-width="1" fill="none"/>
<path d="M90 53Q${108+bangs*3} 48 124 59Q${112-bangs*2} ${67+bangs*3} ${97-bangs} ${79+bangs}L${100+bangs*2} 61Q91 75 87 78L90 61 82 72 85 58Z" fill="url(#${id}hair)" stroke-width="1.2"/>
<path d="M95 55Q105 54 114 58" stroke="#89735b" fill="none" stroke-width="1"/>
<path d="M${83+hair*.7} 55Q${90+hair} ${37+hair*.5} ${111+hair*.6} 49" stroke="#8b7659" stroke-width="${.5+hair*.045}" fill="none"/>
</g></svg>`;
};
