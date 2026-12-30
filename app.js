/* Undercover Notes — moteur complet côté navigateur */
const $=s=>document.querySelector(s);
const app={players:[], undercoverCount:1, difficulty:"normal", duration:180, topic:null, round:1, phase:"home",
scores:{}, sound:true, selectedVote:null, votes:{}, eliminated:[], topicCategories:["classique","dejan te","relations"]};

const TOPICS=[{"icon": "🌮", "name": "Tacos", "question": "Quel ingrédient ou accompagnement rend ce plat meilleur ?", "category": "classique"}, {"icon": "✈️", "name": "Voyages", "question": "Quelle destination te ferait le plus rêver ?", "category": "classique"}, {"icon": "🎬", "name": "Films", "question": "Quel film conseillerais-tu à quelqu’un ?", "category": "classique"}, {"icon": "⚽", "name": "Sport", "question": "Quel sport aimerais-tu essayer ?", "category": "classique"}, {"icon": "🍕", "name": "Pizza", "question": "Quelle garniture choisirais-tu en premier ?", "category": "classique"}, {"icon": "🎮", "name": "Jeux vidéo", "question": "Quel jeu pourrais-tu recommander ?", "category": "classique"}, {"icon": "🏫", "name": "École", "question": "Quelle matière préfères-tu ou détestes-tu ?", "category": "classique"}, {"icon": "💼", "name": "Métiers", "question": "Quel métier te semble le plus intéressant ?", "category": "classique"}, {"icon": "🎵", "name": "Musique", "question": "Quel style musical met le plus d’ambiance ?", "category": "classique"}, {"icon": "☀️", "name": "Vacances", "question": "Quelle activité choisirais-tu en vacances ?", "category": "classique"}, {"icon": "🐶", "name": "Animaux", "question": "Quel animal aimerais-tu avoir ?", "category": "classique"}, {"icon": "👟", "name": "Mode", "question": "Quel vêtement est le plus polyvalent ?", "category": "classique"}, {"icon": "🍫", "name": "Goûters", "question": "Quel goûter choisirais-tu ?", "category": "classique"}, {"icon": "📱", "name": "Téléphones", "question": "Quelle application utilises-tu le plus ?", "category": "classique"}, {"icon": "🎂", "name": "Anniversaires", "question": "Quel cadeau ferait vraiment plaisir ?", "category": "classique"}, {"icon": "🚗", "name": "Voitures", "question": "Quelle voiture te ferait rêver ?", "category": "classique"}, {"icon": "🏠", "name": "Maison", "question": "Quelle pièce est la plus importante ?", "category": "classique"}, {"icon": "☕", "name": "Boissons", "question": "Quelle boisson choisis-tu au quotidien ?", "category": "classique"}, {"icon": "🌦️", "name": "Météo", "question": "Quelle météo est idéale pour toi ?", "category": "classique"}, {"icon": "📚", "name": "Livres", "question": "Quel genre de livre pourrais-tu lire ?", "category": "classique"}, {"icon": "🎨", "name": "Art", "question": "Quelle forme d’art préfères-tu ?", "category": "classique"}, {"icon": "🍔", "name": "Fast-food", "question": "Quel fast-food choisirais-tu ?", "category": "classique"}, {"icon": "🏖️", "name": "Plage", "question": "Qu’est-ce qui est indispensable à la plage ?", "category": "classique"}, {"icon": "🎁", "name": "Cadeaux", "question": "Quel cadeau est toujours une bonne idée ?", "category": "classique"}, {"icon": "🧳", "name": "Bagages", "question": "Quel objet ne faut-il jamais oublier en voyage ?", "category": "classique"}, {"icon": "🐱", "name": "Chats", "question": "Quelle qualité rend un chat attachant ?", "category": "classique"}, {"icon": "🏀", "name": "Basket", "question": "Quel poste ou rôle semble le plus intéressant ?", "category": "classique"}, {"icon": "🧁", "name": "Desserts", "question": "Quel dessert est difficile à refuser ?", "category": "classique"}, {"icon": "🎤", "name": "Concerts", "question": "Quel artiste aimerais-tu voir sur scène ?", "category": "classique"}, {"icon": "🌆", "name": "Villes", "question": "Qu’est-ce qui rend une ville agréable ?", "category": "classique"}, {"icon": "🧠", "name": "Idées absurdes", "question": "Quel objet banal serait hilarant s’il devenait obligatoire ?", "category": "dejan te"}, {"icon": "💀", "name": "Humour noir", "question": "Quel personnage fictif ferait le pire présentateur météo ?", "category": "dejan te"}, {"icon": "🧨", "name": "Catastrophes imaginaires", "question": "Quel petit imprévu pourrait déclencher un chaos monumental ?", "category": "dejan te"}, {"icon": "🐸", "name": "Animaux complètement fous", "question": "Quel animal ferait le meilleur patron ?", "category": "dejan te"}, {"icon": "👑", "name": "Rois imaginaires", "question": "Quelle règle absurde imposerais-tu à ton royaume ?", "category": "dejan te"}, {"icon": "🧟", "name": "Zombies", "question": "Quel lieu serait le plus inattendu comme refuge ?", "category": "dejan te"}, {"icon": "🦹", "name": "Méchants de fiction", "question": "Quel méchant ferait le meilleur colocataire ?", "category": "dejan te"}, {"icon": "🍌", "name": "Objets ridicules", "question": "Quel objet mérite un musée à lui tout seul ?", "category": "dejan te"}, {"icon": "🚽", "name": "Situations improbables", "question": "Quelle invention inutile deviendrait étonnamment populaire ?", "category": "dejan te"}, {"icon": "🎪", "name": "Scénarios impossibles", "question": "Quel talent inutile serait le plus impressionnant ?", "category": "dejan te"}, {"icon": "🧪", "name": "Expériences farfelues", "question": "Que faudrait-il absolument ne pas mélanger ?", "category": "dejan te"}, {"icon": "🌪️", "name": "Chaos total", "question": "Quelle règle rendrait une journée complètement chaotique ?", "category": "dejan te"}, {"icon": "⚖️", "name": "Dilemmes impossibles", "question": "Quel choix entre deux avantages opposés serait le plus difficile ?", "category": "dejan te"}, {"icon": "🔥", "name": "Choix scandaleux", "question": "Quelle opinion anodine pourrait lancer un débat interminable ?", "category": "dejan te"}, {"icon": "🤯", "name": "Questions qui divisent", "question": "Quel débat du quotidien ne sera jamais réglé ?", "category": "dejan te"}, {"icon": "💬", "name": "Premier rendez-vous", "question": "Quel détail rend un premier rendez-vous mémorable ?", "category": "relations"}, {"icon": "💌", "name": "Messages", "question": "Quel message donne le plus envie de répondre ?", "category": "relations"}, {"icon": "🌹", "name": "Romance", "question": "Quel geste romantique est le plus touchant ?", "category": "relations"}, {"icon": "🤝", "name": "Confiance", "question": "Qu’est-ce qui construit la confiance ?", "category": "relations"}, {"icon": "🫶", "name": "Amitié", "question": "Quelle qualité compte le plus chez un ami ?", "category": "relations"}, {"icon": "💞", "name": "Compatibilité", "question": "Quel centre d’intérêt rapproche le plus deux personnes ?", "category": "relations"}, {"icon": "🎁", "name": "Petites attentions", "question": "Quelle petite attention fait plaisir ?", "category": "relations"}, {"icon": "🗣️", "name": "Communication", "question": "Quelle qualité rend une conversation agréable ?", "category": "relations"}, {"icon": "🙈", "name": "Timidité", "question": "Quelle situation demande le plus de courage ?", "category": "relations"}, {"icon": "📅", "name": "Sorties à deux", "question": "Quelle sortie est idéale pour apprendre à se connaître ?", "category": "relations"}, {"icon": "💐", "name": "Compliments", "question": "Quel compliment est le plus sincère ?", "category": "relations"}, {"icon": "🧩", "name": "Différences", "question": "Quelle différence peut enrichir une relation ?", "category": "relations"}, {"icon": "⏳", "name": "Patience", "question": "Dans quelle situation faut-il savoir attendre ?", "category": "relations"}, {"icon": "🧭", "name": "Valeurs", "question": "Quelle valeur est indispensable dans une relation ?", "category": "relations"}, {"icon": "✨", "name": "Dilemmes relationnels", "question": "Quel compromis est le plus difficile à faire ?", "category": "relations"}];

