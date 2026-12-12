import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,signOut,onAuthStateChanged,setPersistence,browserSessionPersistence,browserLocalPersistence,signInAnonymously} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import {getFirestore,collection,doc,getDoc,getDocs,setDoc,onSnapshot,writeBatch,serverTimestamp,query,where,runTransaction} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyC53NFEo-0GzPeNOXBgdEKD845RiEv6OX0',authDomain:'theroscampaign-7abef.firebaseapp.com',projectId:'theroscampaign-7abef',storageBucket:'theroscampaign-7abef.firebasestorage.app',messagingSenderId:'700489147357',appId:'1:700489147357:web:a41f60555c71eaa2704c34'});
const db=getFirestore(app),auth=getAuth(app),DM_UID='PgOfKZaDjsYkIkSrccQqqKebCQf1';
const settings=doc(db,'combat','settings'),pub=collection(db,'initiative'),priv=collection(db,'privateInitiative'),ownership=collection(db,'playerOwnership');

export {db,auth,DM_UID,settings,pub,ownership,doc,getDoc,getDocs,setDoc,onSnapshot,runTransaction,query,where,onAuthStateChanged};
export const pools={"Lrac":[["Level 1 slots",4],["Level 2 slots",2],["Channel Divinity",2],["Divine Smite free cast",1],["Find Steed free cast",1],["Bless free cast",1],["Tasha's Hideous Laughter free casts",5],["Sustained Symbiosis",3],["Hit dice (d10)",5],["Phenax's Devotee",5],["Ephara's Devotee",0],["Mogis's Devotee",2],["Lay on Hands HP",25]],"Billiam":[["Level 1 slots",4],["Level 2 slots",3],["Level 3 slots",2],["Channel Divinity",2],["Eyes of the Grave",4],["Magic Initiate free cast",1],["Hit dice (d8)",5],["Erebos's Devotee",4],["Phenax's Devotee",2],["Obol of Renewal",1]],"Vida":[["Level 1 slots",4],["Level 2 slots",3],["Level 3 slots",2],["Sorcery Points",5],["Innate Sorcery",2],["Cloud's Jaunt",3],["Magic Initiate free cast",1],["Sorcerous Restoration",1],["Hit dice (d6)",5],["Karametra's Devotee",1],["Karametra's Votary",1],["Ephara's Devotee",1],["Kruphix's Devotee",1],["Phenax's Devotee",5]],"Ecosynth":[["Level 1 slots",4],["Level 2 slots",3],["Level 3 slots",2],["Wild Shape",2],["Natural Recovery",1],["Circle spell free cast",1],["Hit dice (d8)",5],["Nylea's Devotee",3],["Nylea's Votary",3],["Ephara's Devotee",1],["Klothys's Devotee",3],["Phenax's Devotee",1]],"Aristos":[["Level 1 slots",4],["Level 2 slots",3],["Level 3 slots",2],["Bardic Inspiration",3],["Hit dice (d8)",5],["Ephara's Devotee",2],["Phenax's Devotee",3]],"Cucumber":[["Psionic Energy dice",6],["Luck points",3],["Psychic Whispers free use",1],["Psionic die recovery",1],["Hit dice (d8)",5],["Phenax's Devotee",2],["Phenax's Votary",1],["Ephara's Devotee",1],["Karametra's Devotee",1]],"Celery":[["Level 1 slots",4],["Level 2 slots",3],["Level 3 slots",2],["Wild Shape",2],["Wild Resurgence slot recovery",1],["Hit dice (d8)",5],["Nylea's Devotee",4],["Phenax's Devotee",1],["Ephara's Devotee",1],["Kruphix's Devotee",1],["Protection of the Mother",1],["Karametra's Devotee",1]],"Shr'k":[["Rage",3],["Adrenaline Rush",3],["Relentless Endurance",1],["Hit dice (d12)",5],["Mogis's Devotee",2],["Phenax's Devotee",1]],"Gerry WithaGee":[["Level 1 slots",4],["Level 2 slots",2],["Lay on Hands HP",25],["Channel Divinity",2],["Divine Smite free cast",1],["Find Steed free cast",1],["Healing Hands",1],["Celestial Revelation",1],["Hit dice (d10)",5],["Kruphix's Devotee",1],["Phenax's Devotee",3],["Ephara's Devotee",1]]};
export const fields=['Inventory','Currency','Notes','Affiliations','Relationships','Objectives','Other'];
export function characterKey(e){return !e.hidden&&(!e.disposition||e.disposition==='party'||e.name==='Billiam')&&(e.characterKey||e.name) in pools?(e.characterKey||e.name):null}
export async function persistEntry(id){
 await runTransaction(db,async tx=>{
 const a=await tx.get(doc(pub,id)),b=await tx.get(doc(db,'encounterResources',id)),c=await tx.get(settings);
 if(!a.exists())return;const e=a.data(),key=characterKey(e);if(!key)return;
 const old=c.data()?.characterState?.[key]||{},values={...old.values,...b.data()?.values};
 const next={...old,values,...(Number.isInteger(e.hp)?{hp:e.hp}:{}),statuses:e.statuses||[]};
 if(JSON.stringify(old)===JSON.stringify(next))return;
 tx.set(settings,{characterState:{[key]:next}},{merge:true});
 });
}
export async function seedEntry(id){
 await runTransaction(db,async tx=>{
 const a=await tx.get(doc(pub,id)),b=await tx.get(doc(db,'encounterResources',id)),c=await tx.get(settings);
 if(!a.exists())return;const key=characterKey(a.data());if(!key)return;
 const saved=c.data()?.characterState?.[key]?.values||{},existing=b.data()?.values||{},values={...saved,...existing};
 if(JSON.stringify(values)!==JSON.stringify(existing))tx.set(doc(db,'encounterResources',id),{values});
 });
}
