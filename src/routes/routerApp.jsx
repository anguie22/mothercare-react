import { Routes, Route } from 'react-router-dom'
import ModaNiñas from '../pages/ModaNiñas'
import ModaNiños from '../pages/ModaNiños'
import ModaBebes from '../pages/ModaBebes'
import Layout from '../Layouts/Layout'
import ErrorNotFound from '../pages/ErrorNotFound'
import Home from '../pages/Home'
import Formulario from '../pages/Formulario'
import QuienesSomos from '../pages/QuinesSomos'
import Ofertas from '../pages/Ofertas'
import Devoluciones from '../pages/Devoluciones'


export let routerApp = [

    {
        path: "/Formulario",
        element: <Layout><Formulario/></Layout>
    },

     { path:"/home", 
       element: <Layout><Home /></Layout>
     },

     { 
        path:"/devoluciones",
        element: <Layout><Devoluciones /></Layout> 
    },

     { 
        path:"*", 
        element: <Layout><ErrorNotFound /></Layout> 
    },

    {
         path:"/Quienessomos", 
         element: <Layout><QuienesSomos /></Layout> 
        },


    {
         path:"/Ofertas", 
         element: <Layout><Ofertas/></Layout>
         }, 


    {
        path: "/moda-niñas",
        element: <ModaNiñas />,
    },

    {
        path: "/moda-niños",
        element: <ModaNiños />,
    },
    
    {
        path: "/moda-bebes",
        element: <ModaBebes />,
    },
    {
        path: "/",
        element: <h1>Hello World</h1>,
    }


];




