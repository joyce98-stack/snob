let data = [
    {id: 1, name: "Earphones", price: 300},
    {id: 2, name: "Wireless Charger", price: 3000},
    {id: 3, name: "Phone", price: 90000},
    {id: 4, name: "Case", price: 800},
]

export function Products() {
    let productlist = data.map(product =>
        <div>
            <h2>{product.name}</h2>
            <p>ksh.{product.price}</p>
        </div>)

    let productlist2 = data.map(({id, name, price}) =>
        <div>
            <h2>{name}</h2>
            <p>ksh.{price}</p>
        </div>)

    return (<>
        <div className="container">
            <div className="row">
                {productlist}
            </div>
        </div>
    </>)
}