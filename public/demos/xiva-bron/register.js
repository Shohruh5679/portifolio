const form=document.querySelector('#registerForm');
const error=document.querySelector('#registerError');
const params=new URLSearchParams(location.search);
document.querySelector('#loginLink').href=`login.html${location.search}`;

form.addEventListener('submit',async event=>{
  event.preventDefault();
  error.hidden=true;
  const password=document.querySelector('#registerPassword').value;
  const confirm=document.querySelector('#registerConfirm').value;
  if(password!==confirm){error.textContent='Parollar bir xil emas.';error.hidden=false;return}
  const button=form.querySelector('button[type=submit]');
  button.disabled=true;
  try{
    const account=await xivaAuth.register(document.querySelector('#registerName').value,document.querySelector('#registerEmail').value,password);
    xivaAuth.startSession(account);
    location.href=xivaAuth.returnUrl(params);
  }catch(cause){error.textContent=cause.message||'Hisob yaratishda xatolik yuz berdi.';error.hidden=false}
  finally{button.disabled=false}
});
