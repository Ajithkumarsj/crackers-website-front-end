import React from 'react'
import { CategoryProvider } from '../contexts/category-context';
import CategoryPage from './category-page';
const CategoryPageContent = () => {
  return (
    <CategoryProvider>
      <CategoryPage />
    </CategoryProvider>
  )
}

export default CategoryPageContent