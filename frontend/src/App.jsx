
import { useState } from 'react'
import './index.css'

function App() {
  const [crop, setCrop] = useState('Wheat')
  const [location, setLocation] = useState('Pune, Maharashtra')
  const [image, setImage] = useState(null)

  return (
    <main className="app">
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">❄</span>
          <span>Winter<span className="brand-green">Crop</span> Shield</span>
        </a>

        <div className="nav-right">
          <span className="demo-label">DEMO MODE</span>
          <div className="avatar">F</div>
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">WINTER CROP INTELLIGENCE</p>
          <h1>Good morning, Farmer <span>🌱</span></h1>
          <p className="subtitle">
            Stay ahead of winter risks. Protect your crops with timely insights.
          </p>
        </div>
        <div className="date-card">
          <span>❄️</span>
          <div>
            <strong>Winter Protection</strong>
            <small>Your farm, monitored smarter</small>
          </div>
        </div>
      </section>

      <section className="selection-panel">
        <div className="field">
          <label htmlFor="location">FARM LOCATION</label>
          <input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location"
          />
        </div>

        <div className="field">
          <label htmlFor="crop">SELECT YOUR CROP</label>
          <select
            id="crop"
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
          >
            <option>Wheat</option>
            <option>Potato</option>
            <option>Mustard</option>
            <option>Chickpea</option>
            <option>Peas</option>
          </select>
        </div>

        <button className="primary-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Update Farm →
        </button>
      </section>

      <div className="section-heading">
        <div>
          <h2>Farm Weather Overview</h2>
          <p>Sample readings for {location || 'your farm'} · {crop}</p>
        </div>
        <span className="demo-tag">SAMPLE DATA</span>
      </div>

      <section className="weather-grid">
        <article className="weather-card">
          <div className="card-top">
            <span>🌡️</span>
            <span className="muted">Temperature</span>
          </div>
          <strong>8°C</strong>
          <small>Feels like 6°C</small>
        </article>

        <article className="weather-card">
          <div className="card-top">
            <span>💧</span>
            <span className="muted">Humidity</span>
          </div>
          <strong>82%</strong>
          <small>High moisture levels</small>
        </article>

        <article className="weather-card">
          <div className="card-top">
            <span>🌫️</span>
            <span className="muted">Visibility</span>
          </div>
          <strong>Low</strong>
          <small>Fog conditions possible</small>
        </article>

        <article className="weather-card">
          <div className="card-top">
            <span>💨</span>
            <span className="muted">Wind Speed</span>
          </div>
          <strong>6 km/h</strong>
          <small>Light breeze</small>
        </article>
      </section>

      <div className="section-heading">
        <div>
          <h2>Winter Risk Assessment</h2>
          <p>Potential environmental risks to your {crop.toLowerCase()} crop.</p>
        </div>
      </div>

      <section className="risk-grid">
        <article className="risk-card frost">
          <div className="risk-icon">🥶</div>
          <div>
            <span className="risk-label">FROST RISK</span>
            <h3>High</h3>
            <p>Low temperatures may threaten sensitive crop stages.</p>
          </div>
          <span className="risk-status">ATTENTION</span>
        </article>

        <article className="risk-card fog">
          <div className="risk-icon">🌫️</div>
          <div>
            <span className="risk-label">FOG / DISEASE CONDITIONS</span>
            <h3>Moderate</h3>
            <p>High humidity may create conditions favorable to fungal diseases.</p>
          </div>
          <span className="risk-status">MONITOR</span>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h2>Crop Health Diagnosis</h2>
              <p>Upload a crop or leaf photograph for AI-assisted analysis.</p>
            </div>
            <span className="panel-icon">🔬</span>
          </div>

          <label className="upload-area">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
            <span className="upload-icon">📷</span>
            <strong>{image ? image.name : 'Upload crop image'}</strong>
            <small>{image ? 'Image selected — diagnosis integration coming soon' : 'PNG, JPG or JPEG'}</small>
          </label>

          <button className="secondary-btn" disabled={!image}>
            Diagnosis integration coming soon
          </button>
        </article>

        <article className="panel advisory">
          <div className="panel-heading">
            <div>
              <h2>Farmer Advisory</h2>
              <p>Suggested precautionary actions</p>
            </div>
            <span className="panel-icon">🌾</span>
          </div>

          <div className="advisory-item">
            <span>01</span>
            <p>Monitor overnight temperatures and local frost conditions.</p>
          </div>
          <div className="advisory-item">
            <span>02</span>
            <p>Inspect leaves regularly for unusual spots or fungal symptoms.</p>
          </div>
          <div className="advisory-item">
            <span>03</span>
            <p>Follow local agricultural advisories before taking protective action.</p>
          </div>
          <small className="advisory-note">Illustrative recommendations · Not a live agricultural advisory</small>
        </article>
      </section>

      <footer>
        <span>❄ Winter Crop Shield</span>
        <span>Building smarter winter protection for farmers.</span>
      </footer>
    </main>
  )
}

export default App
