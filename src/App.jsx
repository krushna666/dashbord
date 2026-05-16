import { useState } from 'react'
import ContactForm from './ContactForm'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('contact')

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h1 className="sidebar-title">Dashboard</h1>
        <nav>
          <ul>
            <li>
              <button
                className={activeSection === 'home' ? 'active' : ''}
                onClick={() => setActiveSection('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className={activeSection === 'contact' ? 'active' : ''}
                onClick={() => setActiveSection('contact')}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="main-content">
        {activeSection === 'home' && (
          <div className="home-section">
            <h2>Welcome to the Dashboard</h2>
            <p>This is the home section. You can add widgets, charts, or other dashboard elements here.</p>
          </div>
        )}
        {activeSection === 'contact' && <ContactForm />}
      </main>
    </div>
  )
}

export default App
