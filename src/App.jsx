import 'remixicon/fonts/remixicon.css'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Form from './components/Form'
import store from './redux/store'
import { Provider } from 'react-redux'

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/customerform' element={<Form />} />
        </Routes>
      </BrowserRouter>
    </Provider>

  )
}

export default App