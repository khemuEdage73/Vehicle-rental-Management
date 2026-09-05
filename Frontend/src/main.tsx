import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store.ts';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  <StrictMode>
    <Provider store={store}>
    <App />
    <ToastContainer position="top-center" autoClose={3000} />
    </Provider>
  </StrictMode>
  </BrowserRouter>
)
