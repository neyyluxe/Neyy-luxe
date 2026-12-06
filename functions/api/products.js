export async function onRequestGet({env}) {
  try {
    const {results} = await env.DB.prepare(
      'SELECT id,name,category,price,description,image,available,favorite,variants FROM products ORDER BY created_at DESC'
    ).all();

    const products = results.map(p => {
      let variants = [];
      try {
        const parsed = JSON.parse(p.variants || '[]');
        if (Array.isArray(parsed)) {
          variants = parsed.map(v => ({
            value: String(v.value || ''),
            price: Number(v.price) || 0
          })).filter(v => v.value);
        }
      } catch (_) {}

      return {
        id: p.id,
        name: p.name,
        category: p.category,
        price: Number(p.price),
        description: p.description,
        image: p.image,
        available: !!p.available,
        favorite: !!p.favorite,
        variants
      };
    });

    return Response.json(products, {
      headers: {'Cache-Control':'no-store'}
    });
  } catch(e) {
    return Response.json(
      {error:'Base de données non configurée.'},
      {status:503}
    );
  }
}
