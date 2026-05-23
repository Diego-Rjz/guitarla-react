import { db } from './db'
import Header from './components/Header'
import Body from './components/Body'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Body guitarras={db} />
      <Footer />
    </>
  )
}

export default App
