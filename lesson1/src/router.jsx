import { createBrowserRouter } from 'react-router-dom'
import RootLayout from './RootLayout'
import Home from './pages/Home'
import Products from './pages/Products'
import Product from './pages/Product'
import About from './pages/About'
import NotFound from './pages/NotFound'
import ErrorPage from './pages/ErrorPage'
import { productsLoader, productLoader } from './loaders'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            {
                path: 'products',
                element: <Products />,
                loader: productsLoader,
                errorElement: <ErrorPage />
            },
            {
                path: 'products/:id',
                element: <Product />,
                loader: productLoader,
                errorElement: <ErrorPage />
            },
            { path: 'about', element: <About /> },
            { path: '*', element: <NotFound /> }
        ]
    }
])
