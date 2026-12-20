import { GlobalContext } from "../context/GlobalContext";
import Product from "./Product";
import React from "react";

const ProductList = () =>  {
    const context = React.useContext(GlobalContext);

    if (context === null || context.data === null ) return null;

    return (
        <>
            <button onClick={() => context.cleanData()}>Limpar</button>

            {context.data.map((product) => (
                <Product key={product.id} data={product} />
            ))} 
        </>
    );
}

export default ProductList;