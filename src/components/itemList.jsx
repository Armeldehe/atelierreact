import React from 'react'
import { products } from './produits'
import Item from './item'
/**
* @author
* @function ItemList
**/

const ItemList = (props) => {
  const alertProduct = (productName) => {
    alert(`Product: ${productName}`);
  }
  return(
    <div className="item-list-container">
        {
            products.map((product, index)=> {
            return (<Item key={index} product={product} myAlertfunc={alertProduct} />)
            
            })
        }
        
    </div>
   )
  }
export default ItemList