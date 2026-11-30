// Éditeur des zones (tâche 246) : déplacer, ajouter, supprimer, agrandir, réduire les zones, les nommer,
// choisir leur secteur et leur numéro. Le résultat est gardé comme brouillon dans ce navigateur, puis
// téléchargé en « zones.json » : une fois ce fichier rangé dans prototype/carte/, tout le monde a les mêmes zones.
(function(root){
function init(c){
  const {THREE,scene,camera,controls,renderer,ray,ndc,hAt,quartiers,JOUEURS,info,status,turf}=c;
  const E={actif:false};
  let sel=null,pts=null,pointSel=-1,poignees=[],centreP=null,ligne=null,glisse=null;

  // ---------- poignées (petits ronds toujours de la même taille à l'écran) ----------
  const tex=coul=>{const cv=document.createElement('canvas');cv.width=cv.height=32;const g=cv.getContext('2d');
    g.fillStyle=coul;g.strokeStyle='#000';g.lineWidth=3;g.beginPath();g.arc(16,16,12,0,7);g.fill();g.stroke();return new THREE.CanvasTexture(cv);};
  const T_PT=tex('#ffffff'),T_SEL=tex('#ff5a4a'),T_CENTRE=tex('#e3b54a');
  const poignee=(t,k)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,sizeAttenuation:false,transparent:true}));s.scale.set(k,k,1);s.renderOrder=30;scene.add(s);return s;};
  function effacerDessin(){poignees.forEach(s=>{scene.remove(s);s.material.dispose();});poignees=[];
    if(centreP){scene.remove(centreP);centreP.material.dispose();centreP=null;}
    if(ligne){scene.remove(ligne);ligne.geometry.dispose();ligne.material.dispose();ligne=null;}}
  const centre=()=>{let x=0,z=0;for(const p of pts){x+=p[0];z+=p[1];}return [x/pts.length,z/pts.length];};
  function dessiner(){
    if(!sel){effacerDessin();return;}
    if(poignees.length!==pts.length){effacerDessin();pts.forEach(()=>poignees.push(poignee(T_PT,.022)));centreP=poignee(T_CENTRE,.03);}
    pts.forEach((p,i)=>{poignees[i].position.set(p[0],hAt(p[0],p[1])+6,p[1]);poignees[i].material.map=i===pointSel?T_SEL:T_PT;poignees[i].userData.i=i;});
    const [cx,cz]=centre();centreP.position.set(cx,hAt(cx,cz)+8,cz);centreP.userData.centre=true;
    const v=[];pts.forEach(p=>v.push(p[0],hAt(p[0],p[1])+5,p[1]));
    if(ligne){scene.remove(ligne);ligne.geometry.dispose();ligne.material.dispose();}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    ligne=new THREE.LineLoop(g,new THREE.LineBasicMaterial({color:0xff5a4a,depthTest:false}));ligne.renderOrder=29;scene.add(ligne);
  }

  // ---------- passer d'un quartier aux points modifiables ----------
  function pointsDe(q){
    if(q.pts)return q.pts.map(p=>p.slice());
    let r=q.rings.reduce((a,b)=>b.length>a.length?b:a,q.rings[0]);   // le plus grand morceau
    try{const s=turf.simplify(turf.polygon([r]),{tolerance:8,highQuality:true});r=s.geometry.coordinates[0];}catch(e){}
    return r.slice(0,-1).map(p=>[p[0],p[1]]);
  }
  function appliquer(){ // les points modifiés deviennent la nouvelle forme du quartier
    if(!sel||pts.length<3)return;
    sel.pts=pts.map(p=>p.slice());sel.geo={type:'Polygon',coordinates:[[...sel.pts,sel.pts[0]].map(p=>p.slice())]};
    c.preparer(sel);c.apresModif();
  }

  // ---------- panneau ----------
  const SECT=[...JOUEURS.map(j=>[j.nom,'Secteur de '+j.nom]),['commun','Commun (centre-ville, Attila)'],['','Aucun (hors du jeu)']];
  function panneau(){
    info.innerHTML='';
    const h=document.createElement('b');h.textContent='✏ Éditer les zones';info.appendChild(h);
    const add=(html,cl)=>{const s=document.createElement('span');s.innerHTML=html;if(cl)s.className=cl;info.appendChild(s);return s;};
    const ligneB=()=>{const d=document.createElement('div');d.className='row';info.appendChild(d);return d;};
    const bt=(d,t,f,titre)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(titre)b.title=titre;b.addEventListener('click',f);d.appendChild(b);return b;};
    add(`<span class="k">Zones : ${c.source()}.</span>`);
    if(!sel)add('Clique sur une zone pour la modifier, ou crée-en une nouvelle.');
    else{
      add('<span class="k">Glisse les ronds blancs pour changer la forme, le rond doré pour déplacer toute la zone. Clique sur un rond pour le choisir (rouge).</span>');
      const champ=(label,el)=>{const l=document.createElement('label');l.style.display='grid';l.style.gap='2px';l.innerHTML=`<span class="k">${label}</span>`;l.appendChild(el);info.appendChild(l);};
      const nom=document.createElement('input');nom.value=sel.nom;nom.style.font='inherit';
      nom.addEventListener('change',()=>{sel.nom=nom.value.trim()||sel.nom;c.apresModif();});champ('Nom',nom);
      const sec=document.createElement('select');sec.style.font='inherit';
      SECT.forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;sec.appendChild(o);});
      sec.value=sel.commun?'commun':sel.secteur?sel.secteur.nom:'';
      const num=document.createElement('input');num.type='number';num.min=1;num.value=sel.rang||'';num.style.font='inherit';num.style.width='6em';
      const majSecteur=()=>{const v=sec.value,r=parseInt(num.value,10)||null;
        sel.commun=v==='commun';sel.secteur=JOUEURS.find(j=>j.nom===v)||null;sel.rang=sel.secteur?r:null;c.completer(sel);c.apresModif();};
      sec.addEventListener('change',majSecteur);num.addEventListener('change',majSecteur);
      champ('Secteur',sec);champ('Numéro dans le secteur (1 = la capitale)',num);
      let d=ligneB();
      bt(d,'Agrandir',()=>echelle(1.1),'+10 %');bt(d,'Réduire',()=>echelle(1/1.1),'−10 %');
      d=ligneB();
      bt(d,'＋ Point',ajouterPoint,'Ajoute un point au milieu du côté qui suit le point rouge (ou du plus long côté)');
      bt(d,'− Point',()=>{if(pointSel<0||pts.length<=3){status.textContent='Choisis d\'abord un rond (il devient rouge). Il faut garder au moins 3 points.';return;}pts.splice(pointSel,1);pointSel=-1;dessiner();appliquer();});
      d=ligneB();
      bt(d,'Supprimer la zone',()=>{if(!confirm(`Supprimer la zone « ${sel.nom} » ?`))return;quartiers.splice(quartiers.indexOf(sel),1);choisir(null);c.apresModif();});
    }
    let d=ligneB();
    bt(d,'Nouvelle zone',nouvelle);bt(d,'Renuméroter',()=>{renumeroter();c.apresModif();panneau();status.textContent='Chaque secteur est renuméroté depuis sa capitale (n° 1), de proche en proche.';},'Renumérote chaque secteur depuis sa capitale, de proche en proche');
    d=ligneB();
    bt(d,'Télécharger zones.json',telecharger,'Le fichier à envoyer à Claude pour que tout le monde ait ces zones');
    bt(d,'Annuler mes modifications',()=>{if(confirm('Revenir aux zones du site et oublier les modifications de ce navigateur ?')){c.effacerBrouillon();location.reload();}});
    d=ligneB();bt(d,'Terminer',sortir);
  }
  function echelle(k){const [cx,cz]=centre();pts=pts.map(([x,z])=>[cx+(x-cx)*k,cz+(z-cz)*k]);dessiner();appliquer();}
  function ajouterPoint(){
    let i=pointSel;
    if(i<0){let L=-1;pts.forEach((p,k)=>{const q=pts[(k+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l>L){L=l;i=k;}});}
    const a=pts[i],b=pts[(i+1)%pts.length];pts.splice(i+1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);pointSel=i+1;dessiner();appliquer();
  }
  function nouvelle(){
    const t=controls.target,r=120,j=sel&&sel.secteur||null;
    const q={nom:'Nouvelle zone',ville:'Aubagne',secteur:j,rang:null,commun:false};
    q.pts=[[t.x-r,t.z-r],[t.x+r,t.z-r],[t.x+r,t.z+r],[t.x-r,t.z+r]];q.geo={type:'Polygon',coordinates:[[...q.pts,q.pts[0]].map(p=>p.slice())]};
    c.completer(q);c.preparer(q);quartiers.push(q);c.apresModif();choisir(q);
    status.textContent='Nouvelle zone créée au centre de l\'écran : donne-lui un nom, un secteur et un numéro.';
  }
  // numéros : depuis la capitale (n° 1) de chaque secteur, de proche en proche
  function renumeroter(){
    for(const j of JOUEURS){
      const ids=quartiers.map((q,i)=>i).filter(i=>quartiers[i].secteur===j&&!quartiers[i].commun);if(!ids.length)continue;
      let s=ids.find(i=>quartiers[i].rang===1);if(s===undefined)s=ids[0];
      const d=new Map(ids.map(i=>[i,Infinity])),fait=new Set();d.set(s,0);let r=0;
      const dist=(a,b)=>Math.hypot(quartiers[a].c[0]-quartiers[b].c[0],quartiers[a].c[1]-quartiers[b].c[1]);
      while(fait.size<ids.length){
        let u=-1;for(const i of ids)if(!fait.has(i)&&(u<0||d.get(i)<d.get(u)))u=i;
        if(d.get(u)===Infinity){for(const i of ids)if(!fait.has(i)&&dist(i,s)<dist(u,s))u=i;d.set(u,1e9);}
        fait.add(u);quartiers[u].rang=++r;c.completer(quartiers[u]);
        for(const v of quartiers[u].vois||[])if(d.has(v)&&!fait.has(v)){const nv=d.get(u)+dist(u,v);if(nv<d.get(v))d.set(v,nv);}
      }
    }
  }
  function telecharger(){
    const txt=JSON.stringify(c.exporter());
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download='zones.json';
    document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);
    status.textContent='Fichier zones.json téléchargé : envoie-le à Claude pour que tout le monde ait ces zones.';
  }

  // ---------- choisir, entrer, sortir ----------
  function choisir(q){sel=q;pointSel=-1;pts=q?pointsDe(q):null;dessiner();panneau();}
  function entrer(){E.actif=true;c.cacherSelection();choisir(null);status.textContent='Mode édition : clique sur une zone pour la modifier.';}
  function sortir(){E.actif=false;sel=null;pts=null;effacerDessin();info.innerHTML='';status.textContent='Édition terminée. Les zones sont gardées dans ce navigateur ; « Télécharger zones.json » pour les envoyer à Claude.';}
  E.entrer=entrer;E.sortir=sortir;
  E.cliquer=q=>{if(q)choisir(q);};

  // ---------- glisser les poignées (avant les contrôles de la caméra) ----------
  const viser=e=>{const r=renderer.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);};
  const surPlan=(e,y)=>{viser(e);const p=new THREE.Vector3();return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-y),p)?[p.x,p.z]:null;};
  addEventListener('pointerdown',e=>{
    if(!E.actif||!sel||e.button!==0||e.target!==renderer.domElement)return;
    viser(e);const h=ray.intersectObjects([...poignees,centreP].filter(Boolean));if(!h.length)return;
    const o=h[0].object,y=o.position.y,depart=surPlan(e,y);if(!depart)return;
    glisse={o,y,depart,x0:e.clientX,y0:e.clientY,bouge:false,avant:pts.map(p=>p.slice())};
    controls.enabled=false;e.stopPropagation();e.preventDefault();
  },true);
  addEventListener('pointermove',e=>{
    if(!glisse)return;e.stopPropagation();
    if(Math.hypot(e.clientX-glisse.x0,e.clientY-glisse.y0)>3)glisse.bouge=true;if(!glisse.bouge)return;
    const p=surPlan(e,glisse.y);if(!p)return;const dx=p[0]-glisse.depart[0],dz=p[1]-glisse.depart[1];
    if(glisse.o.userData.centre)pts=glisse.avant.map(([x,z])=>[x+dx,z+dz]);
    else{const i=glisse.o.userData.i;pts[i]=[glisse.avant[i][0]+dx,glisse.avant[i][1]+dz];}
    dessiner();
  },true);
  addEventListener('pointerup',e=>{
    if(!glisse)return;e.stopPropagation();controls.enabled=true;
    const g=glisse;glisse=null;
    if(g.bouge)appliquer();else if(!g.o.userData.centre){pointSel=g.o.userData.i;dessiner();}
  },true);
  return E;
}
root.ShinEditeur={init};
})(this);
