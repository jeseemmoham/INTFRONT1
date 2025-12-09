
import './App.css'
import Header from './components/Header'
import Card from './components/Card'
import Counter from './components/Counter'
function App() {
  return (
    <>
      <Header/>
      <section>
      <Card movie="Shajahan" rating="10" image="https://sund-images.sunnxt.com/8623/1920x1080_Shajahan_8623_8548ea65-2acd-4a3c-889e-bf92264aa5b0.jpg"/>
      <Card movie="Minnale" rating="9.5" image="https://pbs.twimg.com/media/CUO7raaUkAAqE1Z.jpg"/>
      <Card movie="Bombay" rating="9" image="https://static.digit.in/OTT/v2/images/bombay-827349.jpg"/>
      <Card movie="Vaseegara" rating="8.5" image="https://starzplay-img-prod-ssl.akamaized.net/1200w/ev-simplysouth-avod/AVODVASEEGARAY2003MTA/AVODVASEEGARAY2003MTA-1536x614-DHE.jpg"/>
      </section>
      <Counter/>
    </>
  )
}

export default App
