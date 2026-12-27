const main = document.querySelector('main')
const money = value => 'Rs ' + value.toLocaleString('en-US')
const safe = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const projects = [
  ['pipeline','green','Sales CRM','Leadline','Track enquiries from first contact to a signed deal.',
   '<path d="M20 135V95H75V55H130V15H185V135Z" fill="#cbfa89"/><path d="M22 67L82 7M45 7H82V44" stroke="white" stroke-width="6" fill="none"/>'],
  ['shop','orange','E-commerce','Dawn Coffee','Build a coffee order and check delivery costs before checkout.',
   '<circle cx="108" cy="75" r="72" fill="#fb7536"/><path d="M142 54Q212 41 157 99H125" fill="none" stroke="#fff3da" stroke-width="12"/><path d="M46 40H154Q154 125 100 125T46 40" fill="#fff3da"/><ellipse cx="100" cy="40" rx="54" ry="14" fill="#48291a"/>'],
  ['booking','blue','Appointments','Studio Hours','Reserve a photography session and manage availability.',
   '<rect x="37" y="20" width="140" height="120" rx="18" fill="white"/><path d="M37 53H177M70 8V34M144 8V34" stroke="#293a86" stroke-width="9"/><circle cx="107" cy="96" r="30" fill="#525fe1"/><path d="M107 75V96L122 106" stroke="white" fill="none" stroke-width="5"/>']
]
const stages = ['Enquiry','Proposal','Won']
const products = [['House blend',1850,'Chocolate · Almond','#ffbc85'],['Highland',2400,'Peach · Honey','#c6d2fc'],['Night roast',2100,'Caramel · Cocoa','#cce1ba']]
const slots = ['10:00','12:00','14:00','16:00']
const initial = {leads:[['Atlas Interiors',95000,0],['Olive Studio',140000,1],['River Books',75000,2]],cart:[0,0,0],sessions:[]}
let data = JSON.parse(localStorage.getItem('as-portfolio-v1') || 'null') || initial
function tomorrow(){
  const d = new Date()
  d.setDate(d.getDate()+1)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
let day = tomorrow()
function save(message=''){
  localStorage.setItem('as-portfolio-v1', JSON.stringify(data))
  render(message)
}
function home(){
  return `<section><small>Custom web development / Selected demos</small>
    <h1>Software for the way<br>your business works.</h1>
    <p>I build online stores, booking systems and internal tools. Try a sample workflow below to see how it could fit your business.</p></section>
    <div class="grid">${projects.map(([id,color,type,name,desc,art])=>
      `<a class="tile ${color}" href="#${id}"><small>${type}</small><svg aria-hidden="true" viewBox="0 0 210 150">${art}</svg><h2>${name}</h2><p>${desc}</p><b>Try demo ↗</b></a>`).join('')}</div>
    <aside><h2>Have a project in mind?</h2>Share your current process and the part you want to improve. <a href="https://github.com/Abubakarshahid7"><u>View my GitHub profile ↗</u></a></aside>`
}
function pipeline(){
  const total = list => money(list.reduce((sum,item)=>sum+item[1],0))
  return `<aside class="green row">Open pipeline <h2>${total(data.leads.filter(l=>l[2]<2))}</h2> Won <h2>${total(data.leads.filter(l=>l[2]===2))}</h2></aside>
  <form class="row"><label>Company<input name="company" required maxlength="45" pattern=".*\\S.*"></label><label>Deal value (PKR)<input name="amount" type="number" required min="1" max="999999999"></label><button>Add lead</button></form>
  <div class="grid">${stages.map((stage,index)=>{
    const list=data.leads.filter(l=>l[2]===index)
    return `<article><small>${stage} · ${list.length}</small><h2>${total(list)}</h2>${list.map(l=>
      `<div class="line"><b>${safe(l[0])}</b><p>${money(l[1])}</p><select aria-label="Stage for deal ${data.leads.indexOf(l)+1}" data-lead="${data.leads.indexOf(l)}">${stages.map((s,i)=>`<option ${i===index?'selected':''}>${s}</option>`).join('')}</select></div>`).join('') || 'No deals'}</article>`
  }).join('')}</div>`
}
function totals(cart){
  const subtotal=cart.reduce((sum,q,i)=>sum+q*products[i][1],0)
  return [subtotal,subtotal && subtotal<4000 ? 250 : 0]
}
function shop(){
  const [sum,fee]=totals(data.cart)
  return `<p>Whole beans · Free delivery from Rs 4,000</p><div class="grid">${products.map(([name,price,notes,color],i)=>
    `<article><svg viewBox="0 0 210 150" aria-hidden="true"><rect width="210" height="150" rx="12" fill="${color}"/><path d="M65 12H145L154 138H56Z" fill="#fff9ec"/><path stroke="#42312a" d="M65 22H145"/><circle cx="105" cy="70" r="27" fill="${color}"/><text x="105" y="79" text-anchor="middle" font-size="30">☀</text><text x="105" y="118" text-anchor="middle">DAWN</text></svg>
    <small>250 g · ${notes}</small><h2>${name}</h2><div class="row">${money(price)}<button data-add="${i}">Add +</button></div></article>`).join('')}</div>
    <aside><h2>Your bag</h2>${data.cart.map((q,i)=>q?`<div class="row line">${products[i][0]} × ${q} · ${money(products[i][1]*q)}<button data-remove="${i}">Remove one</button></div>`:'').join('')}
    ${sum?`Delivery · ${money(fee)}<div class="row"><h2>Total ${money(sum+fee)}</h2><button data-order>Place demo order</button></div>`:'Add a coffee to get started.'}</aside>`
}
function available(date){
  return slots.filter(time=>!data.sessions.some(s=>s.date===date && s.time===time))
}
function booking(){
  const times=available(day)
  return `<aside class="blue"><small>Portrait photography</small><h2>60 minutes · Rs 8,500</h2>Choose a session from tomorrow onwards. All times are local.</aside>
  <form class="row"><label>Session date<input type="date" required name="date" value="${day}" min="${tomorrow()}"></label>
  ${times.length?`<label>Available times<select name="time">${times.map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Sample name<input name="guest" required maxlength="40" pattern=".*\\S.*"></label><button>Reserve slot</button>`:'Fully booked. Choose another date.'}</form>
  <article><h2>My sessions</h2>${data.sessions.map((s,i)=>`<div class="row line"><b>${safe(s.guest)}</b> ${s.date} · ${s.time}<button data-cancel="${i}">Cancel session</button></div>`).join('')||'No reservations yet.'}</article>`
}
function render(message=''){
  const project=projects.find(p=>'#'+p[0]===location.hash)
  if(!project){main.innerHTML=home();return}
  const [id,,type,title]=project
  main.innerHTML=`<section><a href="#">← All demos</a><h1>${title}</h1><small>${type} / Interactive demo</small></section><output aria-live="polite">${message}</output>`+({pipeline,shop,booking})[id]()
}
main.onclick=e=>{
  const d=e.target.dataset
  if('add' in d)data.cart[d.add]++
  else if('remove' in d)data.cart[d.remove]--
  else if('cancel' in d)data.sessions.splice(d.cancel,1)
  else if('order' in d){
    const [sum,fee]=totals(data.cart)
    data.cart.fill(0)
    return save('Demo order confirmed · '+money(sum+fee)+' · No payment taken.')
  }else return
  save()
}
main.onchange=e=>{
  const el=e.target
  if(el.name==='date' && el.validity.valid){day=el.value;render()}
  if('lead' in el.dataset){data.leads[el.dataset.lead][2]=el.selectedIndex;save()}
}
main.onsubmit=e=>{
  e.preventDefault()
  const values=Object.fromEntries(new FormData(e.target))
  if(values.company){
    data.leads.push([values.company.trim(),Number(values.amount),0])
    save('Lead added.')
  }else if(values.date>=tomorrow() && available(values.date).includes(values.time)){
    data.sessions.push({...values,guest:values.guest.trim()})
    save('Demo session reserved.')
  }
}
window.onhashchange=()=>{render();window.scrollTo(0,0)}
render()