function save(){localStorage.setItem("ucn",JSON.stringify({players:app.players,undercoverCount:app.undercoverCount,difficulty:app.difficulty,duration:app.duration,round:app.round,scores:app.scores,eliminated:app.eliminated,topicCategories:app.topicCategories}));}
function load(){try{const x=JSON.parse(localStorage.getItem("ucn"));if(x)Object.assign(app,x)}catch{}}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function toast(t){const x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),1800)}
function beep(freq=440,dur=.08){if(!app.sound)return;try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;o.connect(g);g.connect(c.destination);g.gain.value=.04;o.start();o.stop(c.currentTime+dur)}catch{}}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function render(html){$("#screen").innerHTML=`<div class="fade">${html}</div>`;window.scrollTo(0,0)}
function initials(n){return (n.trim()[0]||"?").toUpperCase()}

function home(){
 app.phase="home";
 render(`<section class="hero">
   <div style="font-size:58px">🕵️</div><h1>Undercover<br><span style="color:#c4b5fd">Notes</span></h1>
   <p>Un jeu de déduction où personne ne connaît la note des autres… et où même l’Undercover ignore qu’il l’est.</p>
   <button class="btn" id="newGame">🎲 Nouvelle partie</button>
   <button class="btn secondary" id="continue">↩️ Reprendre la partie</button>
   <div class="card" style="text-align:left"><b>Comment ça marche ?</b><p class="muted">Les Villageois reçoivent la même note. Les Undercover reçoivent des notes proches mais différentes. Discutez du thème, puis votez.</p></div>
 </section>`);
 $("#newGame").onclick=setup;
 $("#continue").onclick=()=>app.players.length?setup(true):toast("Aucune partie sauvegardée");
}
function setup(existing=false){
 app.players=app.players.map(p=>p?.name??p);
 if(!existing){app.players=[];app.scores={};app.eliminated=[];app.round=1}
 render(`<h2>⚙️ Configuration</h2><p class="muted">Crée une partie de 3 à 10 joueurs.</p>
 <div class="card">
   <label>Nombre de joueurs</label><div class="grid3" id="countBtns">${[3,4,5,6,7,8,9,10].map(n=>`<button class="tab ${app.players.length===n?"active":""}" data-n="${n}">${n}</button>`).join("")}</div>
   <label>Undercover</label><select id="uc" class="select">${Array.from({length:Math.max(1,Math.floor((app.players.length||5)-1)/2)},(_,i)=>`<option value="${i+1}">${i+1} Undercover</option>`).join("")}</select>
   <label>Difficulté des notes</label><select id="difficulty" class="select">
     <option value="easy">Facile — écarts visibles</option><option value="normal">Moyen — écart modéré</option><option value="hard">Difficile — très proche</option><option value="chaos">Subtil — écart variable</option>
   </select>
   <div class="card">
     <div class="two" style="align-items:center"><h3>🅳 Thématiques D</h3><span class="pill">60 thèmes</span></div>
     <p class="muted">Choisis les catégories autorisées. Le thème et sa question resteront toujours dans la même catégorie pendant une manche.</p>
     <label class="vote-option"><input type="checkbox" class="topic-cat" value="classique" checked> 🎬 Classiques (30)</label>
     <label class="vote-option"><input type="checkbox" class="topic-cat" value="dejan te" checked> 🤪 Complètement déjantés (15)</label>
     <label class="vote-option"><input type="checkbox" class="topic-cat" value="relations" checked> 💬 Relations et dilemmes (15)</label>
   </div>
   <label>Temps de discussion</label><select id="duration" class="select">${[60,90,120,180,240,300].map(x=>`<option value="${x}">${x/60} min</option>`).join("")}</select>
 </div>
 <div class="card"><h3>👥 Joueurs</h3><div id="players"></div></div>
 <button class="btn" id="start">🚀 Lancer la partie</button>
 <button class="btn secondary" id="back">Retour</button>`);
 let count=app.players.length||5;
 const draw=()=>{
   $("#players").innerHTML=Array.from({length:count},(_,i)=>`<div class="player-row"><span class="avatar">${initials(app.players[i]||`Joueur ${i+1}`)}</span><input class="input pname" data-i="${i}" value="${esc(app.players[i]||`Joueur ${i+1}`)}" maxlength="18" aria-label="Nom joueur ${i+1}"></div>`).join("");
   document.querySelectorAll(".pname").forEach(x=>x.oninput=()=>{app.players[+x.dataset.i]=x.value});
 };
 $("#countBtns").onclick=e=>{const b=e.target.closest("[data-n]");if(!b)return;count=+b.dataset.n;draw();document.querySelectorAll("#countBtns .tab").forEach(x=>x.classList.toggle("active",+x.dataset.n===count));};
 $("#uc").value=Math.min(app.undercoverCount,Math.max(1,Math.floor((count-1)/2)));
 $("#difficulty").value=app.difficulty;$("#duration").value=app.duration;
 draw();
 $("#start").onclick=()=>{
   app.players=[...document.querySelectorAll(".pname")].map((x,i)=>x.value.trim()||`Joueur ${i+1}`);
   if(new Set(app.players.map(x=>x.toLowerCase())).size!==app.players.length)return toast("Les noms doivent être uniques");
   app.undercoverCount=+$("#uc").value;app.difficulty=$("#difficulty").value;app.duration=+$("#duration").value;
   app.topicCategories=[...document.querySelectorAll(".topic-cat:checked")].map(x=>x.value);
   if(!app.topicCategories.length)return toast("Choisis au moins une catégorie");
   if(app.undercoverCount>=app.players.length)return toast("Il faut garder des Villageois");
   app.scores={};app.eliminated=[];save();deal();beep(660);
 };
 $("#back").onclick=home;
}
function generateNotes(n,ucCount,diff){
 const base=rand(2,9);
 const cfg={easy:[2,4],normal:[1,2],hard:[1,1],chaos:[2,5]}[diff]||[1,2];
 const notes=Array(n).fill(base);
 const roles=shuffle([...Array(n).keys()]);
 const uc=roles.slice(0,ucCount);
 const used=new Set([base]);
 for(const i of uc){
   let candidates=[];
   for(let d=cfg[0];d<=cfg[1];d++){if(base-d>=1)candidates.push(base-d);if(base+d<=10)candidates.push(base+d)}
   if(diff==="chaos")for(let x=1;x<=10;x++)if(Math.abs(x-base)>=2)candidates.push(x);
   candidates=shuffle([...new Set(candidates.filter(x=>!used.has(x)))]);
   const note=candidates[0]??(base===10?9:base+1);notes[i]=note;used.add(note);
 }
 return {notes,uc};
}
function pickTopic(){
 const allowed=TOPICS.filter(t=>(app.topicCategories||["classique","dejan te","relations"]).includes(t.category));
 const pool=allowed.length?allowed:TOPICS;
 return pool[rand(0,pool.length-1)];
}
function deal(){
 const g=generateNotes(app.players.length,app.undercoverCount,app.difficulty);
 app.players=app.players.map((name,i)=>({name,note:g.notes[i],role:g.uc.includes(i)?"undercover":"village",alive:true}));
 app.current=0;app.phase="reveal";app.topic=pickTopic();save();reveal();
}
function reveal(){
 const p=app.players[app.current];
 render(`<div class="secret card"><div class="small">MANCHE ${app.round} · JOUEUR ${app.current+1}/${app.players.length}</div>
   <div class="cover">🔐</div><h2>${esc(p.name)}</h2><p class="muted">Passe le téléphone à cette personne.</p>
   <button class="btn" id="showNote">👁️ Révéler ma note</button>
   <div id="noteBox" class="hidden"><div class="note">${p.note}<span style="font-size:28px;letter-spacing:0">/10</span></div>
   <p><span class="pill">Ta note est secrète</span></p><button class="btn secondary" id="hide">🙈 Cacher la note</button></div>
 </div>`);
 $("#showNote").onclick=()=>{$("#noteBox").classList.remove("hidden");$("#showNote").classList.add("hidden");beep(520)};
 $("#hide").onclick=()=>{if(app.current<app.players.length-1){app.current++;save();reveal()}else{discussion()}};
}
let timerId=null,remaining=0;
function discussion(){
 clearInterval(timerId);remaining=app.duration;
 render(`<div class="center"><span class="pill">MANCHE ${app.round}</span><div class="topic">${app.topic.icon} ${app.topic.name}</div><div class="card"><span class="pill">QUESTION DU THÈME</span><h3>${esc(app.topic.question)}</h3><p class="muted">Répondez tous en restant dans ce thème.</p></div>
 <p class="muted">Parlez naturellement. Ne dites pas votre note.</p></div>
 <div class="card"><div id="timer" class="timer">${fmt(remaining)}</div><div class="bar"><i id="bar" style="width:100%"></i></div></div>
 <div class="card"><h3>💡 Idées pour discuter</h3><p class="muted">${esc(app.topic.question)}</p><button class="btn secondary" id="newTopic">🔄 Changer le thème</button></div>
 <button class="btn" id="voteBtn">🗳️ Passer au vote</button>`);
 $("#newTopic").onclick=()=>{app.topic=pickTopic();discussion()};
 $("#voteBtn").onclick=vote;
 timerId=setInterval(()=>{remaining--;const t=$("#timer"),b=$("#bar");if(!t)return clearInterval(timerId);t.textContent=fmt(remaining);b.style.width=Math.max(0,remaining/app.duration*100)+"%";t.classList.toggle("warn",remaining<=30);t.classList.toggle("danger",remaining<=10);if(remaining<=0){clearInterval(timerId);beep(180,.25);vote()}},1000);
}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function vote(){
 clearInterval(timerId);app.votes={};app.voteIndex=0;nextVote();
}
function nextVote(){
 const voters=app.players.filter(p=>p.alive);
 const voter=voters[app.voteIndex];
 const candidates=app.players.filter(p=>p.alive&&p.name!==voter.name);
 render(`<div class="center"><span class="pill">VOTE ${app.voteIndex+1}/${voters.length}</span><h2>🗳️ ${esc(voter.name)}</h2><p class="muted">Passe le téléphone à ${esc(voter.name)} et choisis secrètement.</p></div>
 <div class="card">${candidates.map(p=>`<label class="vote-option"><input type="radio" name="vote" value="${esc(p.name)}"><span class="avatar">${initials(p.name)}</span><b>${esc(p.name)}</b></label>`).join("")}</div>
 <button class="btn" id="submitVote">Confirmer mon vote</button>`);
 $("#submitVote").onclick=()=>{const v=document.querySelector('input[name="vote"]:checked');if(!v)return toast("Choisis quelqu'un");app.votes[v.value]=(app.votes[v.value]||0)+1;app.voteIndex++;beep(420);if(app.voteIndex<voters.length)nextVote();else results()};
}
function results(){
 const arr=Object.entries(app.votes).sort((a,b)=>b[1]-a[1]);const max=arr[0]?.[1]||0;const top=arr.filter(x=>x[1]===max).map(x=>x[0]);
 render(`<div class="center"><div style="font-size:54px">⚖️</div><h2>Résultat du vote</h2><p class="muted">${max} vote${max>1?"s":""} pour le premier.</p></div>
 <div class="card">${arr.map(([name,v])=>`<div class="result"><span class="avatar">${initials(name)}</span><b>${esc(name)}</b><span class="score">${v}</span></div>`).join("")}</div>
 <div class="card center">${top.length>1?`<h3>🤝 Égalité</h3><p class="muted">${top.map(esc).join(", ")} sont à égalité. Personne n'est éliminé.</p>`:`<h3>🎯 ${esc(top[0])}</h3><p class="muted">La personne la plus votée est révélée…</p>`}
 <button class="btn" id="revealResult">👀 Révéler</button></div>`);
 $("#revealResult").onclick=()=>resolveVote(top.length===1?top[0]:null);
}
function resolveVote(name){
 if(name){
   const p=app.players.find(x=>x.name===name);p.alive=false;app.eliminated.push(name);
   if(p.role==="undercover")app.scores.village=(app.scores.village||0)+1;else app.scores.undercover=(app.scores.undercover||0)+1;
 }
 const alive=app.players.filter(p=>p.alive),ucAlive=alive.filter(p=>p.role==="undercover").length,vAlive=alive.length-ucAlive;
 const win=ucAlive===0?"village":(ucAlive>=vAlive?"undercover":null);
 render(`<div class="center"><div style="font-size:60px">${name?"💥":"🤝"}</div>
 <h2>${name?esc(name):"Personne n'est éliminé"}</h2>
 ${name?`<div class="card"><div class="note" style="font-size:50px">${app.players.find(x=>x.name===name).note}/10</div><h3>${app.players.find(x=>x.name===name).role==="undercover"?"🕵️ UNDERCOVER":"👥 VILLAGEOIS"}</h3></div>`:""}
 ${win?`<div class="winner"><h2>${win==="village"?"🎉 Victoire des Villageois !":"🕵️ Victoire des Undercover !"}</h2><p>${win==="village"?"Tous les Undercover ont été trouvés.":"Les Undercover sont désormais majoritaires."}</p></div>`:""}
 </div>
 <div class="card"><h3>👥 Joueurs encore en jeu</h3>${alive.map(p=>`<div class="player-row"><span class="avatar">${initials(p.name)}</span><b>${esc(p.name)}</b><span class="pill" style="margin-left:auto">En jeu</span></div>`).join("")}</div>
 <button class="btn" id="next">${win?"🏆 Voir le récapitulatif":"➡️ Continuer"}</button>`);
 $("#next").onclick=()=>win?final():nextRound();
}
function nextRound(){app.round++;app.players.forEach(p=>{if(!p.alive)p.alive=false});app.topic=pickTopic();app.current=0;save();discussion()}
function final(){
 render(`<div class="center"><div style="font-size:62px">🏆</div><h1>Fin de partie</h1><p class="muted">Voici les rôles et les notes.</p></div>
 <div class="card">${app.players.map(p=>`<div class="result"><span class="avatar">${initials(p.name)}</span><div><b>${esc(p.name)}</b><div class="small">${p.role==="undercover"?"🕵️ Undercover":"👥 Villageois"} · ${p.note}/10</div></div><span class="score">${p.alive?"🟢":"⚫"}</span></div>`).join("")}</div>
 <div class="card"><h3>📊 Résumé</h3><p class="muted">Manches : ${app.round}</p><p>👥 Points Villageois : <b>${app.scores.village||0}</b></p><p>🕵️ Points Undercover : <b>${app.scores.undercover||0}</b></p></div>
 <button class="btn" id="again">🔁 Rejouer avec ces joueurs</button><button class="btn secondary" id="home">⌂ Accueil</button>`);
 $("#again").onclick=()=>{app.round=1;app.eliminated=[];app.players=app.players.map(p=>p.name);setup(true)};
 $("#home").onclick=home;
}
$("#homeBtn").onclick=home;$("#soundBtn").onclick=()=>{app.sound=!app.sound;$("#soundBtn").textContent=app.sound?"🔊":"🔇";toast(app.sound?"Son activé":"Son désactivé")};
load();$("#soundBtn").textContent=app.sound?"🔊":"🔇";home();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));