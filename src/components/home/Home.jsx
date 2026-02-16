import React, { useEffect, useState } from 'react'

export default function Home() {

    const [products, setProducts] = useState([]);
    const [isLoader, setIsLoader] = useState(true);
    const [error, setError] = useState('');

    const getProducts = async () => {
        try {
            const respons = await fetch("https://dummyjson.com/products");
            const data = await respons.json();
            setProducts(data.products);

        } catch (error) {
            setError("error ,try again");
        }
        finally {
            setIsLoader(false);
        }
    }

    useEffect(() => {
        getProducts();
    }, [])

    if (isLoader) {
        return <h2>Loading.....</h2>
    }
    if (error) {
        return <h2>{error}</h2>;
    }
    return (
        <section className='posts'>
            <div className='container'>
                <div className='row g-4'>
                    {products.map(product => {
                        return <div className='col-md-4'>
                            <div className='post'>
                                <h2 className='fs-4'>{product.title}</h2>
                            </div>
                        </div>
                    })}
                </div>
            </div>
        </section>
    )
}
