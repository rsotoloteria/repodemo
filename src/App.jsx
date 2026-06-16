import React from 'react'

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <h1>Producto increíble</h1>
          <p className="lead">Una landing demo en React creada con Vite.</p>
          <a className="btn" href="#features">Comenzar</a>
        </div>
      </header>

      <main className="container">
        <section id="features" className="features">
          <div className="feature">
            <h3>Fácil de usar</h3>
            <p>Interfaz simple y directa para comenzar rápido.</p>
          </div>
          <div className="feature">
            <h3>Rápido</h3>
            <p>Construido con Vite y React para desarrollo ágil.</p>
          </div>
          <div className="feature">
            <h3>Listo para probar</h3>
            <p>Arranca en segundos y personalízala a tu gusto.</p>
          </div>
        </section>

        <section className="cta">
          <h2>¿Listo para empezar?</h2>
          <a className="btn primary" href="#">Empieza ahora</a>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Demo Landing — Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
