import { Container } from '../../components'
import heroImg from '../../assets/hero-travel-logo.svg'

function Home() {
  return (
    <Container>
      <img src={heroImg} alt="Hero" className="hero-img" />
    </Container>
  )
}

export default Home