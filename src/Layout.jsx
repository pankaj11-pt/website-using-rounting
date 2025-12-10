import React from 'react'
import Footer from './components/footer/Footer'
import Headere from './components/header/Headere'
import { Outlet } from 'react-router-dom'
function Layout() {
    return (
        <>
            <Headere />
            <Outlet />
            <Footer />

        </>
    )
}

export default Layout