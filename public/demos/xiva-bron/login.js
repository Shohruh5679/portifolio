const form=document.querySelector('#loginForm');
const email=document.querySelector('#loginEmail');
const password=document.querySelector('#loginPassword');
const error=document.querySelector('#loginError');
const params=new URLSearchParams(location.search);
document.querySelector('#registerLink').href=`register.html${location.search}`;

document.querySelector('#fillDemo').addEventListener('click',()=>{
  email.value='demo@xiva.uz';
  password.value='Demo1234';
  error.hidden=true;
  password.focus();
});
document.querySelector('#togglePassword').addEventListener('click',event=>{
  const visible=password.type==='password';
  password.type=visible?'text':'password';
  event.currentTarget.textContent=visible?'Yashirish':'Ko‘rsatish';
  event.currentTarget.setAttribute('aria-label',visible?'Parolni yashirish':'Parolni ko‘rsatish');
});
form.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=form.querySelector('button[type=submit]');
  button.disabled=true;
  error.hidden=true;
  try{
    const account=await xivaAuth.login(email.value,password.value);
    if(!account){error.textContent='Email yoki parol noto‘g‘ri.';error.hidden=false;return}
    xivaAuth.startSession(account);
    location.href=xivaAuth.returnUrl(params);
  }catch(cause){error.textContent=cause.message||'Kirishda xatolik yuz berdi.';error.hidden=false}
  finally{button.disabled=false}
});
