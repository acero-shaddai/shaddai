/* ================= DATA ================= */
const ICONS = {
  nevera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="2" width="14" height="20" rx="1.5"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="8" y1="6" x2="8" y2="8"/><line x1="8" y1="16" x2="8" y2="18"/></svg>`,
  congelador: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="13" rx="1.5"/><line x1="7" y1="6" x2="7" y2="3"/><line x1="17" y1="6" x2="17" y2="3"/></svg>`,
  mesaFria: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="9" width="20" height="7" rx="1"/><line x1="4" y1="16" x2="4" y2="20"/><line x1="20" y1="16" x2="20" y2="20"/></svg>`,
  vitrina: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l3-6h12l3 6z"/><rect x="3" y="10" width="18" height="9"/></svg>`,
  cuartoFrio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M8 3v18M3 8h5M3 16h5"/></svg>`,
  baul: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10h18v9H3z"/><path d="M3 10l2-5h14l2 5"/></svg>`,
  minibar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="2" width="12" height="20" rx="1.5"/><line x1="6" y1="11" x2="18" y2="11"/></svg>`,
  tunelFrio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20V10a8 8 0 0116 0v10"/><line x1="4" y1="20" x2="20" y2="20"/></svg>`,
  estufa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M7 8V6a2 2 0 012-2h6a2 2 0 012 2v2"/><circle cx="8.5" cy="14" r="1.4"/><circle cx="15.5" cy="14" r="1.4"/></svg>`,
  campana: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h16l-3 5H7z"/><path d="M9 13v3M15 13v3M4 8a8 3 0 0116 0"/></svg>`,
  mesaTrabajo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="20" height="4"/><line x1="5" y1="10" x2="5" y2="20"/><line x1="19" y1="10" x2="19" y2="20"/></svg>`,
  fregadero: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="18" height="9" rx="1"/><path d="M8 8V5h3M14 4v2"/><circle cx="15.5" cy="12.5" r="1.2"/></svg>`,
  plancha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="9" width="18" height="7" rx="1"/><line x1="3" y1="20" x2="21" y2="20"/><line x1="6" y1="16" x2="6" y2="20"/><line x1="18" y1="16" x2="18" y2="20"/></svg>`,
  estanteria: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/></svg>`,
  freidora: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 9h14l-1 11H6z"/><path d="M9 9V6a3 3 0 016 0v3"/></svg>`,
  campanaMurral: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18l-2 6H5z"/><path d="M9 12v6M15 12v6"/></svg>`,
  horno: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,
  amasadora: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M8 21h8l-1-6H9z"/><circle cx="12" cy="11" r="4"/></svg>`,
  batidora: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3l6 6M9 9l6-6"/><path d="M6 21a4 4 0 018 0"/><circle cx="10" cy="15" r="2"/></svg>`,
  mesaPan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="9" width="20" height="6"/><line x1="5" y1="15" x2="5" y2="20"/><line x1="19" y1="15" x2="19" y2="20"/><line x1="6" y1="9" x2="6" y2="15"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="18" y1="9" x2="18" y2="15"/></svg>`,
  carroBandejas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="16"/><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="13" x2="20" y2="13"/><circle cx="7" cy="21" r="1"/><circle cx="17" cy="21" r="1"/></svg>`,
  divisora: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
  fermentadora: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M9 8c0 2 2 2 2 4s-2 2-2 4M15 8c0 2-2 2-2 4s2 2 2 4"/></svg>`,
};

