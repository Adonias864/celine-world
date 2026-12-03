/* Original headwear. All silhouettes share a forehead line and leave the eyes free. */
const hat=(id,name,boy,art,w=326,y=6,h=134)=>({
 id:(boy?"mens1_hat_":"celine_hat_")+id,name,part:"chapeu",category:"Chapéus",
 image:"data:image/svg+xml,"+encodeURIComponent(`<svg viewBox="0 0 160 76" xmlns="http://www.w3.org/2000/svg"><g stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`),
 geometry:{x:260-w/2,y,w,h,px:50,py:92}
});
const petal=(x,y,c="#f495b9")=>`<g transform="translate(${x} ${y})" fill="${c}" stroke="#ab7291" stroke-width="1.1"><ellipse cy="-6" rx="3.8" ry="5"/><ellipse cx="6" rx="5" ry="3.7"/><ellipse cy="6" rx="3.8" ry="5"/><ellipse cx="-6" rx="5" ry="3.7"/><circle r="3.2" fill="#ffdd7e"/></g>`;
export const hatVariants=Object.freeze([
 hat("azul","Boné esportivo",true,`
 <path d="M29 56Q28 23 54 15q30-10 57 9 16 12 17 33Z" fill="#73a9e8" stroke="#405986" stroke-width="3.4"/>
 <path d="M80 12q29 12 29 43" fill="none" stroke="#517ab0" stroke-width="2.3"/>
 <path d="M40 35q9-14 26-17" fill="none" stroke="#b3dbff" stroke-width="4"/>
 <path d="M29 56q46-11 99-1l22 7q5 4-8 7-27 6-52 2l-61-7Z" fill="#4b74bc" stroke="#405986" stroke-width="3.2"/>
 <path d="M92 61q29 0 48 4" fill="none" stroke="#8fbff0" stroke-width="2.4"/>
 <path d="m66 27 4 7 8 1-6 6 2 8-8-4-7 4 1-8-6-6 8-1Z" fill="#ffe796" stroke="#6d82ae" stroke-width="1.6"/>
 `,316,13,127),
 hat("explorador","Chapéu de explorador",true,`
 <path d="M26 51q-17-2-18 6 2 12 72 12t72-12q-1-8-18-6Z" fill="#dfb584" stroke="#94755e" stroke-width="3.1"/>
 <path d="M30 55 39 21q3-9 18-8l47 1q15 1 18 12l9 28q-37 13-101 1Z" fill="#edc999" stroke="#94755e" stroke-width="3"/>
 <path d="M35 43q45 9 91 0l4 10q-41 12-98 2Z" fill="#829f82" stroke="#6b876d" stroke-width="2"/>
 <path d="M49 31q5-10 20-10m-52 40q24 5 52 4" fill="none" stroke="#fff0bf" stroke-width="3"/>
 <path d="M104 49q4-12 14-15 0 12-10 18" fill="#c2d58c" stroke="#638767" stroke-width="1.7"/>
 `,347,18,118),
 hat("pom","Gorro com pompom",true,`
 <path d="M39 57q0-29 18-41 20-11 48 1 14 11 16 40Z" fill="#63a4a4" stroke="#49747d" stroke-width="3.2"/>
 <circle cx="80" cy="11" r="9" fill="#91c9bd" stroke="#557b80" stroke-width="2.5"/>
 <path d="M52 50q0-17 10-24m8 24q0-21 5-27m10 27q2-17 0-27m14 27q2-14-5-25m14 25-4-16" stroke="#8ac4b7" stroke-width="2.8" fill="none"/>
 <rect x="33" y="48" width="94" height="20" rx="8" fill="#448b91" stroke="#49747d" stroke-width="3.2"/>
 <path d="M46 55v6m12-6v6m12-6v6m12-6v6m12-6v6m12-6v6m10-6v6" stroke="#85bdb2" stroke-width="2.5"/>
 `,382,4,144),
 hat("boina","Boina xadrez",true,`
 <path d="M24 51q-10-9 3-24 21-21 58-19 27 3 43 21 14 16 8 27-10 13-53 12Z" fill="#ad8fbd" stroke="#6f5a83" stroke-width="3.4"/>
 <path d="M42 20q23 18 27 43m-6-53q22 20 26 54m0-54q20 17 24 49M27 30q34 4 83-12M25 44q35 6 99-16m-90 30q49 2 99-15" fill="none" stroke="#e1c4e5" stroke-width="4" opacity=".66"/>
 <path d="M24 51q39 4 65 11l40 1q-15 9-52 8-43-2-53-20Z" fill="#9074a0" stroke="#6f5a83" stroke-width="3"/>
 <path d="M76 8v-5" stroke="#6f5a83" stroke-width="3.2"/>
 `,307,19,119),
 hat("marinheiro","Chapéu de marinheiro",true,`
 <path d="M38 56Q32 28 61 15q21-9 40 1 26 14 20 41Z" fill="#fff2dd" stroke="#7b94ac" stroke-width="3"/>
 <path d="M43 41q24 8 75 0l-2 12q-36 7-76-1Z" fill="#557eaf" stroke="#496f9d" stroke-width="2"/>
 <path d="M18 55q56 4 124-2 2 10-17 15-40 8-90 0-14-3-17-13Z" fill="#f2eee4" stroke="#8198ab" stroke-width="3.2"/>
 <path d="M79 38v12m-5-5q2 5 5 5t5-5m-8-3h6" stroke="#ffe29c" stroke-width="2.1" fill="none"/>
 <path d="M52 30q11-13 31-14" fill="none" stroke="#fffdf4" stroke-width="4"/>
 `,320,14,127),
 hat("floral","Chapéu floral",false,`
 <path d="M22 50q-18-1-16 8 3 14 72 14 73 0 76-14 2-9-15-8Z" fill="#f4b6ce" stroke="#ac7395" stroke-width="3.2"/>
 <path d="M31 55 42 24q6-13 33-13 29-2 39 13l13 31q-40 15-96 0Z" fill="#ffe0df" stroke="#ac7395" stroke-width="3.2"/>
 <path d="M37 43q43 10 84-1l5 12q-41 13-93 0Z" fill="#d88eb5" stroke="#b676a3" stroke-width="2"/>
 <path d="M52 29q11-11 28-12m-61 46q22 5 49 4" fill="none" stroke="#fff6e6" stroke-width="3.2"/>
 ${petal(102,46,"#eaa2c4")}${petal(116,49,"#ffca92")}
 `,350,12,130),
 hat("gatinho","Gorro gatinho",false,`
 <path d="M35 52 27 13q-2-8 6-5l30 15q19-4 36 0l29-15q8-3 6 5l-8 39Z" fill="#bea2da" stroke="#795a9a" stroke-width="3.3"/>
 <path d="m37 18 15 10-11 7Zm86 0-15 10 11 7Z" fill="#eed0e5" stroke="#a57cb4" stroke-width="1.7"/>
 <path d="M34 53q4-23 23-29 35-10 53 2 16 10 17 30Z" fill="#d2afe5" stroke="#795a9a" stroke-width="3.3"/>
 <path d="M29 54q2-5 11-5h84q10 0 10 8v4q0 8-11 9H41q-12 0-12-9Z" fill="#b385cf" stroke="#795a9a" stroke-width="3.3"/>
 <path d="M63 57h.1m34 0h.1m-21 4 4 2 4-2" fill="none" stroke="#674982" stroke-width="2.9"/>
 <path d="M43 57l10 3m-10 3 10 1m64-7-10 3m10 3-10 1" fill="none" stroke="#edcde9" stroke-width="1.8"/>
 `,372,8,134),
 hat("chapeuzinho","Boina com laço",false,`
 <path d="M26 54q-12-15 8-29Q58 7 89 12q42 6 46 35 2 11-12 16-29 13-77 3Z" fill="#e98da4" stroke="#ad607d" stroke-width="3.3"/>
 <path d="M34 35q15-14 33-15m-6-6 3-7" fill="none" stroke="#ffc8cc" stroke-width="4"/>
 <path d="M29 53q51 13 99-2l-7 13q-39 13-79 2Z" fill="#c86c91" stroke="#ad607d" stroke-width="2.5"/>
 <path d="M103 49q-17-16-22-7-4 7 0 14 5 5 22-4m2-3q18-15 23-7 3 9-2 15-6 4-21-5" fill="#fff2c9" stroke="#aa6d84" stroke-width="2.1"/>
 <circle cx="104" cy="50" r="5" fill="#f9d7a1" stroke="#aa6d84" stroke-width="1.8"/>
 `,314,17,121),
 hat("palha","Chapéu de palha",false,`
 <path d="M32 48q-25-2-26 7-1 14 73 17 74-1 75-17-2-10-25-7Z" fill="#f6d58b" stroke="#a9865f" stroke-width="3.2"/>
 <path d="M36 54 46 24q5-10 34-10 26 1 33 11l13 29q-43 12-90 0Z" fill="#fff0b4" stroke="#a9865f" stroke-width="3.2"/>
 <path d="M42 38q36 8 76 0l6 13q-42 12-87 1Z" fill="#7eb7ad" stroke="#67958e" stroke-width="2"/>
 <path d="M51 26q12-5 28-5m-65 37q28 11 75 7m26-2 25-5" fill="none" stroke="#e5b975" stroke-width="2.6"/>
 <path d="m99 48-6 12 7-1 3 5 4-13Z" fill="#76b7aa" stroke="#67958e" stroke-width="1.6"/>
 ${petal(108,45,"#fff6de")}
 `,353,16,124),
 hat("aviadora","Chapéu lavanda",false,`
 <path d="M26 46q1-31 24-35l49 2q23 0 33 29l-4 17H29Z" fill="#aaafe6" stroke="#6d73ad" stroke-width="3.2"/>
 <path d="M49 16q8 5 9 29m42-27q-6 5-8 25" fill="none" stroke="#d0cff6" stroke-width="2.6"/>
 <path d="M29 42q50 12 105 0l9 18q4 10-14 10H31q-16 0-14-8Z" fill="#8e91ce" stroke="#6d73ad" stroke-width="3.1"/>
 <path d="M28 58q43 13 105 0" fill="none" stroke="#bebdeb" stroke-width="3"/>
 <path d="M75 25q5 2 6 7 1-5 6-7 3 7-6 11-9-4-6-11Z" fill="#ffe3ed" stroke="#827bad" stroke-width="1.7"/>
 `,322,15,127)
]);
