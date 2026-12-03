// Hands-on samples for the store floor. Nothing here changes the player's inventory.
export const bemolDemos=Object.freeze({
 tv:['TV','A TV acendeu e mostrou o céu do Celine World.','A TV foi desligada.'],
 speaker:['Caixa de som','A caixa de som tocou uma vinheta.','A caixa de som ficou em silêncio.',[392,494,587]],
 radio:['Rádio','O rádio sintonizou uma estação.','O rádio foi desligado.',[523,440,523]],
 fridge:['Geladeira','Geladeira aberta! A luz interna acendeu.','Geladeira fechada.'],
 stove:['Fogão','O indicador de aquecimento acendeu.','O fogão foi desligado.'],
 microwave:['Micro-ondas','O micro-ondas acendeu e começou a girar.','O micro-ondas parou.'],
 lamp:['Abajur','O abajur deixou o cantinho iluminado.','O abajur foi apagado.'],
 fan:['Ventilador','O ventilador ligou e começou a girar.','O ventilador parou.'],
 alarm:['Despertador','O despertador tocou. Hora de acordar!','O despertador foi silenciado.',[659,659,523]],
});
export const bemolExitDoor=`<svg viewBox="0 0 101 151" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
 <path d="M7 145V29Q7 7 28 7h45q21 0 21 22v116Z" fill="#d6424a" stroke="#90444e" stroke-width="4"/>
 <path d="M13 145V31q0-18 17-18h41q17 0 17 18v114Z" fill="#ffdacc" stroke="#f8a298" stroke-width="2"/>
 <rect x="18" y="20" width="65" height="124" rx="12" fill="#b3d9e7" stroke="#4a7289" stroke-width="3"/>
 <path d="M22 70 70 26l11 2v9l-60 53Zm0 28L81 46v9l-59 54Z" fill="#eefffd" opacity=".54"/>
 <path d="M50 22v120M19 116h63" stroke="#edf6f2" stroke-width="3"/>
 <path d="M44 90v9m13-9v9" stroke="#4e7284" stroke-width="3.2" stroke-linecap="round"/>
 <rect x="29" y="29" width="42" height="17" rx="6" fill="#fff4dc" stroke="#7292a1" stroke-width="1.5"/>
 <text x="50" y="41" font-family="system-ui" font-weight="900" font-size="10" text-anchor="middle" fill="#456779">SAÍDA</text>
 <path d="M7 145h87" stroke="#a37876" stroke-width="4" stroke-linecap="round"/>
</svg>`;

export function setupBemolDemos(scene,bindTap,onStatus){
 const state=new Map();
 const controls=Array.from(scene.querySelectorAll('button[data-bemol-product]'));
 let context=null,gain=null;
 const listeners=new Set();
 function silence(){
   for(const oscillator of listeners){try{oscillator.stop();}catch{}}
   listeners.clear();
 }
 function chime(notes){
   const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
   if(!Audio)return;
   try{
     silence();
     context||=new Audio();
     context.resume?.().catch(()=>{});
     if(!gain){gain=context.createGain();gain.gain.value=.026;gain.connect(context.destination);}
     const now=context.currentTime;
     for(const [i,hz] of notes.entries()){
       const oscillator=context.createOscillator(),volume=context.createGain(),start=now+i*.094;
       oscillator.type="sine";oscillator.frequency.value=hz;
       volume.gain.setValueAtTime(.02,start);volume.gain.linearRampToValueAtTime(.55,start+.02);
       volume.gain.exponentialRampToValueAtTime(.012,start+.13);
       oscillator.connect(volume);volume.connect(gain);listeners.add(oscillator);
       oscillator.onended=()=>{listeners.delete(oscillator);oscillator.disconnect();volume.disconnect();};
       oscillator.start(start);oscillator.stop(start+.14);
     }
   }catch{/* Audio may be disabled on the device; the visible demo still works. */}
 }
 for(const button of controls){
   const id=button.dataset.bemolProduct,description=bemolDemos[id];
   if(!description)continue;
   button.setAttribute("aria-pressed","false");
   button.setAttribute("aria-label",description[0]);
   bindTap(button,()=>{
     const active=!state.get(id);
     state.set(id,active);
     button.setAttribute("aria-pressed",String(active));
     button.dataset.active=String(active);
     onStatus(description[active?1:2]);
     if(description[3]){
       if(active)chime(description[3]);else silence();
     }
   });
 }
 return ()=>{
   silence();
   if(context){context.close?.().catch(()=>{});context=null;gain=null;}
 };
}
