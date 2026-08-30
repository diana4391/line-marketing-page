import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Coupons from './components/Coupons'
import ContactForm from './components/ContactForm'
import Subscription from './components/Subscription'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Coupons />
        <ContactForm />
        <Subscription />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
