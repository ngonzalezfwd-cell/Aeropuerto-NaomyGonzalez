import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import AdminDashboard from '../pages/AdminDashboard'
import ClientDashboard from '../pages/ClientDashboard'


import EditFlight from '../pages/EditFlight'

function Routing() {
  return (
    <div className='app'>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/Login' element={<Login />} />
            <Route path='/Register' element={<Register />} />
            <Route path='/Admin' element={<AdminDashboard />} />
            <Route path='/dashboard' element={<ClientDashboard />} />
            <Route path='/AddFlight' element={<EditFlight />} />
            <Route path='/EditFlight/:id' element={<EditFlight />} />
        </Routes>
    </div>
  )
}

export default Routing