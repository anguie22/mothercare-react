import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./QuienesSomos.css";


const QuienesSomos = () => {
    return (
        <main className="main">
            <section className="hero-about">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">Cuidando familias desde 1961</h1>
                        <p className="hero-subtitle">
                            En Mothercare, entendemos que ser madre es el trabajo más
                            importante del mundo. Por eso, hemos dedicado más de 60 años a
                            crear productos que apoyan cada momento especial de tu maternidad.
                        </p>
                    </div>
                    <div className="hero-image">
                        <img
                            src="/multimedia/mama_e_hijo_quienes_somos.jpeg"
                            alt="Madre con bebé"
                            className="about-hero-img"
                        />
                    </div>
                </div>
            </section>

            <section className="our-story right-text">
                <div className="container">
                    <div className="story-content">
                        <div className="story-text">
                            <h2 className="section-title">Nuestra Historia</h2>
                            <p className="story-paragraph">
                                Mothercare nació de una simple pero poderosa idea: que cada madre merece el mejor cuidado y apoyo durante su viaje maternal...
                            </p>
                            <p className="story-paragraph">
                                Desde nuestros humildes comienzos como una pequeña tienda familiar, hemos crecido hasta convertirnos en una marca de confianza...
                            </p>
                        </div>
                        <div className="story-image">
                            <img
                                src="/multimedia/bebe_quienes_somos.jpeg"
                                alt="Familia feliz"
                                className="story-img"
                            />
                        </div>
                    </div>
                </div>
            </section>


            <section className="our-mission">
                <div className="container">
                    <h2 className="section-title centered">Nuestra Misión</h2>
                    <div className="mission-grid">
                        <div className="mission-card">
                            <div className="mission-icon"></div>
                            <h3>Amor Incondicional</h3>
                            <p>
                                Cada producto está diseñado con el amor y cuidado que una madre
                                pondría en todo lo que hace para su familia.
                            </p>
                        </div>
                        <div className="mission-card">
                            <div className="mission-icon"></div>
                            <h3>Seguridad Primero</h3>
                            <p>
                                La seguridad de tu bebé es nuestra prioridad. Todos nuestros
                                productos cumplen con los más altos estándares de calidad y
                                seguridad.
                            </p>
                        </div>
                        <div className="mission-card">
                            <div className="mission-icon"></div>
                            <h3>Calidad Premium</h3>
                            <p>
                                Seleccionamos cuidadosamente cada material y diseño para
                                asegurar que nuestros productos duren y brinden comodidad
                                excepcional.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="our-values">
                <div className="container">
                    <div className="values-content">
                        <div className="values-image">
                            <img
                                src="/multimedia/bebe_2.jpg"                      alt="Productos para bebé"
                                className="values-img"
                            />
                        </div>
                        <div className="values-text">
                            <h2 className="section-title">Nuestros Valores</h2>
                            <div className="value-item">
                                <h4> Sostenibilidad</h4>
                                <p>
                                    Nos comprometemos con el futuro del planeta que heredarán
                                    nuestros hijos, utilizando materiales eco-friendly y procesos
                                    sostenibles.
                                </p>
                            </div>
                            <div className="value-item">
                                <h4> Innovación</h4>
                                <p>
                                    Constantemente investigamos y desarrollamos nuevos productos
                                    que se adapten a las necesidades cambiantes de las familias
                                    modernas.
                                </p>
                            </div>
                            <div className="value-item">
                                <h4> Empatía</h4>
                                <p>
                                    Entendemos los desafíos de la maternidad porque muchas de
                                    nosotras también somos madres. Tu experiencia es nuestra
                                    inspiración.
                                </p>
                            </div>
                            <div className="value-item">
                                <h4> Excelencia</h4>
                                <p>
                                    No nos conformamos con menos que la perfección cuando se
                                    trata del bienestar de tu familia.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="our-products">
                <div className="container">
                    <h2 className="section-title centered">Lo Que Ofrecemos</h2>
                    <div className="products-showcase">
                        <div className="product-category-card">
                            <img
                                src=""//aca va una imagen de bebes//
                                alt="Ropa para bebés"
                                className="category-image"
                            />
                            <div className="category-content">
                                <h3> Para Bebés</h3>
                                <p>
                                    Desde los primeros días de vida, ofrecemos todo lo esencial:
                                    ropa suave, zapatos para primeros pasos, juguetes seguros y
                                    accesorios de alimentación.
                                </p>
                                <ul className="category-list">
                                    <li>Bodies y pijamas de algodón orgánico</li>
                                    <li>Zapatos flexibles para primeros pasos</li>
                                    <li>Juguetes educativos y sonajeros</li>
                                    <li>Productos de higiene y cuidado</li>
                                </ul>
                            </div>
                        </div>

                        <div className="product-category-card reverse">
                            <div className="category-content">
                                <h3> Para Niñas</h3>
                                <p>
                                    Vestidos encantadores, zapatos cómodos y accesorios que hacen
                                    brillar la personalidad única de cada pequeña princesa.
                                </p>
                                <ul className="category-list">
                                    <li>Vestidos para ocasiones especiales</li>
                                    <li>Ropa casual cómoda y duradera</li>
                                    <li>Zapatos desde bailarinas hasta deportivas</li>
                                    <li>Accesorios y complementos</li>
                                </ul>
                            </div>
                            <img
                                src="" //aca va una imagen de niñas//
                                alt="Ropa para niñas"
                                className="category-image"
                            />
                        </div>

                        <div className="product-category-card">
                            <img
                                src=""  //aca va una imagen de niños//
                                alt="Ropa para niños"
                                className="category-image"
                            />
                            <div className="category-content">
                                <h3> Para Niños</h3>
                                <p>
                                    Ropa resistente para aventuras, zapatos deportivos y todo lo
                                    que necesita un pequeño explorador para conquistar el mundo.
                                </p>
                                <ul className="category-list" >
                                    <li>Camisetas y pantalones resistentes</li>
                                    <li>Ropa deportiva y casual</li>
                                    <li>Zapatillas con tecnología avanzada</li>
                                    <li>Accesorios para actividades</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="testimonials">
                <div className="container">
                    <h2 className="section-title centered">Lo Que Dicen Nuestras Madres</h2>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>
                                    "Mothercare ha sido mi compañero fiel desde que nació mi
                                    primera hija. La calidad de sus productos y la atención al
                                    detalle son incomparables. ¡Recomiendo totalmente!"
                                </p>
                            </div>
                            <div className="testimonial-author">
                                <img
                                    src="/multimedia/testimonio.jpeg"
                                    alt="María González"
                                    className="author-photo"
                                />
                                <div className="author-info">
                                    <h4>María González</h4>
                                    <span>Madre de 2 hijos</span>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>
                                    "Como madre primeriza, Mothercare me dio la confianza que
                                    necesitaba. Sus productos son seguros, hermosos y duraderos.
                                    Mi bebé está siempre cómodo y feliz."
                                </p>
                            </div>
                            <div className="testimonial-author">
                                <img
                                    src="/multimedia/testimonio2.jpeg"
                                    alt="Ana Martínez"
                                    className="author-photo"
                                />
                                <div className="author-info">
                                    <h4>Ana Martínez</h4>
                                    <span>Madre primeriza</span>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>
                                    "La variedad y calidad de Mothercare es excepcional. Desde
                                    ropa hasta juguetes, todo está pensado para el bienestar de
                                    nuestros pequeños. ¡Una marca en la que confío plenamente!"
                                </p>
                            </div>
                            <div className="testimonial-author">
                                <img
                                    src="/multimedia/testimonio3.jpeg"
                                    alt="Carmen López"
                                    className="author-photo"
                                />
                                <div className="author-info">
                                    <h4>Carmen López</h4>
                                    <span>Madre de 3 hijos</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Únete a la Familia Mothercare</h2>
                        <p>
                            Descubre por qué millones de madres en todo el mundo confían en
                            nosotros para cuidar a sus familias.
                        </p>
                        <div className="cta-buttons">
                            <a href="index.html" className="btn-cta primary">
                                Ver Productos
                            </a>
                            <a href="ofertas.html" className="btn-cta secondary">
                                Ver Ofertas
                            </a>
                        </div>
                    </div>
                </div>
            </section>


        </main>


    );
};

export default QuienesSomos;