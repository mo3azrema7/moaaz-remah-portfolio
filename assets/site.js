const galleries={
  rawda:[
    {src:'assets/al-rawda-operating-room.jpeg',alt:'Moaaz in the operating room with the Medtronic EM200 system',label:'In the operating room'},
    {src:'assets/medtronic-em200-system-enhanced.png',alt:'Edited presentation image of the Medtronic console, footswitch and accessory tray',label:'System and components'},
    {src:'assets/medtronic-em200-explainer.jpeg',alt:'Educational visual explaining the Medtronic EM200 system',label:'System explainer'}
  ],
  mouwasat:[
    {src:'assets/mouwasat-ebus-with-moaaz.jpeg',alt:'Moaaz beside the Olympus EBUS system',label:'At the hospital'},
    {src:'assets/mouwasat-ebus-equipment.jpeg',alt:'Olympus EBUS system and clinical equipment during testing',label:'System testing'},
    {src:'assets/mouwasat-ebus-explainer.jpeg',alt:'Educational visual explaining EBUS',label:'EBUS explainer'}
  ],
  arthrex:[
    {src:'assets/arthrex-at-hospital.jpeg',alt:'Moaaz with Arthrex shaver equipment at Al Rawda General Hospital',label:'At the hospital'},
    {src:'assets/arthrex-explainer.jpeg',alt:'Educational visual explaining the Arthrex shaver handpiece and blades',label:'System explainer'}
  ],
  tadawi:[
    {src:'assets/tadawi-endoscopy-setup.jpeg',alt:'Moaaz beside the endoscopy system at Tadawi General Hospital',label:'System setup'},
    {src:'assets/tadawi-endoscopy-training.jpeg',alt:'Moaaz beside the endoscopy system in the hospital',label:'At the hospital'}
  ],
  field:[
    {src:'assets/field-surgical-system.jpeg',alt:'Moaaz beside a surgical equipment system',label:'Surgical equipment'},
    {src:'assets/field-endoscopy-storz.jpeg',alt:'Moaaz beside an endoscopy equipment stack',label:'Endoscopy systems'},
    {src:'assets/field-endoscopy-olympus.jpeg',alt:'Moaaz beside an Olympus endoscopy system',label:'Clinical equipment support'}
  ],
  siemens:[
    {src:'assets/siemens-academy-portrait.jpeg',alt:'Moaaz at Siemens Healthineers Academy Egypt',label:'At the Academy'},
    {src:'assets/siemens-imaging-visit.jpeg',alt:'Moaaz beside Siemens Healthineers imaging equipment',label:'Imaging equipment visit'},
    {src:'assets/siemens-academy-certificate-photo.jpeg',alt:'Moaaz holding an academy training certificate',label:'Training certificate moment'}
  ]
};

document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const slides=galleries[gallery.dataset.gallery];
  if(!slides)return;
  const photo=gallery.querySelector('img');
  const label=gallery.querySelector('[data-gallery-label]');
  const dots=gallery.querySelector('.dots');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,timer=null,hovered=false,dragStart=null,fadeTimer=null;
  photo.draggable=false;
  slides.forEach(slide=>{const preload=new Image();preload.src=slide.src});
  slides.forEach((slide,i)=>{
    const dot=document.createElement('button');
    dot.type='button';dot.className='dot';dot.setAttribute('aria-label',`Show image ${i+1} of ${slides.length}`);
    dot.addEventListener('click',()=>manualShow(i));dots.append(dot);
  });
  function show(next){
    const nextIndex=(next+slides.length)%slides.length;
    clearTimeout(fadeTimer);
    function update(){
      index=nextIndex;
      const slide=slides[index];photo.src=slide.src;photo.alt=slide.alt;
      label.textContent=`${slide.label} · ${index+1}/${slides.length}`;
      [...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));
      photo.classList.remove('fading-out');
    }
    if(nextIndex===index||reduceMotion.matches){update();return}
    photo.classList.add('fading-out');
    fadeTimer=setTimeout(update,220);
  }
  function start(){clearInterval(timer);if(!hovered&&!document.hidden&&!reduceMotion.matches)timer=setInterval(()=>show(index+1),5000)}
  function manualShow(next){show(next);start()}
  gallery.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;clearInterval(timer)}});
  gallery.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){hovered=false;start()}});
  gallery.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){manualShow(index-1);event.preventDefault()}if(event.key==='ArrowLeft'){manualShow(index+1);event.preventDefault()}});
  photo.addEventListener('pointerdown',event=>{dragStart=event.clientX});
  photo.addEventListener('pointerup',event=>{if(dragStart===null)return;const delta=event.clientX-dragStart;if(Math.abs(delta)>45)manualShow(index+(delta>0?1:-1));dragStart=null});
  photo.addEventListener('pointercancel',()=>{dragStart=null});
  document.addEventListener('visibilitychange',start);
  reduceMotion.addEventListener('change',start);
  show(0);start();
});

const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();