const PRODUCTS = {
  refrigeracion: {
    label: "Refrigeración y Congelación",
    items: [
      {name:"Nevera Vertical 3 Puertas", icon:"nevera", img:"img/producto-1.jpg", desc:"Nevera Vertical de 3 Puertas fabricada en acero inoxidable y diseñada para ofrecer un almacenamiento amplio, seguro y eficiente. Su sistema de refrigeración de alto rendimiento mantiene una temperatura uniforme, mientras que sus entrepaños permiten organizar los productos según las necesidades de cada negocio. Es la solución ideal para los que buscan durabilidad, eficiencia y un excelente aprovechamiento del espacio.", featured:true},
      {name:"Congelador Vertical 2 Puertas", icon:"congelador", img:"img/producto-2.jpg", desc:"Congelador Vertical diseñado para garantizar un almacenamiento seguro y una congelación uniforme, este congelador industrial combina tecnología, eficiencia energética y gran capacidad. Fabricado en acero inoxidable, cuenta con aislamiento térmico de alta calidad y control digital de temperatura, asegurando un rendimiento confiable.", featured:true},
      {name:"Neveras Carniceras", icon:"mesaFria", img:"img/producto-3.jpg", desc:"Nevera Carnicera diseñada para mantener los productos cárnicos en condiciones óptimas de temperatura, resaltando al mismo tiempo su presentación. fabricada en acero inoxidable con un amplio espacio de exhibición, iluminación LED y sistema de refrigeración uniforme garantizando una excelente conservación, convirtiéndola en el equipo ideal para carnicerías, supermercados y tiendas especializadas.", featured:true},
      {name:"Neveras de Salsamentaria", icon:"vitrina", img:"img/producto-4.jpg", desc:"Fabricada en acero inoxidable y equipada con vidrio templado de alta resistencia, esta vitrina refrigerada ofrece la combinación perfecta entre diseño y funcionalidad. Ideal para la exhibición de embutidos, quesos, lácteos y productos avicolas, mantiene una temperatura uniforme que preserva la calidad y frescura de los alimentos.", featured:true},
      {name:"Neveras Coctelera", icon:"cuartoFrio", img:"img/producto-5.jpg", desc:"Nevera Coctelera diseñada para brindar practicidad, organización y rapidez en la preparación de bebidas. Fabricada en acero inoxidable, incorpora compartimentos refrigerados que mantienen ingredientes e insumos frescos y al alcance del bartender. Su diseño funcional permite agilizar el servicio, mejorar la productividad y ofrecer una experiencia profesional en bares, restaurantes y hoteles."},
      {name:"Cuarto Frio Rodante", icon:"baul", img:"img/producto-6.jpg", desc:"Cuarto frío rodante personalizado para satisfacer las necesidades de conservación de diferentes industrias. Construidos con paneles termoaislantes de alta calidad y sistemas de refrigeración o congelación de alto rendimiento, ofrecen un control preciso de la temperatura, máxima eficiencia energética y un funcionamiento confiable para preservar la calidad de sus productos."},
      {name:"Nevera Exhibidora o Autoservicio", icon:"minibar", img:"img/producto-7.jpg", desc:"Vitrina Exhibidora de Carnes combina un diseño moderno con tecnología de refrigeración eficiente para ofrecer una presentación atractiva y una conservación óptima. Su iluminación LED, amplia capacidad y distribución uniforme del frío permiten exhibir carnes y productos refrigerados de forma organizada, incrementando su visibilidad y potenciando las ventas."},
      {name:"Nevera Vertical Mixta", icon:"tunelFrio", img:"img/producto-8.jpg", desc:"La Nevera Vertical Mixta ofrece una solución práctica para el almacenamiento refrigerado de alimentos y bebidas. Fabricada en acero inoxidable, incorpora control digital de temperatura, entrepaños y un sistema de refrigeración y congelación de alta eficiencia que garantiza un rendimiento constante, bajo consumo energético y una larga vida útil."},
      {name:"Nevera Topinera", icon:"tunelFrio", img:"img/producto-25.png", desc:"Topineras diseñadas para la conservación y organización de ingredientes para la preparación de alimentos. Cuenta con azafates superiores de fácil acceso y azafates refrigerados inferiores, ofreciendo practicidad, higiene y eficiencia para un trabajo profesional."},
    ]
  },
  cocina: {
    label: "Equipos de Cocina",
    items: [
      {name:"Estufa Industrial 4 Puestos", icon:"estufa", img:"img/producto-9.jpg", desc:"Fabricada en acero inoxidable, la Estufa Industrial de 4 Puestos ofrece un excelente rendimiento para la preparación continua de alimentos. Está equipada con quemadores y parrillas en hierro fundido, que garantizan una distribución uniforme del calor, mayor resistencia y larga vida útil. Además, incorpora válvulas de seguridad que regulan el flujo de gas con precisión, brindando un funcionamiento seguro, eficiente y confiable para cualquier cocina industrial.", featured:true},
      {name:"Estufa Industrial 7 Puestos + Parrillera", icon:"campana", img:"img/producto-10.jpg", desc:"Esta estufa combina siete quemadores de alta potencia con una parrillera integrada, permitiendo preparar diferentes alimentos al mismo tiempo. Fabricada en acero inoxidable, incorpora quemadores y parrillas en hierro fundido que ofrecen máxima resistencia y excelente retención del calor. Sus válvulas de seguridad regulan el flujo de gas con precisión, proporcionando un funcionamiento eficiente, seguro y de alto desempeño.", featured:true},
      {name:"Freidora 2 Puestos", icon:"mesaTrabajo", img:"img/producto-11.jpg", desc:"Fabricada en acero inoxidable, nuestra Freidora Industrial de 2 Puestos proporciona un calentamiento rápido y uniforme para obtener frituras perfectas en menos tiempo. Incluye 2 canastillas de cocción en acero inoxidable, resistente y de fácil manipulación, que facilita la preparación de diferentes alimentos. Su diseño permite una limpieza sencilla y un excelente desempeño en restaurantes, cafeterías y negocios de comida rápida.", featured:true},
      {name:"Mesa de Trabajo para Asadero", icon:"fregadero", img:"img/producto-12.jpg", desc:"Fabricada en acero inoxidable y vidrio de alta resistencia, esta mesa de trabajo combina funcionalidad, higiene y durabilidad. Incorpora un espacio exclusivo para el corte del pollo, una amplia superficie de trabajo y un compartimiento destinado para la caja, permitiendo una mejor organización y agilizando la atención al cliente. Su diseño ergonómico facilita el flujo de trabajo y la convierte en una solución práctica y eficiente para asaderos y establecimientos gastronómicos.", featured:true},
      {name:"Plancha Industrial", icon:"plancha", img:"img/producto-13.png", desc:"Nuestra Plancha Industrial está fabricada en acero inoxidable y hierro fundido, y cuenta con una superficie de gran espesor que distribuye el calor de manera uniforme, permitiendo preparar carnes, hamburguesas, arepas y otros alimentos con excelentes resultados. Además, incorpora válvulas de seguridad que regulan el flujo de gas con precisión, ofreciendo mayor control, eficiencia y seguridad durante su uso."},
      {name:"Estufa Industrial 6 Puestos", icon:"estanteria", img:"img/producto-14.jpg", desc:"Diseñada para cocinas de gran producción, esta estufa está fabricada en acero inoxidable y cuenta con seis quemadores de alto rendimiento y parrillas en hierro fundido, ideales para soportar el trabajo continuo. Sus válvulas de seguridad permiten regular el suministro de gas de forma precisa, garantizando una cocción uniforme, un mejor aprovechamiento de la energía y mayor seguridad durante su operación."},
      {name:"Mesas de Trabajo", icon:"freidora", img:"img/producto-15.jpg", desc:"Nuestra Mesa de Trabajo fabricada en Acero Inoxidable, ofreciendo una superficie resistente, higiénica y fácil de limpiar. Su diseño con y sin salpicaderos reforzados, proporciona estabilidad y una excelente capacidad de carga, siendo ideal para la preparación, manipulación y organización de alimentos en restaurantes, hoteles, panaderías y cocinas industriales."},
      {name:"Freidora 4 Puestos", icon:"campanaMurral", img:"img/producto-16.jpg", desc:"Fabricada en acero inoxidable, esta Freidora Industrial de 4 Puestos está diseñada para atender altas demandas de producción. Cuenta con dos compartimientos de fritura, cada uno con capacidad para dos canastas de cocción en acero inoxidable, permitiendo preparar hasta cuatro productos de forma simultánea. Su diseño robusto, de fácil limpieza y alta durabilidad la convierte en la opción ideal para restaurantes, asaderos y negocios de comida rápida."},
    ]
  },
  panaderia: {
    label: "Equipos de Panadería",
    items: [
      {name:"Cuarto de Crecimiento", icon:"horno", img:"img/producto-17.jpg", desc:"Nuestro Cuarto de Crecimiento está diseñado para proporcionar las condiciones ideales de temperatura y humedad durante el proceso de fermentación. Fabricado en acero inoxidable, ofrece un ambiente controlado que garantiza un crecimiento uniforme de las masas, optimizando la producción y mejorando la calidad de los productos de panadería y pastelería.", featured:true},
      {name:"Grequero con Copero", icon:"amasadora", img:"img/producto-18.jpg", desc:"Grequero con Copero diseñado para optimizar la preparación y el servicio de bebidas en cafeterías, restaurantes y bares. Fabricado Acero inoxidable y vidrio, contando con un copero integrado que facilita la organización y el almacenamiento de vasos y copas, además de ofrecer una superficie de trabajo práctica, resistente e higiénica. Su diseño funcional maximiza el espacio, mejora el flujo de trabajo y garantiza una larga vida útil en entornos de uso intensivo.", featured:true},
      {name:"Nevera Pastelera de 2 Puertas", icon:"batidora", img:"img/producto-19.jpg", desc:"Fabricada en acero inoxidable, esta nevera pastelera cuenta con puertas y entrepaños en vidrio de alta resistencia, que ofrecen una excelente visibilidad de los productos sin afectar su conservación. Su sistema de refrigeración mantiene una temperatura uniforme, siendo ideal para exhibir tortas, postres y productos de pastelería con una presentación impecable.", featured:true},
      {name:"Vitrina Canastera", icon:"mesaPan", img:"img/producto-20.jpg", desc:"Nuestra Vitrina Canastera de Pan está diseñada para exhibir bandejas de pan de forma organizada y elegante. Cuenta con una puerta de vidrio templado que facilita el acceso a los productos, además de paneles de vidrio que brindan una excelente visibilidad desde diferentes ángulos. Su diseño permite almacenar varias bandejas en su interior, optimizando el espacio y resaltando la frescura y presentación de los productos, siendo ideal para panaderías, supermercados y cafeterías.", featured:true},
      {name:"Vitrina Exhibidora de Pan", icon:"estanteria", img:"img/producto-21.jpg", desc:"Fabricada con estructura en acero inoxidable y paneles de vidrio templado, esta vitrina permite exhibir panes, hojaldres y productos de panadería con una excelente visibilidad. Sus entrepaños de vidrio brindan una apariencia elegante, facilitando la organización y destacando cada producto."},
      {name:"Vitrina Galletera", icon:"divisora", img:"img/producto-22.jpg", desc:"Nuestra Galletera combina una estructura resistente con paredes y entrepaños en vidrio templado, proporcionando una exhibición amplia y elegante para galletas, productos de repostería y snacks. Su diseño moderno mejora la experiencia del cliente y facilita el acceso a los productos."},
      {name:"Nevera Pastelera Pequeña", icon:"carroBandejas", img:"img/producto-23.jpg", desc:"Ideal para espacios reducidos, esta nevera pastelera está fabricada en acero inoxidable y cuenta con entrepaños y paredes en vidrio, ofreciendo una excelente visibilidad para exhibir postres, tortas y productos refrigerados. Su sistema de refrigeración garantiza una conservación uniforme y una presentación atractiva."},
      {name:"Nevera Vertical Pastelera", icon:"fermentadora", img:"img/producto-24.jpg", desc:"Fabricada en acero inoxidable 304, esta nevera vertical incorpora puerta y paredes laterales de vidrio y entrepaños en acero inoxidable, brindando una visualización completa de los productos desde diferentes ángulos. Su iluminación LED y sistema de refrigeración uniforme mantienen la frescura de tortas, postres y productos de pastelería, convirtiéndola en una excelente opción para panaderías, cafeterías y pastelerías que buscan destacar sus productos con una presentación de alto nivel."},
    ]
  }
};

