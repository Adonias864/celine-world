// Original game illustration, drawn to the silhouette of the storefront reference.
export const bemolDoorPosition = Object.freeze({left: .556, top: .655, width: .211, height: .313});

const led = (x, y, rx = 10) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="3.4" class="bm-facade-lamp" fill="#ffdc91"/><ellipse cx="${x}" cy="${y-.5}" rx="${rx*.62}" ry="1.5" fill="#fff9dc"/>`;

const screen = (x, y, w, h, color, tint) => `<g transform="translate(${x} ${y})">
  <rect width="${w}" height="${h}" rx="3" fill="#1c344e"/><rect x="3" y="3" width="${w-6}" height="${h-6}" rx="1.5" fill="${color}"/>
  <path d="M4 4h${w-15}L4 ${h-9}Z" fill="${tint}" opacity=".58"/>
  <path d="M${w/2} ${h}v5m-6 0h12" stroke="#29465d" stroke-width="2.6" stroke-linecap="round"/>
</g>`;

export const bemolFacade = `<svg data-brand="bemol" xmlns="http://www.w3.org/2000/svg" width="838" height="469" viewBox="185 82 838 469" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs>
  <linearGradient id="bm-cream" x2=".25" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff5de"/><stop offset=".72" stop-color="#ead3b5"/><stop offset="1" stop-color="#cfab93"/></linearGradient>
  <linearGradient id="bm-blue" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#73daf0"/><stop offset=".54" stop-color="#3eafd9"/><stop offset="1" stop-color="#22799e"/></linearGradient>
  <linearGradient id="bm-topglass" x2=".4" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#17283d"/><stop offset="1" stop-color="#3f5c74"/></linearGradient>
  <linearGradient id="bm-window" x2=".35" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#80bbc7"/><stop offset=".52" stop-color="#5594a7"/><stop offset="1" stop-color="#365e77"/></linearGradient>
  <linearGradient id="bm-red" x2=".1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#ff6753"/><stop offset=".47" stop-color="#f43f37"/><stop offset="1" stop-color="#cb2426"/></linearGradient>
  <clipPath id="bm-storepanes"><path d="M310 400l291-7v124H308zM664 407h154v121H664zM871 399l100 19v92l-100 8z"/></clipPath>
</defs>

<!-- Cream structure and architectural seams -->
<path d="M199 337V176q0-25 24-30l376-57q29-5 49 16l152 11q25-16 51-4l143 104q9 7 9 23v122l-16 30v119q11 9 4 23l-144 12H226q-19 0-17-15 1-10 7-15V376z" fill="url(#bm-cream)" stroke="#253246" stroke-width="6" stroke-linejoin="round"/>
<path d="M648 108l152 11q15-10 28-9l17 5-1 418-193 3z" fill="#fff1d5" opacity=".55"/>
<path d="M826 111q10-3 25 4l141 104q7 5 8 17v104L855 294z" fill="#f2dfc2"/>
<path d="M622 91q14 2 26 14v192h-30zM820 112q13-4 26 0v183h-26z" fill="#f9ead1"/>
<path d="M304 141l299-47q20-4 30 6M220 150l74-10M846 119q8 2 22 13l121 88" fill="none" stroke="#fff9e9" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="M298 181l302-39q31-6 49 12m173 12q20-6 42 9l134 82M302 245l297-32q33-4 50 12m172 9q26-6 44 10l130 62" fill="none" stroke="#b39b84" stroke-width="2.6"/>
<path d="M646 106v188m177-173v172" fill="none" stroke="#ba9e84" stroke-width="2.4" opacity=".65"/>

