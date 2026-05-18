import React from 'react'
import Footer from './Footer'
import Header from './Header'
import { Outlet } from 'react-router'
import { Provider } from 'react-redux'
import { store } from '../../redux/store'

const MainLayout = () => {
  return (
    <div>
    <Provider store={store}>
      <Header/>
      <Outlet/>
      <Footer/>
      </Provider>
    </div>
  )
}

export default MainLayout
