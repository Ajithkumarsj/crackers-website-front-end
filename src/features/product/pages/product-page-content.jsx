import React from 'react'
import ProductPage from './product-page'
import {  ProductProvider } from '../contexts/product-context'

const ProductPageContent = () => {
  return (
    <ProductProvider>
      <ProductPage />
    </ProductProvider>
  )
}

export default ProductPageContent