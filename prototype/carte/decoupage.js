// Grand redécoupage (tâche 247, règles dans docs/REGLES.md, « Le nouveau cadre » et « Le grand redécoupage »).
// - toute la carte est coupée en quartiers : petits en ville (beaucoup de maisons), grands à la campagne ;
// - trois secteurs, un par joueur, autour de sa base : personne ne se marche dessus ;
// - 55 quartiers par joueur, 100 soldats chacun : tout le monde a le même nombre de soldats aux grands moments ;
// - avant Attila, chacun prend le chemin de sa mission et les quartiers qui touchent le territoire d'Attila (pour l'encercler) ;
//   ces premiers quartiers sont plus grands, et leur nombre (le même pour tous) fixe le moment d'Attila ;
// - ensuite : le reste d'Aubagne, puis la périphérie. Chaque quartier touche un quartier déjà pris (de proche en proche).
(function(root){
const PAR_JOUEUR=55, SOLDATS=100;
const TEXTES={
  attila:['Attila, à trois','Attila tient la mairie, les stades, le lycée, l\'hôpital et le commissariat. Encerclé, il doit affronter les trois joueurs ensemble.'],
  triade:['La triade','Chacun affronte un membre de la triade et se fait écraser. Son mentor meurt pour le sauver et lui laisse son objet unique.'],
  g1:['La 1ʳᵉ guerre','Sans prévenir, la guerre arrive aux portes de la ville. (La guerre se jouera plus tard en bataille rangée ; pour l\'instant, elle compte comme gagnée.)'],
  g2:['La 2ᵉ guerre et les sauveurs','Une bataille impossible, une défaite, puis le sauveur arrive et donne sa leçon. On rejoue et on gagne.'],
  g3:['La 3ᵉ guerre','Une guerre plus dure encore. (À jouer plus tard en bataille rangée ; pour l\'instant, elle compte comme gagnée.)'],
  g4:['La 4ᵉ guerre','La dernière guerre avant la triade. (À jouer plus tard en bataille rangée ; pour l\'instant, elle compte comme gagnée.)'],
  vengeance:['La vengeance contre la triade','Chacun affronte le membre de la triade qui a tué son mentor. Puis vient Nostradamus…'],
};
// les tyrans entre deux grands moments (les mêmes pour les trois joueurs), avec leur difficulté
const GROUPES=[[],[],[['Dong Zhuo',4],['Hernán Cortés',5],['Francisco Pizarro',5]],[['Sylla',6],['Cao Cao',6],['Basile II',6]],
  [['Bai Qi',7],['Hulagu',7],['Oda Nobunaga',7]],[['Tamerlan',8],['Nader Shah',8],['Charlemagne',8],['Jules César',8]],
  [['Alexandre le Grand',9],['Gengis Khan',9],['Napoléon',9],['Staline',9],['Hitler',9]]];
const PORTES=[],TYRANS={},ATTILA={nom:'Attila',type:'tyran',diff:4,soldats:2000,texte:'le premier tyran commun, battu à trois'};
// NA : nombre de quartiers avant Attila (le chemin de la mission + l'encerclement), le même pour les trois joueurs
function regler(NA){
  NA=Math.max(6,Math.min(20,NA|0));
  const n=[NA,NA+5,NA+10,NA+15,Math.max(35,NA+20),50,55];
  PORTES.length=0;['attila','triade','g1','g2','g3','g4','vengeance'].forEach((k,i)=>PORTES.push({n:n[i],titre:TEXTES[k][0],texte:TEXTES[k][1]}));
  for(const k in TYRANS)delete TYRANS[k];
  GROUPES.forEach((g,i)=>{if(!g.length)return;const a=n[i-1],b=n[i],pas=Math.max(1,Math.floor((b-a)/g.length));
    g.forEach((t,k)=>{const r=b-(g.length-1-k)*pas;if(r>a)TYRANS[r]=t;});});
  ATTILA.soldats=NA*SOLDATS*4;   // un peu plus que les trois armées réunies
  return NA;
}
regler(8);
const ENNEMI_PERSO={Ayoub:'Kyou',Mathieu:'Henry Morgan',Nico:'le Comte'};

function difficulte(r){const n=PORTES.map(p=>p.n);return r<=4?1:r<=n[0]?2:r<=n[1]?3:r<=n[2]?4:r<=n[3]?5:r<=n[4]?6:r<=n[5]?7:8;}
function rarete(d){return d<=2?'commun':d<=4?'rare':d<=6?'épique':'légendaire';}
const arrondi=v=>Math.max(50,Math.round(v/10)*10);

// L'adversaire qui tient le quartier n° r du secteur du joueur.
function adversaire(r,joueur){
  const avant=(r-1)*SOLDATS;   // soldats du joueur quand il attaque ce quartier
  if(r===1)return null;
  if(r===2)return {nom:'Ray Dark',type:'fiction',diff:1,soldats:60,texte:'le premier adversaire, le même pour tout le monde'};
  if(r===5)return {nom:ENNEMI_PERSO[joueur]||'son propre ennemi',type:'ennemi',diff:2,soldats:500,texte:'trop fort la première fois (défaite prévue), battu après le tutoriel'};
  if(TYRANS[r])return {nom:TYRANS[r][0],type:'tyran',diff:TYRANS[r][1],soldats:arrondi(avant*1.1),texte:'tyran'};
  const d=difficulte(r);
  return {nom:'un personnage du gacha',type:'gacha',diff:d,rarete:rarete(d),soldats:arrondi(avant*0.7),texte:'personnage '+rarete(d)};
}
function porteAvant(r){return PORTES.find(p=>p.n===r-1)||null;}

function hasard(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

// k-moyennes pondérées : K centres qui regroupent chacun à peu près le même poids
function kmoyennes(P,W,K,R,iter){
  let tot=0;for(const w of W)tot+=w;
  const C=[],dm=new Float64Array(P.length).fill(Infinity);
  let t=R()*tot,i=0;while(i<P.length-1&&(t-=W[i])>0)i++;C.push(P[i].slice());
  while(C.length<K){
    const c=C[C.length-1];let s=0;for(let q=0;q<P.length;q++){dm[q]=Math.min(dm[q],(P[q][0]-c[0])**2+(P[q][1]-c[1])**2);s+=dm[q]*W[q];}
    t=R()*s;i=0;while(i<P.length-1&&(t-=dm[i]*W[i])>0)i++;C.push(P[i].slice());
  }
  const lab=new Int32Array(P.length);
  for(let it=0;it<iter;it++){
    for(let q=0;q<P.length;q++){let b=0,bv=Infinity;for(let k=0;k<K;k++){const v=(P[q][0]-C[k][0])**2+(P[q][1]-C[k][1])**2;if(v<bv){bv=v;b=k;}}lab[q]=b;}
    const sx=new Float64Array(K),sz=new Float64Array(K),n=new Float64Array(K);
    for(let q=0;q<P.length;q++){const w=W[q];sx[lab[q]]+=P[q][0]*w;sz[lab[q]]+=P[q][1]*w;n[lab[q]]+=w;}
    for(let k=0;k<K;k++)if(n[k])C[k]=[sx[k]/n[k],sz[k]/n[k]];
  }
  return {C,lab};
}

// pts : [[x,z]…] et poids : [w…] (bâtiments = beaucoup de poids, campagne = peu) ; departs, ancres : un point par joueur ;
// reserve(x,z) -> numéro du joueur à qui ce morceau revient d'office (ou -1). Rend {centres, secteur}.
function decouper(pts,poids,departs,Delaunay,K=PAR_JOUEUR,ancres=null,reserve=null){
  const J=departs.length,N=pts.length;if(N<J*K*3)return null;
  // 1. petites cellules, puis trois secteurs d'un seul tenant et de même poids, qui grandissent depuis les bases
  const U=departs.map((s,j)=>{if(!ancres)return [0,0];const l=dist(ancres[j],s)||1;return [(ancres[j][0]-s[0])/l,(ancres[j][1]-s[1])/l];});
  const cout=(p,j)=>dist(p,departs[j])-0.6*((p[0]-departs[j][0])*U[j][0]+(p[1]-departs[j][1])*U[j][1]);
  const M=Math.min(900,Math.floor(N/12));
  const {C:MC,lab:cel}=kmoyennes(pts,poids,M,hasard(7),8);
  const pc=new Float64Array(M);for(let i=0;i<N;i++)pc[cel[i]]+=poids[i];
  const dm=Delaunay.from(MC),aQui=new Int32Array(M).fill(-1),taille=new Float64Array(J);
  if(reserve)for(let m=0;m<M;m++){const j=reserve(MC[m][0],MC[m][1]);if(j>=0&&pc[m]){aQui[m]=j;taille[j]+=pc[m];}}
  for(let j=0;j<J;j++){let b=-1,bv=Infinity;for(let m=0;m<M;m++)if(aQui[m]<0&&pc[m]){const v=dist(MC[m],departs[j]);if(v<bv){bv=v;b=m;}}if(b>=0){aQui[b]=j;taille[j]+=pc[b];}}
  let libres=0;for(let m=0;m<M;m++)if(aQui[m]<0&&pc[m])libres++;
  const bloque=new Array(J).fill(false);
  while(libres>0){
    let j=-1;for(let k=0;k<J;k++)if(!bloque[k]&&(j<0||taille[k]<taille[j]))j=k;
    if(j<0){for(let m=0;m<M;m++)if(aQui[m]<0&&pc[m]){let b=0;for(let k=1;k<J;k++)if(cout(MC[m],k)<cout(MC[m],b))b=k;aQui[m]=b;taille[b]+=pc[m];}break;}
    let best=-1,bv=Infinity;
    for(let m=0;m<M;m++)if(aQui[m]===j)for(const v of dm.neighbors(m))if(aQui[v]<0&&pc[v]){const c=cout(MC[v],j);if(c<bv){bv=c;best=v;}}
    if(best<0){bloque[j]=true;continue;}
    aQui[best]=j;taille[j]+=pc[best];libres--;
  }
  // 2. dans chaque secteur, K quartiers de même poids
  const centres=[],secteur=[];
  for(let j=0;j<J;j++){
    const Q=[],Wq=[];for(let i=0;i<N;i++)if(aQui[cel[i]]===j){Q.push(pts[i]);Wq.push(poids[i]);}
    if(Q.length<K)return null;
    const {C}=kmoyennes(Q,Wq,K,hasard(243+j),25);
    for(const c of C){centres.push(c);secteur.push(j);}
  }
  return {centres,secteur};
}

// Numérotation, une fois les vraies frontières connues.
// Q : [{secteur, c:[x,z], vois:[indices], peri (hors d'Aubagne), attila (touche son territoire)}] ;
// bases[j] et cibles[j] (indices des quartiers des objectifs de mission).
// Rend {rang, phase1 (avant Attila), NA}.
function classer(Q,bases,cibles){
  const J=bases.length,rang=new Array(Q.length).fill(null),phase1=new Array(Q.length).fill(false);
  const d2=(a,b)=>dist(Q[a].c,Q[b].c);
  function dijkstra(j,depart){ // plus courts chemins dans le secteur
    const D=new Map(),prec=new Map(),fait=new Set();for(const s of depart)D.set(s,0);
    for(;;){let u=-1,uv=Infinity;for(const [k,v] of D)if(!fait.has(k)&&v<uv){uv=v;u=k;}if(u<0)break;fait.add(u);
      for(const v of Q[u].vois)if(Q[v].secteur===j&&!fait.has(v)){const nv=uv+d2(u,v);if(nv<(D.has(v)?D.get(v):Infinity)){D.set(v,nv);prec.set(v,u);}}}
    return {D,prec};
  }
  const avant=[];
  for(let j=0;j<J;j++){
    const s=bases[j],set=new Set([s]);if(s==null){avant.push(set);continue;}
    const {prec}=dijkstra(j,[s]);
    const ajouterChemin=t=>{let u=t;const vu=new Set();while(u!==undefined&&u!==s&&!vu.has(u)){vu.add(u);set.add(u);u=prec.get(u);}};
    for(const t of cibles[j]||[])if(t!=null)ajouterChemin(t);
    Q.forEach((q,i)=>{if(q.secteur===j&&q.attila)ajouterChemin(i);});
    avant.push(set);
  }
  const NA=regler(Math.max(...avant.map(s=>s.size)));
  for(let j=0;j<J;j++){   // le même nombre pour tous : on complète avec les quartiers d'Aubagne les plus proches
    const set=avant[j];
    while(set.size<NA){const {D}=dijkstra(j,[...set]);let u=-1;
      for(const [k,v] of D)if(!set.has(k)&&(u<0||(Q[k].peri-Q[u].peri||v-D.get(u))<0))u=k;
      if(u<0)break;set.add(u);}
  }
  for(let j=0;j<J;j++){
    const ids=Q.map((q,i)=>i).filter(i=>Q[i].secteur===j);if(!ids.length||bases[j]==null)continue;
    const fait=new Set(),D=new Map([[bases[j],0]]);let r=0;
    const etapes=[i=>avant[j].has(i),i=>!avant[j].has(i)&&!Q[i].peri,i=>!avant[j].has(i)&&Q[i].peri];
    for(const dans of etapes){
      let reste=ids.filter(i=>dans(i)&&!fait.has(i));
      while(reste.length){
        let u=-1,uv=Infinity;for(const i of reste){const v=D.has(i)?D.get(i):Infinity;if(v<uv){uv=v;u=i;}}
        if(u<0){u=reste[0];for(const i of reste)if(d2(i,bases[j])<d2(u,bases[j]))u=i;uv=d2(u,bases[j])+1e7;}
        fait.add(u);rang[u]=++r;phase1[u]=avant[j].has(u);reste=reste.filter(i=>i!==u);
        for(const v of Q[u].vois)if(Q[v].secteur===j&&!fait.has(v)){const nv=uv+d2(u,v);if(nv<(D.has(v)?D.get(v):Infinity))D.set(v,nv);}
      }
    }
  }
  return {rang,phase1,NA};
}

const api={ATTILA,PAR_JOUEUR,SOLDATS,PORTES,TYRANS,regler,adversaire,porteAvant,decouper,classer};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ShinDecoupage=api;
})(this);
