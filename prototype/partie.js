// La partie du joueur, gardée dans ce navigateur (en attendant Supabase, tâche 86 : tout est rangé ici pour faciliter le passage).
// pris : numéros des quartiers pris dans son secteur (1 = le départ) ; moments : grands moments de l'histoire déjà joués
// (le nombre de quartiers de chaque « porte », voir carte/decoupage.js) ; faits : petites étapes (défaite contre son ennemi…).
(function(root){
const CLE='shin-partie-2',SOLDATS_PAR_QUARTIER=100;
const vide=()=>({joueur:null,pris:[],moments:[],faits:{}});
function lire(){try{const p=JSON.parse(localStorage.getItem(CLE)||'null');if(p&&p.joueur)return Object.assign(vide(),p);}catch(e){}return vide();}
function ecrire(p){try{localStorage.setItem(CLE,JSON.stringify(p));return true;}catch(e){return false;}}
function nouvelle(joueur){const p=Object.assign(vide(),{joueur,pris:[1]});ecrire(p);return p;}
function effacer(){try{localStorage.removeItem(CLE);}catch(e){}}
const soldats=p=>p.pris.length*SOLDATS_PAR_QUARTIER;
root.ShinPartie={CLE,lire,ecrire,nouvelle,effacer,soldats};
})(this);
