import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { fetchCompanies } from './features/app-settings/services/app-settings-service';

const Main = () => {
  const [title, setTitle] = useState('');
  const [logo, setLogo] = useState('');

  useEffect(() => {
    const loadHeaderData = async () => {
      try {
        const headerData = await fetchCompanies();
        console.log('Fetched company header:', headerData);

        const header = Array.isArray(headerData) ? headerData[0] : headerData;

        setTitle(header?.title || '');
        setLogo(header?.logo || '');
      } catch (err) {
        console.error('Failed to load header data:', err);
      }
    };

    loadHeaderData();
  }, []);

  useEffect(() => {
    if (title) document.title = title;

    if (logo) {
      const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
      link.rel = 'icon';
      link.href = logo;
      document.head.appendChild(link);
    }
  }, [title, logo]);

  return <App />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Main />);
