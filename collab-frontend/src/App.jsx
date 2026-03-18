import React from 'react';
import {BrowserRouter, Routes,Route,Navigate} from "react-router-dom";

import {AuthProvider, useAuth} from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Incidents from './pages/Incidents';
import Chat from './pages/Chat';

//layout wrapper
function AppLayout({children}){
  return (
    <div style={{display:"flex" ,minHeight:"100vh"}}>
      <Navbar />
      <main style={{ marginLeft :"220px" , flex:1,minHeight:"100vh", overflowY:"auto"}}>
        {children}

      </main>
    </div>
  );
}

function PrivateRoute({children}){
  const {user} = useAuth();
  return user ? children :<Navigate to="/login" replace/>;

}

//redirect to dashboard if already authenticated
function PublicRoute({ children}){
  const {user} = useAuth();
  return !user ? children :<Navigate to="/dashboard" replace />;

}

function AppRoutes(){
  return (
    <Routes>
      
        
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />

       {/* Protected */}
      <Route path="/dashboard" element={
        <PrivateRoute>
          <AppLayout><Dashboard /></AppLayout>
        </PrivateRoute>
      } />
      <Route path="/tasks" element={
        <PrivateRoute>
          <AppLayout><Tasks /></AppLayout>
        </PrivateRoute>
      } />
      <Route path="/incidents" element={
        <PrivateRoute>
          <AppLayout><Incidents /></AppLayout>
        </PrivateRoute>
      } />
      <Route path="/chat" element={
        <PrivateRoute>
          <AppLayout><Chat /></AppLayout>
        </PrivateRoute>
      } />
 
      {/* Default redirect */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}