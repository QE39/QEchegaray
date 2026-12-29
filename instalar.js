(() => {
  const standalone = matchMedia('(display-mode: standalone)');
  let invitation = null, installed = false;
  function update() {
    const button=document.getElementById('install615');
    if(button)button.hidden=installed || standalone.matches || !!navigator.standalone;
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    invitation=event;
    update();
  });
  window.addEventListener('appinstalled', () => { installed=true; invitation=null; update(); });
  standalone.addEventListener?.('change', update);
  document.addEventListener('DOMContentLoaded', () => {
    const button=document.createElement('button');
    button.id='install615';
    button.textContent='Instalar Q Echegaray';
    const dialog=document.createElement('dialog');
    dialog.id='guide615';
    dialog.setAttribute('aria-labelledby','installTitle615');
    const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    const android=/Android/i.test(navigator.userAgent);
    const local=location.protocol==='file:';
    const how=local?['Abre la dirección publicada de Q Echegaray en el navegador.','Toca Instalar Q Echegaray en la pantalla de acceso.']:
    ios?['Abre esta página en Safari y toca Compartir.','Elige Agregar a inicio o Agregar a pantalla de inicio.','Activa Abrir como app web si aparece y toca Agregar.']:
    android?['Abre esta página en Chrome y toca el menú ⋮.','Selecciona Instalar y crear acceso directo o Agregar a la pantalla principal.','Elige Instalar y confirma.']:
    ['Abre el sitio en Chrome y pulsa ⋮.','Elige Transmitir, guardar y compartir y luego Instalar página como app.','Si aparece el icono de instalación en la barra de direcciones, también puedes usarlo.'];
    dialog.innerHTML='<h2 id="installTitle615">Instalar Q Echegaray</h2><ol>'+how.map(item=>'<li>'+item+'</li>').join('')+'</ol><small>Necesitas conexión y la misma contraseña de la oficina.</small><button class="btn primary">Entendido</button>';
    dialog.querySelector('button').onclick=()=>dialog.close();
    document.body.append(dialog);
    button.onclick=async()=>{
      if(invitation){
        const request=invitation;
        invitation=null;
        try{await request.prompt();await request.userChoice;return;}catch{}
      }
      dialog.showModal();
    };
    const place=()=>{
      const login=document.querySelector('.login');
      if(login)login.append(button);
      else if(!button.isConnected)document.querySelector('footer').prepend(button);
      update();
    };
    place();
    new MutationObserver(place).observe(document.getElementById('page'),{childList:true});
  });
})();
