const fir = (x,y,s,c,n) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-1" rx="29" ry="5" fill="#446b5a" opacity=".2"/><path d="M-4 0v-48H5V0z" fill="#84664a"/><path d="M0-109q5 0 9 13l17 30q4 8-5 8h-2l18 27q4 8-6 9H-29q-12 0-7-8l19-28h-5q-8-1-4-9l17-32q5-10 9-10z" fill="${c}" stroke="${n}" stroke-width="2.5"/><path d="m-16-64 11-21m-19 53 7-9m20-13 8 13" stroke="#d7e6b4" opacity=".44" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const shrub = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-25 1q-9-9 0-17 6-6 13-2 2-15 15-15 10 0 14 11 12-2 15 8 4 14-9 16z" stroke="#54785a" stroke-width="2.5" fill="#87ad72"/><path d="M-14-8q-3-5-8-5m20 4q0-8-5-11m15 12q4-5 11-5" fill="none" stroke="#bbd794" stroke-width="2.8" stroke-linecap="round"/></g>`;
const flowers = (x,y,s,c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M1 0v-14m-4 8-6-5M7 2l9-17" stroke="#517d5b" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9-16q0-5 5-4 0-6 5-5 5 1 5 6 6-1 6 4 0 5-5 5-2 5-7 3-4-1-4-5-5 1-5-4z" fill="${c}"/><circle cx="1" cy="-16" r="2.8" fill="#ffe9a2"/><circle cx="16" cy="-15" r="3.7" fill="#fff1b3"/></g>`;
const stone = (x,y,s,c='#829489') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="4" rx="17" ry="4.8" fill="#456655" opacity=".2"/><path d="M-16 1q1-10 9-14l10-2q9 1 13 14l-6 5H-9z" fill="${c}" stroke="#637870" stroke-width="1.5"/><path d="m-9-7 7-4 7 1" fill="none" stroke="#c7d5bb" stroke-width="1.75" stroke-linecap="round"/></g>`;
const hill = (x,y,s,base,sod) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-130 86q-10-16 18-36l20-15q18-40 57-51l67-3q35 0 48 25l12 29q25 8 35 25 14 40-86 37l-118 0z" fill="#526d4e" opacity=".15" transform="translate(0 6)"/>
  <path d="M-127 74q0-15 22-28l17-13q10-27 26-38 17-14 43-15h52q33 1 46 27l12 28q27 10 35 28 7 17-15 23-16 5-52 5H-86q-41-1-41-17z" fill="${base}" stroke="#88664d" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-123 71q5-13 22-23l18-15q12-26 27-37 16-12 38-12h51q32 3 43 25l11 29q24 8 36 26l-15 1q-9 8-25 4-16 12-40 6-12 8-35 4H-43q-23 0-31-7-22 5-30-3z" fill="${sod}"/>
  <path d="M-102 49q16 1 35 0 17 3 27-6m80-5q26-5 43 2M-54 8q19-15 37-15h48q22 1 32 13" fill="none" stroke="#d7e7a2" stroke-width="4" opacity=".65" stroke-linecap="round"/>
  <path d="M-97 81l19 3m68 0h13m64 1 24-3" stroke="#bb8b66" stroke-width="2" stroke-linecap="round"/>
  <path d="M-40 55q4-11 8 0m69-10q4-12 7 0m53 15q4-7 8 1" stroke="#72995a" fill="none" stroke-width="2" stroke-linecap="round"/>
</g>`;
const terrain = (spot,label,pin,button,icon) => `<i class="camp-terrain-pin" aria-hidden="true" data-camp-pin="${spot}" style="--x:${pin[0]}%;--y:${pin[1]}%"></i><button type="button" class="camp-terrain-button" style="--x:${button[0]}%;--y:${button[1]}%" data-camp-terrain="${spot}"><svg viewBox="0 0 22 22" aria-hidden="true">${icon}</svg><span>${label}</span></button>`;

const zone = (spot,x,y,w,h) => `<i class="camp-terrain-pin camp-terrain-zone" aria-hidden="true" data-camp-zone="${spot}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%"></i>`;
const base = (spot,x,y) => `<i class="camp-terrain-pin" aria-hidden="true" data-camp-pin="${spot}-base" style="--x:${x}%;--y:${y}%"></i>`;

export const campWaterfall = `<section class="camp-waterfall-area" aria-label="Trilha e cachoeira do acampamento">
<svg xmlns="http://www.w3.org/2000/svg" class="camp-waterfall-art" aria-hidden="true" viewBox="0 0 1000 540" preserveAspectRatio="none">
  <defs>
    <linearGradient id="cw-camp-valley-land" x2="0" y2="1"><stop stop-color="#a7cc83"/><stop offset="1" stop-color="#b9d68e"/></linearGradient>
    <linearGradient id="cw-camp-valley-rope" x2="0" y2="1"><stop stop-color="#e7c793"/><stop offset="1" stop-color="#f3d8a9"/></linearGradient>
    <linearGradient id="cw-camp-valley-rock" x2=".34" y2="1"><stop stop-color="#afaea0"/><stop offset=".65" stop-color="#8a9285"/><stop offset="1" stop-color="#62796f"/></linearGradient>
    <linearGradient id="cw-camp-valley-pool" x2="0" y2="1"><stop stop-color="#5ab1ad"/><stop offset="1" stop-color="#92d8c7"/></linearGradient>
    <linearGradient id="cw-camp-valley-fall" x2=".24" y2="1"><stop stop-color="#d6f5da"/><stop offset=".35" stop-color="#7bccce"/><stop offset=".75" stop-color="#a7e7e0"/><stop offset="1" stop-color="#edf9df"/></linearGradient>
    <clipPath id="cw-camp-valley-fall-clip"><path d="M778 147q24-5 45 1-2 53-13 82-8 24-7 43 1 12 17 27l-79 2q-4-24 11-60 25-61 26-95z"/></clipPath>
  </defs>
  <path d="M0 271 108 171q22-21 37 0l52 56 83-105q14-15 29 3l113 112 127-107q15-13 30 2l118 101 136-104q13-11 32 2l135 106v114H0Z" fill="#9eb8b0"/>
  <path d="m253 156 27-34q14-15 29 3l35 35-26-9-12 12-19-18zM526 149l23-19q13-11 30 2l35 30-36-13-10 9-17-15z" fill="#e2edd8"/>
  <path d="M0 270q95-37 188-10t210-17q70-14 153 11t212 0q150-51 237-17v87H0z" fill="#93bd8b"/>
  <path d="M0 318q85 4 172 1 102-7 232 7t228-5q182-19 368 1v218H0Z" fill="url(#cw-camp-valley-land)"/>
  <path d="M0 396q117-4 178 11t153 17q95-17 152-37 74-26 143-26l14 31q-84 4-127 33-78 38-166 46-99 2-167-20Q84 431 0 435Z" fill="url(#cw-camp-valley-rope)"/>
  <path d="M0 440q87-6 167 13 83 21 138 19m66-1q79-14 138-43" fill="none" stroke="#e4bc84" stroke-width="4" opacity=".66"/>
  <path d="M0 398q93-6 168 11 101 22 173 9" fill="none" stroke="#f8e2ac" stroke-width="4"/>

  <!-- Tree line and two distinct playable hills -->
  ${fir(41,327,.82,'#77a882','#5a8b74')}${fir(81,315,.51,'#91bb85','#6e9d77')}${fir(113,322,.64,'#8fb980','#679875')}
  ${fir(422,327,.72,'#79a984','#5f8d75')}${fir(452,316,.55,'#a0bf87','#739a72')}
  ${fir(952,311,.91,'#6c9e79','#4f8068')}${fir(995,325,1.08,'#80aa75','#5f8a67')}
  ${hill(239,326,1,'#aa815c','#99ba72')}
  ${hill(512,294,1.13,'#ab805d','#a8c57a')}
  ${shrub(202,316,.62)}${shrub(308,376,.57)}${shrub(460,294,.66)}${shrub(583,309,.58)}
  <g fill="#e8cca0" stroke="#bda47c" stroke-width="2"><path d="M210 401q-8-5 7-9l22 1q9 4-3 9z"/><path d="M219 383q-8-4 5-8h24q8 4-3 8z"/><path d="M228 365q-6-4 5-7h17q9 2-1 6z"/><path d="M235 348q-7-4 5-7h14q8 2-1 7z"/>
  <path d="M463 386q-8-6 7-11l28-2q9 3-1 9z"/><path d="M476 363q-7-5 5-9h23q7 3-2 7z"/><path d="M487 343q-5-4 6-7l18-1q6 3-3 7z"/><path d="M499 320q-6-4 5-7l12-1q8 3-1 7z"/></g>

  <!-- Rocky ledges framing two falls above the pool -->
  <path d="M597 332q-8-13 5-44l22-46-4-35q-8-24 12-40l38-22 32-37q10-18 38-21l62 2 18-6q52-12 82 28l14 24 32 12q21 7 17 32l-8 37 18 42q15 30 1 56l-29 41H621Z" fill="url(#cw-camp-valley-rock)" stroke="#607669" stroke-width="4" stroke-linejoin="round"/>
  <path d="M606 295l52-23 12-52-23-22 31-44 33-32 47-17 15 8-1 51-36 47-9 54-14 52h-82z" fill="#a9a998"/>
  <path d="M841 118l40 5 28 30 30 14-13 42 25 28 15 50-18 50-87-17 15-47-14-37 17-36-44-24z" fill="#9fa295"/>
  <path d="M600 321q26-25 67-14l38 7 31-14h85l22 15 21-10 31 6 27-3 59 23-14 18-74 12-226-7-56-12z" fill="#879785" stroke="#647c6c" stroke-width="3"/>
  <path d="M629 246l32-14 22 2m-9-64 29-5 21-22m-22 108 19-9 9-17m142 1 22 3 12-11m-51 39 33 10 11 22m14-117 18 8m-281 121 34 8 15-10" stroke="#697d73" stroke-width="3.2" opacity=".8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M637 190q29-7 42 0 16 4 30-1l19 4q-19 9-50 9-20-7-43-2zM702 124q39-43 79-28l36-1 26-9q30 3 47 21l12 20q-30 0-48-14l-34 3-19-5-41 6q-23-4-44 13zM885 248q28-7 61 12 6 1 14 1l6 11q-43 3-56-12-14-5-30-3z" fill="#87aa70"/>
  ${shrub(700,128,.62)}${shrub(753,107,.57)}${shrub(861,110,.55)}${shrub(904,145,.6)}
  <path d="M755 147q24-15 68-9l22 7q-18 9-57 10-24 1-33-8z" fill="#82c3b9" stroke="#638e7c" stroke-width="3"/>
  <path d="M778 147q24-5 45 1-2 53-13 82-8 24-7 43 1 12 17 27l-79 2q-4-24 11-60 25-61 26-95z" fill="url(#cw-camp-valley-fall)" stroke="#b6ece3" stroke-width="3"/>
  <g clip-path="url(#cw-camp-valley-fall-clip)" class="camp-fall-streams">
    <path d="M789 148q-4 54-29 110-8 22-6 44m48-156q-5 56-23 105-9 28-3 50m39-150q-3 43-19 101-7 23 3 44" fill="none" stroke="#edfff2" stroke-width="5" stroke-linecap="round" stroke-dasharray="35 13 21 14"/>
  </g>
  <path d="M867 223q10-3 19 2-5 26 2 44l12 25-30 5q-10-20-10-35-1-17 7-41z" fill="#86cdc9" stroke="#acddd3" stroke-width="2"/>
  <path d="M872 226q-5 37 5 57" fill="none" stroke="#e5fff1" stroke-opacity=".81" stroke-width="2.8" stroke-dasharray="10 7" class="camp-fall-streams"/>

  <!-- Meadow bank wraps the shallow, visually reachable front of the pool -->
  <path d="M926 320q32-3 55 11 18 13 14 42-2 27-28 40-67 23-157 22-107 0-165-28-48-31-34-54 10-27 103-35 49-23 126-9 52-9 86 11z" fill="#d6cd99" stroke="#739d73" stroke-width="4"/>
  <path d="M918 327q34-3 57 12 16 10 12 37-3 28-33 35-72 14-145 13-91-1-150-23-52-27-37-46 19-22 91-27 42-24 121-11 54-3 84 10z" fill="url(#cw-camp-valley-pool)" stroke="#638f80" stroke-width="3"/>
  <path d="M986 378q-1 25-32 33-70 15-147 13-96-3-150-24-21-9-29-18 145 50 358-4z" fill="#b8e5c6"/>
  <path d="M734 301q-8 3-6 7-16 2-13 8 3 8 28 8 15 10 62 2 31 0 33-10 0-9-19-10 1-9-13-10-11-6-29 2-21-8-43 3z" fill="#dcf7df"/>
  <path d="M860 296q-11 2-7 7-15 4-4 9 8 6 30 3 32 0 30-10-2-4-11-4-1-6-12-7z" fill="#c9efdd"/>
  <g class="camp-valley-ripples" stroke="#e5f7df" stroke-linecap="round" fill="none">
    <path d="M701 337q60 10 138 0m-183 22q26 5 71 3m132-21q46 1 81 10m-178 24q61 7 101-1m49 18q31 0 60-7" stroke-width="3.4"/>
    <path d="M730 348q44 4 79 0m75 10q27 4 59 1m-276 21 39 9m98 14q22 2 52-2" stroke-width="2.4" opacity=".75"/>
  </g>
  <g fill="#effbdc" class="camp-valley-froth"><circle cx="741" cy="294" r="3.6"/><circle cx="725" cy="302" r="2.3"/><circle cx="817" cy="295" r="3.2"/><circle cx="833" cy="302" r="2.3"/><circle cx="884" cy="291" r="2.2"/></g>
  <path d="M984 369q-18 5-25-1 2-11 13-10l6 4 5-3q9 4 1 10zM945 377q-14 1-19-4 3-8 11-7l5 3 4-2q6 4-1 10z" fill="#73a581" stroke="#588870" stroke-width="1.8"/>
  ${stone(608,364,.89)}${stone(634,395,.38)}${stone(675,417,.55)}${stone(917,429,.72)}${stone(946,422,.5)}${stone(981,415,.62)}
  ${shrub(959,316,.74)}${shrub(989,328,.62)}${shrub(646,313,.58)}
  ${flowers(42,461,.87,'#f6ad9d')}${flowers(125,360,.75,'#f8ca89')}${flowers(182,471,.78,'#fcdbbd')}${flowers(277,322,.62,'#f7aaac')}${flowers(333,404,.77,'#f8ad9a')}${flowers(389,497,.92,'#f7d28e')}${flowers(469,420,.63,'#f6b6b6')}${flowers(548,293,.69,'#f3b7a6')}${flowers(596,453,.93,'#f3afa8')}${flowers(686,469,.78,'#f3c792')}${flowers(806,482,.64,'#f8b2a9')}${flowers(930,469,.95,'#f5bc9e')}${flowers(972,466,.63,'#f7b6ad')}
  ${[[145,485,.7],[311,520,.8],[580,491,.5],[735,455,.66],[838,456,.76]].map(p=>stone(...p,'#a5ac8c')).join('')}
  <path d="M87 502q6-13 13 0m336-19q7-15 14 0m94-38q5-14 12 0m212 50q7-13 16 0m124 29q6-12 14 0" fill="none" stroke="#84a76c" stroke-width="3" stroke-linecap="round"/>
</svg>
${terrain('hill-a','Morrinho',[24,60.1],[24,87],'<path d="m2 17 7-9 4 5 2-3 5 7m-14 0h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')}
${terrain('hill-b','Mirante',[51,54],[51,87],'<path d="m2 17 7-11 5 7 2-4 4 8m-15 0h15M7 9l2 1 2-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')}
${terrain('water','Cachoeira',[80.5,75.2],[80.5,88],'<path d="M11 3s-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9Z M9 13q0 2 2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}
${zone('hill-a',17.8,57.7,12.8,7.2)}${base('hill-a',23,79)}
${zone('hill-b',43.5,50.8,14,8.5)}${base('hill-b',47.6,76.5)}
${zone('water',64,61.2,32.5,16.2)}${base('water',79,81.7)}
</section>`;
