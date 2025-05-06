import React from 'react';
import { HeaderProvider } from '../contexts/app-settings-context';
import AppSettingsPage from './app-settings-page';

const AppSettingsPageContent = () => {
  return (
    <HeaderProvider>
      <AppSettingsPage />
    </HeaderProvider>
  );
};

export default AppSettingsPageContent;
