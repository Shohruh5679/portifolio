// Brauzer ichidagi demo hisoblar. Ishlab chiqarish autentifikatsiyasi emas.
const xivaAuth=(()=>{
  const accountsKey='xivaDemoAccounts';
  const sessionKey='xivaDemoSession';
  const demoEmail='demo@xiva.uz';
  const cleanEmail=value=>String(value||'').trim().toLowerCase();
  function accounts(){
    try{const value=JSON.parse(localStorage.getItem(accountsKey));return Array.isArray(value)?value.filter(a=>a&&typeof a.email==='string'&&typeof a.hash==='string'):[]}
    catch{return []}
  }
  function readSession(){
    try{
      const value=JSON.parse(sessionStorage.getItem(sessionKey));
      if(!value||typeof value.email!=='string')return null;
      if(value.email===demoEmail)return {id:demoEmail,name:'Demo foydalanuvchi',email:demoEmail};
      const account=accounts().find(a=>a.email===value.email);
      return account?{id:account.email,name:account.name,email:account.email}:null;
    }catch{return null}
  }
  function startSession(account){sessionStorage.setItem(sessionKey,JSON.stringify({email:account.email}))}
  function logout(){sessionStorage.removeItem(sessionKey)}
  function hex(bytes){return [...bytes].map(byte=>byte.toString(16).padStart(2,'0')).join('')}
  function bytesFromHex(value){return Uint8Array.from(value.match(/.{2}/g).map(part=>parseInt(part,16)))}
  async function passwordHash(password,salt){
    if(!globalThis.crypto?.subtle)throw Error('Bu brauzerda demo hisob yaratib bo‘lmaydi. Saytni HTTPS yoki localhost orqali oching.');
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytesFromHex(salt),iterations:120000,hash:'SHA-256'},key,256);
    return hex(new Uint8Array(bits));
  }
  async function register(name,email,password){
    const normalized=cleanEmail(email),cleanName=String(name||'').trim();
    if(cleanName.length<2)throw Error('Ism kamida 2 ta belgidan iborat bo‘lsin.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized))throw Error('To‘g‘ri elektron pochta kiriting.');
    if(password.length<8)throw Error('Parol kamida 8 ta belgidan iborat bo‘lsin.');
    if(normalized===demoEmail||accounts().some(a=>a.email===normalized))throw Error('Bu email bilan demo hisob mavjud. Kirish sahifasidan foydalaning.');
    if(!globalThis.crypto?.getRandomValues)throw Error('Bu brauzerda demo hisob yaratib bo‘lmaydi.');
    const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash=await passwordHash(password,salt);
    const account={name:cleanName,email:normalized,salt,hash,createdAt:new Date().toISOString()};
    try{localStorage.setItem(accountsKey,JSON.stringify([...accounts(),account]))}
    catch{throw Error('Brauzer xotirasiga hisobni saqlab bo‘lmadi.')}
    return {id:normalized,name:cleanName,email:normalized};
  }
  async function login(email,password){
    const normalized=cleanEmail(email);
    if(normalized===demoEmail&&password==='Demo1234')return {id:demoEmail,name:'Demo foydalanuvchi',email:demoEmail};
    const account=accounts().find(a=>a.email===normalized);
    if(!account)return null;
    const hash=await passwordHash(password,account.salt);
    return hash===account.hash?{id:account.email,name:account.name,email:account.email}:null;
  }
  function returnUrl(params){
    const target=new URL('index.html',location.href);
    const next=params.get('next'),id=params.get('id');
    if(next==='book'&&/^[a-z0-9-]+$/.test(id||'')){
      target.searchParams.set('open','book');target.searchParams.set('id',id);
      const date=params.get('date'),guests=params.get('guests');
      if(/^\d{4}-\d{2}-\d{2}$/.test(date||''))target.searchParams.set('date',date);
      if(/^(2|4|6|10|20)$/.test(guests||''))target.searchParams.set('guests',guests);
    }else if(next==='bookings')target.searchParams.set('open','bookings');
    return target.href;
  }
  return {accounts,readSession,startSession,logout,register,login,returnUrl};
})();