<!-- Blue cladding and upper glass -->
<path d="M201 177q0-24 24-29l79-12v194l-10 46v144h-76V376l-17-28z" fill="url(#bm-blue)" stroke="#277395" stroke-width="3" stroke-linejoin="round"/>
<path d="M202 191l99-11m-99 73 99-11m-83 186 75-1m-75 63h75" fill="none" stroke="#20789f" stroke-width="3"/>
<path d="M204 196l97-11m-97 72 97-11m-81 187 72-1m-72 62h72" fill="none" stroke="#96ddee" opacity=".4" stroke-width="2"/>
<g class="bm-facade-glass" fill="url(#bm-topglass)" stroke="#202f42" stroke-width="4.5" stroke-linejoin="round">
<path d="M313 246l292-27v83l-292 20z"/>
<path d="M650 243l169 4v53l-169 11z"/>
<path d="M867 249l123 58v48l-123-42z"/>
</g>
<g fill="#82c3ef" opacity=".15">
<path d="m390 313 62-79 20-2-62 79zM465 308l65-83 33-3-64 83zM660 304l46-58h18l-46 57zM738 300l42-53h26l-40 52zM883 318l40-44 14 7-37 44zM936 338l32-40 13 6-29 40z"/>
</g>
<path d="M711 246v56m213-29v65m40-45v55" fill="none" stroke="#1d2e41" stroke-width="2.5"/>
${[[352,260],[416,287,9],[468,250],[570,267]].map(a=>led(...a)).join('')}

<!-- Edge-lighted enamel sign -->
<path d="M664 175q0-30 13-35 8-5 25-5l93 6q25 2 27 29v32q0 23-18 24l-113-5q-25-2-27-22z" fill="#684f47" opacity=".24" transform="translate(1 4)"/>
<path d="M664 175q0-30 13-35 8-5 25-5l93 6q25 2 27 29v32q0 23-18 24l-113-5q-25-2-27-22z" fill="#fff3d9" stroke="#8e2927" stroke-width="3.6"/>
<path d="M674 168q0-28 26-26l94 6q21 1 21 23v27q0 21-20 19l-95-4q-26-1-26-22z" fill="none" stroke="#ed4640" stroke-width="3.6"/>
<path d="M681 169q0-22 19-21l94 5q16 2 16 18v27q0 16-16 14l-93-5q-20-1-20-17z" fill="none" stroke="#f3aa91" stroke-width="1.3"/>
<g transform="translate(688 159) skewY(3)" fill="none" stroke="#086591" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M0 0v24c0 15 19 15 19 2S0 13 0 24M27 24h17c0-11-17-13-17 0 0 12 11 13 17 7M52 15v20m0-13c0-9 12-10 12 0v13m0-13c0-9 12-10 12 0v13"/>
  <ellipse cx="93" cy="25" rx="9" ry="10"/><path d="M112 2v33"/>
</g>

<!-- Ground floor doors, tinted display glass and display electronics -->
<path d="M308 398l294-7v129H306zM868 396l105 20v96l-105 10z" class="bm-facade-glass" fill="url(#bm-window)" stroke="#223243" stroke-width="4" stroke-linejoin="round"/>
<path d="M653 399q0-7 7-7h158q8 0 8 7v133H652z" fill="#b02629" stroke="#76262b" stroke-width="4"/>
<path d="M659 402q0-4 7-4h150q5 0 5 6v126H658z" fill="none" stroke="#fb5950" stroke-width="4"/>
<path d="M663 407h154v124H663z" class="bm-facade-glass" fill="url(#bm-window)" stroke="#223243" stroke-width="4"/>
<g clip-path="url(#bm-storepanes)">
  <path d="M319 435h25v24h-25zM347 446h29v70h-29zM467 465h23v46h-23zM542 447h56v42h-56zM884 437h20v26h-20zM918 458h22v24h-22z" fill="#a8d9d9" opacity=".32"/>
  <path d="M315 473h291v45H315zM881 480h93v32h-93z" fill="#59778a" opacity=".8"/>
  <path d="M346 451h13v34h-13zM480 474h9v37h-9zM712 465h14v44h-14z" fill="#e08b77" opacity=".54"/>
  ${screen(360, 453, 48, 30, '#4e7288', '#70a3b5')}
  ${screen(420, 452, 41, 31, '#4b738e', '#6d99ae')}
  ${screen(523, 464, 30, 21, '#486b86', '#68a0b4')}
  ${screen(900, 456, 30, 16, '#42677d', '#679aae')}
  ${screen(937, 469, 16, 15, '#4b6f88', '#76a6b4')}
  <g fill="#7caab0" stroke="#e7cd9e" stroke-width="4" opacity=".88">
    <path d="M346 489h126v32H346zM348 507h122m-87-17v29m44-29v29"/>
    <path d="M517 492h73v26h-73zM556 493v25m6-44h24v17h-24z"/>
    <path d="m884 475 55 2v39h-55zM887 492h49m-49 12h49m-27-26v33"/>
  </g>
  <path d="M670 455h29v11h-29zm0 21h29v5h-29zm0 18h29v5h-29zM789 448h26v11h-26zm0 23h26v5h-26zm0 16h26v4h-26z" fill="#91bcc7" opacity=".65"/>
  <g fill="#fce5a1" opacity=".94">
    <ellipse cx="363" cy="412" rx="25" ry="2.6"/><ellipse cx="425" cy="432" rx="32" ry="2.8"/><ellipse cx="490" cy="414" rx="26" ry="2.8"/><ellipse cx="532" cy="443" rx="20" ry="2"/><ellipse cx="567" cy="428" rx="20" ry="2.1"/><ellipse cx="585" cy="407" rx="15" ry="1.8"/><ellipse cx="490" cy="453" rx="15" ry="1.5"/>
    <ellipse cx="691" cy="443" rx="16" ry="1.3"/><ellipse cx="715" cy="425" rx="18" ry="1.6"/><ellipse cx="742" cy="442" rx="20" ry="1.4"/><ellipse cx="799" cy="425" rx="11" ry="1.3"/><ellipse cx="789" cy="442" rx="11" ry="1.2"/><ellipse cx="898" cy="419" rx="15" ry="2.1"/>
  </g>
  <g fill="#b6ecf3">
    <path d="m372 519 102-125h27L397 519zM460 519l100-127h28L486 519zM702 530l98-123h21l-95 123zM897 522l69-110h16l-70 112z" opacity=".24"/>
    <path d="m419 519 99-124h7l-100 124zM734 531l89-113v9l-83 104z" opacity=".15"/>
  </g>
