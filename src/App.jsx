import equilibriumArtwork from './assets/equilibrium.svg'
import creatorAvatar from './assets/creator-avatar.svg'
import './App.css'

function EthereumIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 11 18">
      <path d="M5.5 0 0 9.18l5.5 3.25L11 9.18 5.5 0Z" fill="currentColor" />
      <path d="m0 10.22 5.5 7.18 5.5-7.18-5.5 3.25L0 10.22Z" fill="currentColor" opacity=".6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 17 17">
      <path
        d="M8.5 1.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 1.4a5.6 5.6 0 1 1 0 11.2 5.6 5.6 0 0 1 0-11.2Zm-.7 1.4v4.55l3.33 1.98.72-1.21-2.65-1.57V4.3H7.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

function App() {
  return (
    <div className="page">
      <main className="card">
        <div className="card__images">
          <img
            className="card__artwork"
            src={equilibriumArtwork}
            alt="A luminous blue crystal floating in a dark, atmospheric space"
          />
          <div className="card__image-overlay" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path
                d="M1.5 24s8.2-13.5 22.5-13.5S46.5 24 46.5 24 38.3 37.5 24 37.5 1.5 24 1.5 24Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="24" cy="24" r="6.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="card__content">
          <div className="card__title">
            <h1>Equilibrium #3429</h1>
          </div>
          <p id="info">Our Equilibrium collection promotes balance and calm.</p>

          <div className="card__time">
            <div className="card__time-left">
              <EthereumIcon />
              <span>0.041 ETH</span>
            </div>
            <div className="card__time-right">
              <ClockIcon />
              <span>3 days left</span>
            </div>
          </div>

          <div className="card__creator">
            <img src={creatorAvatar} alt="" />
            <p>
              Creation of <a href="https://www.crio.do" target="_blank" rel="noreferrer">Jules Wyvern</a>
            </p>
          </div>
        </div>
      </main>

      <footer>
        <span>
          Challenge by{' '}
          <a href="https://www.crio.do" target="_blank" rel="noreferrer">
            Crio.Do
          </a>
          . Coded by{' '}
          <a href="https://www.github.com/sriram123721" target="_blank" rel="noreferrer">
            Sriram
          </a>
          .
        </span>
      </footer>
    </div>
  )
}

export default App
