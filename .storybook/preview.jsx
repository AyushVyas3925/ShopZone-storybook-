import '../src/index.css';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../src/store/store';
import React from 'react';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'circlehollow', title: 'Light Mode' },
          { value: 'dark', icon: 'circle', title: 'Dark Mode' },
        ],
        showName: true,
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Disable the default backgrounds tool to avoid confusion
    backgrounds: { disable: true },
    a11y: {
      test: 'todo'
    }
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'light';
      
      React.useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);
        // Force the background color of the preview area to match our theme
        document.body.style.backgroundColor = theme === 'dark' ? '#121212' : '#f0f2f5';
      }, [theme]);

      return (
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <BrowserRouter>
              <div 
                data-theme={theme} 
                style={{ 
                  padding: '2rem', 
                  minHeight: '100vh', 
                  backgroundColor: 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                <Story />
              </div>
            </BrowserRouter>
          </PersistGate>
        </Provider>
      );
    },
  ],
};

export default preview;