</g>
<path d="M420 397v122m499-110v106m-222-106v119m48-119v119m43-119v119" fill="none" stroke="#22374b" stroke-width="3"/>
<path d="M737 464v14m16-14v14" fill="none" stroke="#d6d8d2" stroke-width="2.6" stroke-linecap="round"/>
<path d="M297 379v143m305-151v152m20-147v141m217-141v149m26-144v141" fill="none" stroke="#9d8a77" stroke-width="2.2" opacity=".55"/>
<path d="M299 388l301-4m4 30h45m179 0h36m-36 102h36" fill="none" stroke="#a68c74" stroke-width="2.25" opacity=".55"/>

<!-- Broad red canopy and recessed warm-lit soffit -->
<path d="M198 358v9q8 8 28 10l375-9 221 3q21 1 40 6l122 23q21-2 25-14v-15l-149-43-235 1-398 24z" fill="#bc9e84" stroke="#6f635e" stroke-width="3"/>
<path d="M206 363q13 9 39 8l357-8 220 3q16 0 42 5l119 21 17-4-142-55-233 2-397 19z" fill="#e6c9ac"/>
<path d="M189 341q1-17 25-19l596-32q28-2 55 9l136 48q13 5 13 18v14q0 11-9 13 2-8-12-13l-130-43q-26-8-49-7l-591 26q-27 0-28 17-8-6-6-31z" fill="url(#bm-red)" stroke="#782d31" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M194 340q9-11 27-12l588-33q24-2 51 9l140 49q6 2 9 8" fill="none" stroke="#ff9580" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<path d="M218 351l596-27q22-1 44 7l137 45" fill="none" stroke="#a61f24" stroke-width="3" opacity=".75"/>
<path d="M839 296l17 5v31l-17-4z" fill="#ff9a7a" opacity=".35"/>
${[[306,365,11],[441,359,12],[574,354,12],[703,351,12],[821,350,13],[924,372,11]].map(a=>led(...a)).join('')}

<!-- Narrow stepped platform only, no full background -->
<path d="M224 520h398l30 13 174-2 28-7 124-11q11-2 12 8v8q0 5-7 6l-130 10H224q-14 0-13-11l1-6q3-8 12-8z" fill="#d7b197" stroke="#382f36" stroke-width="3.8" stroke-linejoin="round"/>
<path d="M222 523h400l30 13 174-1 30-8 124-11q6-1 7 4v4l-130 12-29 5H650l-29-10H218v-4q1-3 4-4z" fill="#fff1d6"/>
<path d="M621 522h28v16l-28-9zm205 12 28-8v10l-28 5z" fill="#d9b79b"/>
</svg>`;
