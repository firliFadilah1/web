// Simple SPA without build tools to keep project minimal
// Jacky the code bender - explainable code

const root = document.getElementById('root');

// Basic app state
const state = {
  user: null,
  loading: false,
  slides: [
    {id:1, url:'https://picsum.photos/id/1011/1200/800', caption:'Momen keluarga #1'},
    {id:2, url:'https://picsum.photos/id/1018/1200/800', caption:'Momen keluarga #2'},
    {id:3, url:'https://picsum.photos/id/1025/1200/800', caption:'Momen keluarga #3'},
  ]
}

// Routing
function navigate(page){
  history.pushState({page}, '', '#'+page);
  render();
}

window.addEventListener('popstate', render);

// Simple login form
function LoginPage(){
  return `
    <div class="app">
      <div class="header">
        <div class="logo"><div class="logo-big">Hertanto.id</div></div>
      </div>
      <div class="container">
        <div class="card" style="max-width:420px;margin:30px auto;">
          <h2>Login</h2>
          <div class="form">
            <input id="inpUser" class="input" placeholder="Nama pengguna" />
            <input id="inpPass" class="input" placeholder="Kata sandi" type="password" />
            <div style="display:flex;gap:8px;justify-content:flex-end">
              <button id="btnLogin" class="btn">Masuk</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Loading screen
function LoadingScreen(){
  return `
    <div class="loading" id="loadingScreen">
      <div style="text-align:center;color:#fff">
        <div style="font-size:36px;font-weight:700;">Hertanto.id</div>
        <div style="margin-top:10px;color:#94a3b8">Memuat...</div>
      </div>
    </div>
  `;
}

// Header nav
function Header(){
  return `
    <div class="header">
      <div class="logo"><div class="logo-big">Hertanto.id</div></div>
      <div class="nav">
        <button class="btn" data-nav="home">Home</button>
        <button class="btn" data-nav="about">About</button>
        <button class="btn" data-nav="gallery">Gallery</button>
        <button class="btn" data-nav="upload">Upload</button>
        <button class="btn" data-nav="settings">Settings</button>
        <button class="btn" id="btnLogout">Logout</button>
      </div>
    </div>
  `;
}

// Home with slideshow
function HomePage(){
  return `
    <div class="app">
      ${Header()}
      <div class="container">
        <div class="slideshow" id="slideshow">
          ${state.slides.map((s,i)=>`<div class="slide" data-index="${i}" style="background-image:url('${s.url}');opacity:${i===0?1:0}"></div>`).join('')}
        </div>
        <div style="height:24px"></div>
        <div class="card">
          <h3>Tentang keluarga</h3>
          <p>Selamat datang di laman keluarga Hertanto. Ini adalah tempat menyimpan momen-momen berharga.</p>
        </div>
      </div>
      <div class="footer">&copy; Hertanto.id</div>
    </div>
  `;
}

function AboutPage(){
  return `
    <div class="app">
      ${Header()}
      <div class="container">
        <div class="card">
          <h3>Tentang Kami</h3>
          <p>Ini adalah cerita singkat keluarga Hertanto. (Contoh konten)</p>
        </div>
      </div>
    </div>
  `;
}

function GalleryPage(){
  // For demo use slides as gallery
  return `
    <div class="app">
      ${Header()}
      <div class="container">
        <h3>Gallery</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px">
          ${state.slides.map(s=>`<div class="card"><img src="${s.url}" style="width:100%;height:160px;object-fit:cover;border-radius:8px"/><div style="padding:8px;color:#fff">${s.caption}</div></div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function UploadPage(){
  return `
    <div class="app">
      ${Header()}
      <div class="container">
        <h3>Upload</h3>
        <div class="card">
          <form id="uploadForm" class="form">
            <input id="fileInput" type="file" accept="image/*,video/*" />
            <input id="title" class="input" placeholder="Judul / keterangan" />
            <button class="btn" id="btnUpload">Unggah</button>
          </form>
          <div id="uploadStatus" style="margin-top:10px;color:#94a3b8"></div>
        </div>
      </div>
    </div>
  `;
}

function SettingsPage(){
  return `
    <div class="app">
      ${Header()}
      <div class="container">
        <h3>Settings</h3>
        <div class="card">
          <div class="form">
            <input class="input" placeholder="Nama" />
            <input class="input" placeholder="Email" />
            <button class="btn">Simpan</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function render(){
  const page = location.hash.replace('#','') || 'login';
  if(page === 'login'){
    root.innerHTML = LoginPage();
  } else if(page === 'loading'){
    root.innerHTML = LoadingScreen();
  } else if(page === 'home'){
    root.innerHTML = HomePage();
    initSlideshow();
  } else if(page === 'about'){
    root.innerHTML = AboutPage();
  } else if(page === 'gallery'){
    root.innerHTML = GalleryPage();
  } else if(page === 'upload'){
    root.innerHTML = UploadPage();
    initUpload();
  } else if(page === 'settings'){
    root.innerHTML = SettingsPage();
  } else {
    root.innerHTML = LoginPage();
  }

  // attach login handler
  const btnLogin = document.getElementById('btnLogin');
  if(btnLogin){
    btnLogin.addEventListener('click', ()=>{
      const user = document.getElementById('inpUser').value || 'Guest';
      // show loading
      navigate('loading');
      setTimeout(()=>{
        state.user = {name: user};
        navigate('home');
      }, 1200);
    });
  }

  // attach nav
  document.querySelectorAll('[data-nav]').forEach(b=>{
    b.addEventListener('click', (e)=>{navigate(e.target.getAttribute('data-nav'))});
  });

  const btnLogout = document.getElementById('btnLogout');
  if(btnLogout) btnLogout.addEventListener('click', ()=>{state.user=null;navigate('login')});
}

// slideshow behavior with zoom-in cinematic
let slideIndex = 0;
function initSlideshow(){
  const slides = document.querySelectorAll('.slide');
  if(!slides.length) return;
  slides.forEach((s,i)=>{s.style.opacity = i===0?1:0; s.classList.remove('zoom')});
  slides[0].classList.add('zoom');
  clearInterval(window._slideTimer);
  window._slideTimer = setInterval(()=>{
    const prev = slides[slideIndex];
    prev.classList.remove('zoom');
    prev.style.opacity = 0;
    slideIndex = (slideIndex+1)%slides.length;
    const cur = slides[slideIndex];
    cur.style.opacity = 1;
    cur.classList.add('zoom');
  }, 5000);
}

// upload - sends to cloud function endpoint (placeholder)
function initUpload(){
  const form = document.getElementById('uploadForm');
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fileInput = document.getElementById('fileInput');
    const status = document.getElementById('uploadStatus');
    if(!fileInput.files.length){ status.textContent = 'Pilih file terlebih dahulu'; return; }
    const file = fileInput.files[0];
    status.textContent = 'Mengunggah...';

    // placeholder: send to cloud function
    try{
      const fd = new FormData();
      fd.append('file', file);
      fd.append('title', document.getElementById('title').value || 'No title');
      // change URL to your firebase function endpoint when deployed
      const resp = await fetch('https://us-central1-YOUR-PROJECT.cloudfunctions.net/uploadToDrive', {method:'POST',body:fd});
      if(!resp.ok) throw new Error('Upload gagal');
      const data = await resp.json();
      status.textContent = 'Upload selesai. File tersedia di: '+data.link;
    }catch(err){
      status.textContent = 'Gagal: '+err.message;
    }
  });
}

// initialize
render();
