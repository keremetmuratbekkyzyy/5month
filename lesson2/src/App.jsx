
import './App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { Provider } from 'react-redux'
import { store } from './cart/redux'

function App() {
  // useState локальное состояние

  // state managers:
  // redux
  //zustand 

  return (
    <Provider store={store}>
      <Header/>
      <ProductList/>
      <Cart/>
    </Provider>
  )
}

export default App
