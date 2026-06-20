import * as React from 'react';
import PropTypes from 'prop-types';
import Head from 'next/head';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider, CssBaseline } from '@mui/material';

// Bootstrap CSS — provides the responsive grid, navbar, and alert styling.
import 'bootstrap/dist/css/bootstrap.min.css';
// App global styles (task status indicators, layout helpers).
import '../styles/globals.css';

import theme from '../src/theme';
import createEmotionCache from '../src/createEmotionCache';

const clientSideEmotionCache = createEmotionCache();

export default function MyApp(props) {
  const {
    Component,
    emotionCache = clientSideEmotionCache,
    pageProps,
  } = props;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>Task Management Application</title>
        <meta
          name="viewport"
          content="initial-scale=1, width=device-width"
        />
        <meta
          name="description"
          content="Manage your tasks: add, view, edit and delete with a responsive React/Next.js + Material UI interface."
        />
      </Head>
      <ThemeProvider theme={theme}>
        {/* CssBaseline normalizes styles using the MUI theme. */}
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </CacheProvider>
  );
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  emotionCache: PropTypes.object,
  pageProps: PropTypes.object.isRequired,
};