/* ================= RENDER PRODUCT CARDS ================= */
function productCardHTML(cat, item, index){
  return `
    <div class="product-card ${item.featured ? '' : 'hidden-product'}" style="animation-delay:${(index % 4) * 0.08}s">
      <div class="product-media"><img src="${item.img}" alt="${item.name}"></div>
      <div class="product-body">
        <h4>${item.name}</h4>
        <p>${item.desc.slice(0,58)}...</p>
        <button class="detail-btn" onclick="openModal('${cat}', ${index})">
          Ver detalles
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </div>`;
}

Object.keys(PRODUCTS).forEach(cat=>{
  const grid = document.querySelector(`#cat-${cat} .product-grid`);
  grid.innerHTML = PRODUCTS[cat].items.map((item,i)=>productCardHTML(cat,item,i)).join('');
});

/* ================= VER MAS TOGGLE ================= */
function toggleVerMas(btn){
  const block = btn.closest('.cat-block');
  const hidden = block.querySelectorAll('.hidden-product');
  const isShowing = btn.dataset.open === "true";
  hidden.forEach((el, i)=>{
    if(!isShowing){
      el.style.display = 'block';
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = `cardIn .5s ease forwards`;
      el.style.animationDelay = `${i * 0.08}s`;
    } else {
      el.style.display = 'none';
    }
  });
  btn.dataset.open = isShowing ? "false" : "true";
  btn.textContent = isShowing ? "Ver más" : "Ver menos";
}

