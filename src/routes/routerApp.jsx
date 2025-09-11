import { Routes, Route } from 'react-router-dom'
import ModaNiñas from '../pages/ModaNiñas'
import ModaNiños from '../pages/ModaNiños'
import ModaBebes from '../pages/ModaBebes'


export let routerApp = [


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




