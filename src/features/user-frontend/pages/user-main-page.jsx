import React from 'react';
import Layout from '../../../common/layouts/layouts';
import ImageSlider from '../components/user-navbar'; 
import Collection from '../components/user-collection';
import ProductComponent from '../components/user-product';

function MainPage() {
  return (
    <Layout>
      <ImageSlider />
      <Collection />
      <ProductComponent />
    </Layout>
  );
}

export default MainPage;