/* ================= CATEGORY TABS ================= */
function selectCategory(cat){
  document.querySelectorAll('.cat-tab').forEach(t=>t.classList.toggle('active', t.dataset.cat===cat));
  document.querySelectorAll('.cat-block').forEach(b=>b.classList.toggle('active', b.id === 'cat-'+cat));
  document.getElementById('productos').scrollIntoView({behavior:'smooth', block:'start'});
}

/* ================= MODAL ================= */
function openModal(cat, index){
  const item = PRODUCTS[cat].items[index];
  document.getElementById('modalCat').textContent = PRODUCTS[cat].label;
  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalMedia').innerHTML = `<img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;">`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalOverlay').addEventListener('click', e=>{
  if(e.target.id === 'modalOverlay') closeModal();
});
document.addEventListener('keydown', e=>{ if(e.key === 'Escape') closeModal(); });

/* ================= CAROUSEL ================= */
const slides = document.querySelectorAll('.carousel-slide');
const dotsWrap = document.getElementById('carouselDots');
let current = 0;
slides.forEach((_,i)=>{
  const dot = document.createElement('button');
  if(i===0) dot.classList.add('active');
  dot.addEventListener('click', ()=>goToSlide(i));
  dotsWrap.appendChild(dot);
});
function goToSlide(i){
  slides[current].classList.remove('active');
  dotsWrap.children[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsWrap.children[current].classList.add('active');
}
function moveCarousel(dir){ goToSlide(current+dir); }
setInterval(()=>moveCarousel(1), 6000);

/* ================= NAV SCROLL STATE ================= */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
});

