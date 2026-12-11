import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import '@fontsource-variable/plus-jakarta-sans'
import './index.css'
import Home from './components/Home/Home.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Erro from './components/PaginaErro/Erro.jsx'
import Carregando from './components/Carregando/Carregando.jsx'

// Carrega cada página só quando a rota é aberta (o mapa do Google, por
// exemplo, só entra no bundle de /contato).
const page = (load) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    errorElement: <Erro />,
    hydrateFallbackElement: <Carregando />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/assistencia", lazy: page(() => import('./components/Assistencia/Assistencia.jsx')) },
      { path: "/assistencia/:id", lazy: page(() => import('./components/AssistenciaEspecifica/AssistenciaEsp.jsx')) },
      { path: "/contato", lazy: page(() => import('./components/Contato/Contato.jsx')) },
      { path: "/sobrenos", lazy: page(() => import('./components/Sobrenos/Sobrenos.jsx')) },
      { path: "/trabalheconosco", lazy: page(() => import('./components/TrabalheConosco/TrabalheConosco.jsx')) },
      { path: "/politicas", lazy: page(() => import('./components/Politicas/Politicas.jsx')) },
      { path: "/produtos", lazy: page(() => import('./components/Produtos/Produtos.jsx')) },
      { path: "/planos", lazy: page(() => import('./components/Planos/Planos.jsx')) },
      { path: "/politica-de-privacidade", lazy: page(() => import('./components/PoliticaPrivacidade/PoliticaPrivacidade.jsx')) },
      { path: "*", lazy: page(() => import('./components/PaginaErro/NaoEncontrada.jsx')) },
    ],
  },
]);

const fontFamily =
  '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1D4ED8',
      dark: '#1E40AF',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#475569',
    },
    divider: '#E2E8F0',
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily,
    button: { textTransform: 'none', fontWeight: 700, letterSpacing: 0 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: false },
      styleOverrides: {
        root: {
          borderRadius: '999px',
          textTransform: 'none',
          fontWeight: 700,
          padding: '10px 22px',
          transition:
            'background-color .25s cubic-bezier(0,0,.3,1), box-shadow .25s cubic-bezier(0,0,.3,1), transform .25s cubic-bezier(0,0,.3,1), border-color .25s cubic-bezier(0,0,.3,1)',
          '&:active': { transform: 'scale(0.98)' },
        },
        sizeLarge: { padding: '13px 28px', fontSize: '1rem' },
        containedPrimary: {
          backgroundColor: '#1D4ED8',
          color: '#FFFFFF',
          boxShadow: '0 10px 24px -12px rgba(29, 78, 216, 0.55)',
          '&:hover': {
            backgroundColor: '#1E40AF',
            boxShadow: '0 14px 28px -12px rgba(29, 78, 216, 0.65)',
          },
        },
        outlinedPrimary: {
          borderColor: '#BFDBFE',
          color: '#1D4ED8',
          backgroundColor: '#FFFFFF',
          '&:hover': { borderColor: '#2563EB', backgroundColor: '#EFF6FF' },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { transition: 'background-color .2s' } },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
