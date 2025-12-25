import { useState } from 'react'
import AppRoute from './routes/routes.jsx'
import './App.css'
import { ToastContainer } from 'react-toastify';
import { Provider } from 'react-redux';
import { store } from './redux/store.js';
import { AuthProvider } from './hooks/AuthContext.jsx';


function App() {

  return (
    <>
      <Provider store={store}>
        <ToastContainer />
        <AuthProvider>
          <AppRoute />

        </AuthProvider>

      </Provider>
    </>
  )
}

export default App
