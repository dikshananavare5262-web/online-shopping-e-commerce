const P={"bag": ["Canvas tote bag", 499], "bottle": ["Steel water bottle", 699], "lamp": ["LED desk lamp", 1199], "pouch": ["Travel pouch", 349], "notebook": ["Recycled notebook", 199], "pens": ["Gel pen set", 149]};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let cart={};try{cart=JSON.parse(localStorage.getItem('cart'))||{}}catch(e){}
function draw(){
 try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}
 const ids=Object.keys(cart).filter(i=>P[i]);
 if($('#count'))$('#count').textContent=ids.reduce((n,i)=>n+cart[i],0);
 const box=$('#cart');if(!box)return;
 box.innerHTML=ids.length?ids.map(i=>`<div class="row"><b>${P[i][0]}</b><span><button data-q="${i}" data-d="-1" aria-label="Remove one">−</button> ${cart[i]} <button data-q="${i}" data-d="1" aria-label="Add one">+</button></span><span>₹${P[i][1]*cart[i]}</span></div>`).join('')+`<h3>Total: ₹${ids.reduce((n,i)=>n+P[i][1]*cart[i],0)}</h3>`:'<p>Your cart is empty. <a href="shop.html">Add something from the shop</a>.</p>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.add){cart[d.add]=(cart[d.add]||0)+1;b.textContent='Added';setTimeout(()=>b.textContent='Add to cart',900);draw()}
 if(d.q){cart[d.q]+=+d.d;if(cart[d.q]<1)delete cart[d.q];draw()}
 if(d.info){$('#info').textContent=d.info;$$('.track button').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(b.id==='menu')b.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
});
function filter(){let n=0;$$('[data-cat]').forEach(a=>{const ok=a.dataset.name.includes($('#q').value.toLowerCase().trim())&&(!$('#cat').value||a.dataset.cat===$('#cat').value);a.hidden=!ok;n+=ok});$('#none').hidden=n>0}
if($('#q')){$('#q').oninput=filter;$('#cat').onchange=filter}
$$('form[data-demo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const m=f.querySelector('.msg');
 if('clear' in f.dataset){if(!Object.keys(cart).length){m.textContent='Your cart is empty. Add a product first.';return}cart={};draw()}
 m.textContent=f.dataset.demo;f.reset()});
draw();