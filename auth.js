/* I Love Maker - login / register (Firebase Auth + Firestore). No OTP. */
(()=>{
const g=document.createElement('div');g.id='gate';document.body.append(g);
const GG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.900 2.400 30.400 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.600 5.900c4.400-4.100 7-10.100 7-17.600z"/><path fill="#FBBC05" d="M10.500 28.700A14.500 14.500 0 0 1 9.500 24c0-1.600.3-3.200.8-4.700l-7.900-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.900l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>';
const ST=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
const MO=['January','February','March','April','May','June','July','August','September','October','November','December'];
const q=s=>g.querySelector(s),opt=(a,ph)=>`<option value="">${ph}</option>`+a.map((v,i)=>`<option value="${i+1}">${v}</option>`).join('');
const note=m=>{const e=q('#gm');if(e)e.textContent=m||''};
const err=e=>({'auth/invalid-credential':'Wrong Gmail ID or password.','auth/invalid-email':'Invalid email.','auth/email-already-in-use':'This email is already registered. Please login.','auth/weak-password':'Password must be at least 6 characters.','auth/popup-closed-by-user':'Login cancelled.','auth/network-request-failed':'No internet connection.'}[e.code]||e.message);
if(typeof firebase=='undefined'||FIREBASE_CONFIG.apiKey.startsWith('YOUR')){g.innerHTML='<div class="gbox"><img src="logo.png" alt=""><h2>I Love Maker</h2><p>'+(typeof firebase=='undefined'?'Internet is needed for login.':'Firebase is not set up yet. Fill js/firebase-config.js (see README).')+'</p></div>';return}
firebase.initializeApp(FIREBASE_CONFIG);const auth=firebase.auth(),db=firebase.firestore();let busy=false;
const show=h=>{g.style.display='flex';g.innerHTML=h};

function login(m){show(`<div class="gbox"><img src="logo.png" alt=""><h2>I Love Maker</h2><button class="b gg" id="gg">${GG} Continue with Google</button><p>or</p><input id="le" type="email" placeholder="Gmail ID"><input id="lp" type="password" placeholder="Password"><button class="b" id="lb">Login</button><p class="gmsg" id="gm">${m||''}</p><p><a href="#" id="lf">Forgot password?</a></p><p>New user? <a href="#" id="lr">Register</a></p></div>`);
q('#gg').onclick=()=>{if(window.AndroidBridge)AndroidBridge.googleSignIn();else auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>note(err(e)))};
q('#lb').onclick=()=>auth.signInWithEmailAndPassword(q('#le').value.trim(),q('#lp').value).catch(e=>note(err(e)));
q('#lf').onclick=e=>{e.preventDefault();const m=q('#le').value.trim();if(!m)return note('Enter your Gmail ID first.');auth.sendPasswordResetEmail(m).then(()=>note('Password reset link sent to your email.')).catch(x=>note(err(x)))};
q('#lr').onclick=e=>{e.preventDefault();register()}}
window.onNativeGoogle=t=>auth.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(t)).catch(e=>note(err(e)));
window.onNativeGoogleError=m=>note(m);

function register(u){const gu=!!u;show(`<div class="gbox"><h2>${gu?'Complete your profile':'Register'}</h2><div class="two"><input id="fn" placeholder="First name"><input id="ln" placeholder="Last name"></div><input id="nm" placeholder="Name"><input id="em" type="email" placeholder="Gmail ID" ${gu?'readonly':''}><input id="mb" type="tel" inputmode="numeric" maxlength="10" placeholder="Mobile number (10 digits)">${gu?'':'<input id="pw" type="password" placeholder="Password (min 6 characters)">'}<select id="stt"><option value="">State / UT</option>${ST.map(s=>`<option>${s}</option>`).join('')}</select><p class="mu">Date of birth</p><div class="three"><select id="dd">${opt(Array.from({length:31},(_,i)=>i+1),'Day')}</select><select id="mm">${opt(MO,'Month')}</select><select id="yy"><option value="">Year</option>${Array.from({length:601},(_,i)=>`<option>${1600+i}</option>`).join('')}</select></div><button class="b" id="rb">${gu?'Save & Continue':'Register'}</button><p class="gmsg" id="gm"></p>${gu?'<p><a href="#" id="lo2">Logout</a></p>':'<p><a href="#" id="lr">Back to login</a></p>'}</div>`);
let manual=false;const nm=q('#nm');nm.oninput=()=>manual=true;const auto=()=>{if(!manual)nm.value=(q('#fn').value+' '+q('#ln').value).trim()};q('#fn').oninput=auto;q('#ln').oninput=auto;
if(gu){q('#em').value=u.email||'';const p=(u.displayName||'').split(' ');q('#fn').value=p[0]||'';q('#ln').value=p.slice(1).join(' ');nm.value=u.displayName||''}
const b=q('#lr');if(b)b.onclick=e=>{e.preventDefault();login()};const lo=q('#lo2');if(lo)lo.onclick=e=>{e.preventDefault();auth.signOut()};
q('#rb').onclick=async()=>{const v=s=>q(s).value.trim(),fn=v('#fn'),ln=v('#ln'),name=v('#nm'),em=v('#em'),mb=v('#mb'),pw=gu?'':q('#pw').value,stt=v('#stt'),d=+v('#dd'),m=+v('#mm'),y=+v('#yy');
if(!fn||!ln||!name)return note('Enter first name, last name and name.');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return note('Enter a valid Gmail ID.');if(!/^\d{10}$/.test(mb))return note('Mobile number must be 10 digits.');if(!gu&&pw.length<6)return note('Password must be at least 6 characters.');if(!stt)return note('Select your state.');
const dt=new Date(y,m-1,d);if(!d||!m||!y||dt.getMonth()!=m-1||dt.getDate()!=d)return note('Select a valid date of birth.');
const prof={firstName:fn,lastName:ln,name,email:em,mobile:mb,state:stt,dob:`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
busy=true;note('Please wait…');try{let user=u;if(!gu)user=(await auth.createUserWithEmailAndPassword(em,pw)).user;await db.collection('users').doc(user.uid).set(prof);busy=false;enter(user,prof)}catch(e){busy=false;note(err(e))}}}

function enter(u,p){g.style.display='none';if(!document.querySelector('#lo')){const b=document.createElement('button');b.id='lo';b.title='Logout';b.textContent='⎋';b.onclick=()=>auth.signOut();document.querySelector('header').append(b)}document.querySelector('#lo').title='Logout ('+(p&&p.name||u.email)+')'}

auth.onAuthStateChanged(async u=>{if(busy)return;if(!u){login();return}try{const d=await db.collection('users').doc(u.uid).get();d.exists?enter(u,d.data()):register(u)}catch(e){login('Could not load profile: '+e.message)}});
})();
