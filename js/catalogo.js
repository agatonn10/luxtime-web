(() => {
  'use strict';
  const products = [
    {id:1,name:'Submariner Concept',brand:'Rolex · inspiración',price:30000000,style:'deportivo',material:'Acero',stock:true,image:'../assets/images/destacados/reloj 1.png'},
    {id:2,name:'Seamaster Concept',brand:'Omega · inspiración',price:14200000,style:'deportivo',material:'Acero',stock:true,image:'../assets/images/destacados/reloj 2.png'},
    {id:3,name:'Santos Concept',brand:'Cartier · inspiración',price:9800000,style:'elegante',material:'Acero',stock:true,image:'../assets/images/destacados/reloj 3.png'},
    {id:4,name:'Royal Oak Concept',brand:'Audemars Piguet · inspiración',price:29500000,style:'elegante',material:'Acero',stock:false,image:'../assets/images/destacados/reloj 4.png'},
    {id:5,name:'Carrera Concept',brand:'TAG Heuer · inspiración',price:8500000,style:'deportivo',material:'Acero',stock:true,image:'../assets/images/destacados/reloj 5.png'},
    {id:6,name:'Speedmaster Concept',brand:'Omega · inspiración',price:4147000,style:'clasico',material:'Cuero',stock:true,image:'../assets/images/destacados/reloj 6.png'}
  ];
  const money = value => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(value);
  const safeRead = () => { try { const value=JSON.parse(localStorage.getItem('luxtime-cart')||'[]'); return Array.isArray(value)?value:[]; } catch { return []; } };
  let cart=safeRead();
  const save=()=>{try{localStorage.setItem('luxtime-cart',JSON.stringify(cart));}catch{} updateCart();};
  const count=()=>cart.reduce((sum,item)=>sum+item.qty,0);
  function updateCart(){
    document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=count());
    const list=document.getElementById('cart-items'); if(!list)return;
    if(!cart.length){list.innerHTML='<p class="muted">Tu bolsa está vacía. Añade un modelo desde la colección.</p>';}
    else list.innerHTML=cart.map(item=>{const p=products.find(product=>product.id===item.id);if(!p)return '';return '<div class="cart-row"><div><h3>'+p.name+'</h3><span class="muted">'+money(p.price)+' c/u</span></div><div class="qty-controls"><button type="button" data-qty="-1" data-id="'+p.id+'" aria-label="Disminuir cantidad">−</button><strong>'+item.qty+'</strong><button type="button" data-qty="1" data-id="'+p.id+'" aria-label="Aumentar cantidad">+</button></div><strong>'+money(p.price*item.qty)+'</strong><button class="remove-item" type="button" data-remove="'+p.id+'">Quitar</button></div>';}).join('');
    const total=cart.reduce((sum,item)=>{const p=products.find(product=>product.id===item.id);return sum+(p?p.price*item.qty:0);},0);
    const totalEl=document.getElementById('cart-total');if(totalEl)totalEl.textContent=money(total);
  }
  function render(){
    const grid=document.getElementById('catalog-grid');if(!grid)return;
    const term=(document.getElementById('search').value||'').trim().toLowerCase();
    const style=document.getElementById('category').value;
    const range=document.getElementById('price').value;
    const sort=document.getElementById('sort').value;
    let shown=products.filter(p=>(!term||(p.name+' '+p.brand+' '+p.material).toLowerCase().includes(term))&&(!style||p.style===style)&&(!range||(p.price>=Number(range.split('-')[0])&&p.price<=Number(range.split('-')[1]))));
    if(sort==='low')shown.sort((a,b)=>a.price-b.price);if(sort==='high')shown.sort((a,b)=>b.price-a.price);if(sort==='name')shown.sort((a,b)=>a.name.localeCompare(b.name));
    document.getElementById('results-count').textContent=shown.length+' '+(shown.length===1?'modelo encontrado':'modelos encontrados');
    if(!shown.length){grid.innerHTML='<div class="empty-state"><h3>No encontramos modelos.</h3><p>Prueba con otra búsqueda o cambia los filtros.</p><button class="button button-small" id="reset-filters" type="button">Limpiar filtros</button></div>';return;}
    grid.innerHTML=shown.map(p=>'<article class="product-card"><div class="product-image"><img src="'+p.image+'" alt="Imagen ilustrativa de '+p.name+'" loading="lazy"></div><div class="product-info"><div class="product-meta"><span>'+p.brand+'</span><span>'+p.material+'</span></div><h3>'+p.name+'</h3><p class="product-price">'+money(p.price)+'</p><div class="product-actions"><span class="muted">'+(p.stock?'Disponible en demo':'Agotado en demo')+'</span><button class="button button-primary button-small" type="button" data-add="'+p.id+'" '+(!p.stock?'disabled':'')+'>'+(p.stock?'Añadir a bolsa':'No disponible')+'</button></div></div></article>').join('');
  }
  document.addEventListener('click',event=>{
    const add=event.target.closest('[data-add]');if(add){const id=Number(add.dataset.add);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();add.textContent='Añadido ✓';setTimeout(()=>{if(add.isConnected)add.textContent='Añadir a bolsa';},900);}
    const qty=event.target.closest('[data-qty]');if(qty){const id=Number(qty.dataset.id),item=cart.find(x=>x.id===id);if(item){item.qty+=Number(qty.dataset.qty);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save();}}
    const remove=event.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));save();}
    if(event.target.id==='clear-cart'){cart=[];save();const msg=document.getElementById('cart-message');if(msg)msg.textContent='Bolsa vaciada.';}
    if(event.target.id==='continue-shopping')document.getElementById('search')?.scrollIntoView({behavior:'smooth',block:'center'});
    if(event.target.id==='reset-filters'){document.getElementById('search').value='';document.getElementById('category').value='';document.getElementById('price').value='';document.getElementById('sort').value='featured';render();}
    if(event.target.id==='toggle-view'){const grid=document.getElementById('catalog-grid');const active=grid.classList.toggle('list-view');event.target.textContent=active?'Vista de cuadrícula':'Vista de lista';event.target.setAttribute('aria-pressed',String(active));}
    if(event.target.id==='copy-order'){const msg=document.getElementById('cart-message');if(!cart.length){if(msg)msg.textContent='Añade al menos un modelo antes de copiar el resumen.';return;}const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return p.name+' x '+item.qty+' — '+money(p.price*item.qty);});const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);const summary='RESUMEN DEMOSTRATIVO LUXTIME\n'+lines.join('\n')+'\nTOTAL ESTIMADO: '+money(total)+'\nEste resumen no constituye una compra ni un pedido real.';if(navigator.clipboard?.writeText){navigator.clipboard.writeText(summary).then(()=>{if(msg)msg.textContent='Resumen copiado. Es una simulación; no se ha generado ningún pedido.';}).catch(()=>{if(msg)msg.textContent=summary;});}else if(msg)msg.textContent=summary;}
  });
  ['search','category','price','sort'].forEach(id=>document.getElementById(id)?.addEventListener(id==='search'?'input':'change',render));
  render();updateCart();
})();