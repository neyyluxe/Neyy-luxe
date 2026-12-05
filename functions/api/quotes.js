const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function onRequestPost({request,env}) {
  try {
    const body=await request.json();
    const firstname=String(body.firstname||'').trim().slice(0,100), snapchat=String(body.snapchat||'').trim().slice(0,100), message=String(body.message||'').trim().slice(0,2000);
    if(!firstname) return json({success:false,error:'Veuillez renseigner votre prénom.'},400);
    if(!Array.isArray(body.items)||!body.items.length||body.items.length>80) return json({success:false,error:'Votre demande ne contient aucun article.'},400);
    const ids=[...new Set(body.items.map(x=>String(x.product_id||'')))];
    const products=[];
    for(const id of ids){const p=await env.DB.prepare('SELECT id,name,price,available,stock FROM products WHERE id=?').bind(id).first();if(!p||!p.available)return json({success:false,error:'Un produit de votre sélection n’est plus disponible.'},400);products.push(p)}
    const items=body.items.map(x=>{const p=products.find(p=>p.id===String(x.product_id));const quantity=Math.max(1,Math.min(999,Math.floor(Number(x.quantity)||1)));return {product_id:p.id,name:p.name,quantity,unit_price:Number(p.price),line_total:Number(p.price)*quantity}});
    const count=items.reduce((s,x)=>s+x.quantity,0),total=items.reduce((s,x)=>s+x.line_total,0),id=crypto.randomUUID();
    if (count < 12) {
  return json({ success: false, error: "La commande minimum est de 12 articles au total." }, 400);
}
    await env.DB.prepare('INSERT INTO quotes (id,firstname,snapchat,message,items_json,item_count,indicative_total,status) VALUES (?,?,?,?,?,?,?,?)').bind(id,firstname,snapchat,message,JSON.stringify(items),count,total,'new').run();
    if(env.WEB3FORMS_KEY){const form=new FormData();form.append('access_key',env.WEB3FORMS_KEY);form.append('subject','Nouvelle demande de devis NEYY LUXE');form.append('from_name','NEYY LUXE');form.append('Prénom',firstname);form.append('Snapchat',snapchat);form.append('Message',message);form.append('Articles',items.map(x=>`${x.name} x ${x.quantity} — ${x.line_total.toFixed(2)} €`).join('\n'));form.append('Montant indicatif',`${total.toFixed(2)} €`);form.append('Référence',id);try{await fetch('https://api.web3forms.com/submit',{method:'POST',body:form})}catch(_){}}
    return json({success:true,reference:id});
  } catch(e){return json({success:false,error:'Impossible d’enregistrer la demande pour le moment.'},503)}
}
