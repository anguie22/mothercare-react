import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css"; // aquí puedes poner estilos solo para Home si quieres

const Home = () => {
  return (
    <>
    
      <section className="carrusel">
        <div className="slider">
          <section className="video-section">
            <img
              src="/multimedia/gif-principal.gif"
              alt="Animación de ropa infantil"
              className="video-mini"
            />
          </section>
        </div>
      </section>

      
      <div className="card-container">
        <div className="card">
          <div className="card-inner">
            <div className="card-front">
              <img src="/multimedia/Czapatos.jpg" alt="Imagen 1" />
            </div>
            <div className="card-back">
              <h3>Promociones</h3>
              <p>No te pierdas nuestras promociones</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <div className="card-front">
              <img src="/multimedia/niña1.jpg" alt="Imagen 2" />
            </div>
            <div className="card-back">
              <h3>Moda Niñas</h3>
              <p>Viste a tu hija con elegancia y comodidad</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <div className="card-front">
              <img src="/multimedia/niño2.jpg" alt="Imagen 3" />
            </div>
            <div className="card-back">
              <h3>Moda Niños</h3>
              <p>Detalles que marcan la diferencia</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <div className="card-front">
              <img src="/multimedia/baby.jpg" alt="Imagen 4" />
            </div>
            <div className="card-back">
              <h3>Moda Baby</h3>
              <p>Todo para los pequeños de la casa</p>
            </div>
          </div>
        </div>
      </div>

      
      <section className="lista-opciones">
        <h2>Descubre nuestros productos:</h2>
        <h3>Elige una Categoría</h3>
      </section>

      <main>
        <section className="productos">
          <div className="categoria">
            <div className="producto">
              <img src="/multimedia/modabb.jpg" alt="Categoría bebes" />
            </div>
            <Link to="/bebes">
              <h3>Moda bebes</h3>
            </Link>
          </div>

          <div className="categoria">
            <div className="producto">
              <img src="/multimedia/modaNiña.jpg" alt="Moda Niña" />
            </div>
            <Link to="/modaNiña">
              <h3>Moda niñas</h3>
            </Link>
          </div>

          <div className="categoria">
            <div className="producto">
              <img src="/multimedia/modaNiños.jpg" alt="Moda Niños" />
            </div>
            <Link to="/modaNiños">
              <h3>Moda niños</h3>
            </Link>
          </div>
        </section>
      </main>

    
      <section className="reseñas-section">
        <div className="reseñas-header">
          <h2>Reseñas de Nuestros Clientes</h2>
          <p>Lo que las mamás dicen sobre nuestros productos.</p>
        </div>

        <div className="reseñas-container">
          <div className="reseña-card">
            <div className="reseña-content">
              <div className="reseña-meta">
                <p className="reseña-nombre">Ana G.</p>
                <div className="reseña-estrellas">
                  <span>⭐️⭐️⭐️⭐️⭐️</span>
                </div>
              </div>
              <p className="reseña-texto">
                "Me encanta la calidad de la ropa. ¡Mi bebé se ve hermoso y está
                muy cómodo! El envío fue rápido y el servicio al cliente
                excelente."
              </p>
            </div>
          </div>

          <div className="reseña-card">
            <div className="reseña-content">
              <div className="reseña-meta">
                <p className="reseña-nombre">Sofía M.</p>
                <div className="reseña-estrellas">
                  <span>⭐️⭐️⭐️⭐️</span>
                </div>
              </div>
              <p className="reseña-texto">
                "Los zapatos son muy suaves y perfectos para los primeros pasos
                de mi hija. Definitivamente volveré a comprar aquí."
              </p>
            </div>
          </div>

          <div className="reseña-card">
            <div className="reseña-content">
              <div className="reseña-meta">
                <p className="reseña-nombre">Laura P.</p>
                <div className="reseña-estrellas">
                  <span>⭐️⭐️⭐️⭐️⭐️</span>
                </div>
              </div>
              <p className="reseña-texto">
                "Los accesorios son únicos y de muy buena calidad. Llegaron en
                un empaque precioso. ¡Recomendado 100%!"
              </p>
            </div>
          </div>
        </div>
      </section>

     </>
  );
};

export default Home;