/* ================= MOBILE MENU (simple toggle) ================= */
const burger = document.getElementById('burgerBtn');
const mainNav = document.querySelector('.main-nav');
burger.addEventListener('click', ()=>{
  mainNav.classList.toggle('nav-open');
});

const dropdownToggle = document.querySelector('.nav-item.dropdown > .dropdown-toggle');
const dropdownItem = document.querySelector('.nav-item.dropdown');
dropdownToggle.addEventListener('click', (e)=>{
  if (window.innerWidth <= 900) {
    e.preventDefault();
    dropdownItem.classList.toggle('open');
  }
});

document.querySelectorAll('.main-nav a.nav-link:not(.dropdown-toggle), .dropdown-menu a').forEach(link=>{
  link.addEventListener('click', ()=>{
    mainNav.classList.remove('nav-open');
    dropdownItem.classList.remove('open');
  });
});

/* ================= SCROLL REVEAL ================= */
const revealEls = document.querySelectorAll('.reveal:not(.in-view)');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.15});
revealEls.forEach(el=>observer.observe(el));

/* ================= CONTACT FORM (Formspree) ================= */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = this;
  const submitBtn = document.getElementById('submitBtn');
  const successNote = document.getElementById('formNote');
  const errorNote = document.getElementById('formError');
 
  successNote.classList.remove('show');
  errorNote.classList.remove('show');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
 
  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if (response.ok) {
      successNote.classList.add('show');
      form.reset();
    } else {
      errorNote.classList.add('show');
    }
  })
  .catch(() => {
    errorNote.classList.add('show');
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje';
  });
});
