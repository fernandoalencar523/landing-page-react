export default function Hero() {
    function scrollContato() {
      document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
    }
  
    return (
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Agência Digital</span>
          <h2>Sites modernos que geram resultados reais</h2>
          <p>Desenvolvemos páginas rápidas, responsivas e focadas em conversão.</p>
  
          <div className="hero-actions">
            <button onClick={scrollContato}>Solicitar orçamento</button>
            <a href="#servicos" className="btn-outline">Ver serviços</a>
          </div>
        </div>
      </section>
    )
  }
  