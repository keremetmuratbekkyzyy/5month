import { NavLink, Outlet, useNavigation } from 'react-router-dom'

export default function RootLayout() {
    const navigation = useNavigation()

    return (
        <div>
            <header>
                <h2>Магазин товаров</h2>
                <nav>
                    <NavLink to="/" end>Главная</NavLink>
                    <NavLink to="/products">Каталог</NavLink>
                    <NavLink to="/about">О нас</NavLink>
                </nav>
            </header>
            {navigation.state === 'loading' && <p>Загрузка...</p>}
            <Outlet />
        </div>
    )
}
