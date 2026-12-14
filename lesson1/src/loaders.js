const API = 'https://dummyjson.com/products'

export async function productsLoader({ request }) {
    const url = new URL(request.url)
    const q = url.searchParams.get('q') || ''
    const category = url.searchParams.get('category') || ''

    let link = API + '?limit=0'

    if (category) {
        link = API + '/category/' + encodeURIComponent(category) + '?limit=0'
    } else if (q) {
        link = API + '/search?q=' + encodeURIComponent(q) + '&limit=0'
    }

    const response = await fetch(link)
    if (!response.ok) throw new Error('Не удалось загрузить товары')
    const data = await response.json()

    const res = await fetch(API + '/category-list')
    if (!res.ok) throw new Error('Не удалось загрузить категории')
    const categories = await res.json()

    let products = data.products
   
    if (category && q) {
        products = products.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
    }

    return { products, categories }
}

export async function productLoader({ params }) {
    const response = await fetch(API + '/' + params.id)
    if (!response.ok) {
        if (response.status === 404) throw new Error('Товар не найден')
        throw new Error('Не удалось загрузить товар')
    }
    return response.json()
}
