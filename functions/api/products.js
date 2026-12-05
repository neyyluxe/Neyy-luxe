export async function onRequestGet({env}) {
  try {
    const {results} = await env.DB.prepare('SELECT id,name,category,price,description,image,available,favorite,stock FROM products ORDER BY created_at DESC').all();
    return Response.json(results.map(p=>({...p,available:!!p.available,favorite:!!p.favorite,price:Number(p.price),stock:Number(p.stock)})), {headers:{'Cache-Control':'no-store'}});
  } catch(e) { return Response.json({error:'Base de données non configurée.'},{status:503}); }
}
