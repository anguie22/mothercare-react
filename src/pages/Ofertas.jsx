import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Ofertas.css";


const Ofertas = () => {
    return (

        <main className="main">
            <section className="hero-offers">
                <div className="container">
                    <h2 className="hero-title"> ¡Ofertas Increíbles!</h2>
                    <p className="hero-subtitle">
                        Aprovecha nuestros descuentos especiales por tiempo limitado
                    </p>
                    <div className="countdown-timer">
                        <div className="timer-item">
                            <span className="timer-number">2</span>
                            <span className="timer-label">Días</span>
                        </div>
                        <div className="timer-item">
                            <span className="timer-number">14</span>
                            <span className="timer-label">Horas</span>
                        </div>
                        <div className="timer-item">
                            <span className="timer-number">35</span>
                            <span className="timer-label">Min</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-offers">
                <div className="container">
                    <div className="mega-offer">
                        <div className="offer-badge">¡MEGA OFERTA!</div>
                        <div className="offer-content">
                            <h3> Pack Completo Bebé</h3>
                            <p>Todo lo que necesitas para tu bebé en un solo pack</p>
                            <div className="price-comparison">
                                <span className="old-price">$89.99</span>
                                <span className="new-price">$59.99</span>
                                <span className="discount">-33%</span>
                            </div>
                            <button className="btn-offer">¡Comprar Ahora!</button>
                        </div>
                        <img
                            src="/multimedia/pack_bebe.jpg"
                            alt="Pack bebé"
                            className="offer-image"
                        />
                    </div>
                </div>
            </section>

            <section className="flash-deals">
                <div className="container">
                    <h2 className="section-title"> Ofertas Flash</h2>
                    <div className="deals-grid">
                        <div className="deal-card flash-sale">
                            <div className="deal-badge">-50%</div>
                            <img
                                src="/multimedia/Zapatos_primeros_pasos.jpg"
                                alt="Zapatos oferta"
                                className="deal-image"
                            />
                            <div className="deal-info">
                                <h4>Zapatos Primeros Pasos</h4>
                                <div className="deal-prices">
                                    <span className="old-price">$24.99</span>
                                    <span className="new-price">$12.99</span>
                                </div>
                                <button className="btn-deal">¡Lo Quiero!</button>
                            </div>
                        </div>

                        <div className="deal-card hot-deal">
                            <div className="deal-badge hot">HOT</div>
                            <img
                                src="/multimedia/vestido_blaco_niña.png"
                                alt="Vestido oferta"
                                className="deal-image"
                            />
                            <div className="deal-info">
                                <h4>Vestido Princesa</h4>
                                <div className="deal-prices">
                                    <span className="old-price">$34.99</span>
                                    <span className="new-price">$24.99</span>
                                </div>
                                <button className="btn-deal">¡Aprovecha!</button>
                            </div>
                        </div>

                        <div className="deal-card limited-time">
                            <div className="deal-badge">-40%</div>
                            <img
                                src="/multimedia/camiseta_amarilla_niño.jpg"
                                alt="Camiseta oferta"
                                className="deal-image"
                            />
                            <div className="deal-info">
                                <h4>Camiseta Tipo Polo</h4>
                                <div className="deal-prices">
                                    <span className="old-price">$18.99</span>
                                    <span className="new-price">$11.99</span>
                                </div>
                                <button className="btn-deal">¡Comprar!</button>
                            </div>
                        </div>

                        <div className="deal-card exclusive">
                            <div className="deal-badge exclusive-badge">EXCLUSIVO</div>
                            <img
                                src="/multimedia/gorra_negra_niño.png"
                                alt="Gorras oferta"
                                className="deal-image"
                            />
                            <div className="deal-info">
                                <h4>Gorras</h4>
                                <div className="deal-prices">
                                    <span className="old-price">$39.99</span>
                                    <span className="new-price">$29.99</span>
                                </div>
                                <button className="btn-deal">¡Último Stock!</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bundle-offers">
                <div className="container">
                    <h2 className="section-title">  Packs Especiales</h2>
                    <div className="bundles-grid">

                        <div className="bundle-card popular">
                            <div className="popular-badge">LO MAS TOP</div>
                            <div className="bundle-header">
                                <h3>Promo Niña Completo</h3>
                                <div className="savings">Ahorra $15</div>
                            </div>
                            <div className="bundle-items">
                                <div className="bundle-item">• Vestido floral</div>
                                <div className="bundle-item">• Bailarinas rosa</div>
                                <div className="bundle-item">• Set diademas</div>
                            </div>
                            <div className="bundle-price">
                                <span className="old-price">$81.97</span>
                                <span className="new-price">$66.97</span>
                            </div>
                            <button className="btn-bundle">Comprar Pack</button>
                        </div>

                        <div className="bundle-card popular">
                            <div className="popular-badge">MÁS POPULAR</div>
                            <div className="bundle-header">
                                <h3>Promo Niño Aventurero</h3>
                                <div className="savings">Ahorra $20</div>
                            </div>
                            <div className="bundle-items">
                                <div className="bundle-item">• Camiseta superhéroe</div>
                                <div className="bundle-item">• Jeans cómodos</div>
                                <div className="bundle-item">• Zapatillas LED</div>
                            </div>
                            <div className="bundle-price">
                                <span className="old-price">$91.97</span>
                                <span className="new-price">$71.97</span>
                            </div>
                            <button className="btn-bundle">¡Mejor Oferta!</button>
                        </div>


                        <div className="bundle-card popular">
                            <div className="popular-badge">LO MAS COMPRADO</div>
                            <div className="bundle-header">
                                <h3>SUPER PACK BEBES</h3>
                                <div className="savings">Ahorra $20</div>
                            </div>
                            <div className="bundle-items">
                                <div className="bundle-item">• Mameluco</div>
                                <div className="bundle-item">• Jogger</div>
                                <div className="bundle-item">•Camisa en mezclilla</div>
                            </div>
                            <div className="bundle-price">
                                <span className="old-price">$91.97</span>
                                <span className="new-price">$71.97</span>
                            </div>
                            <button className="btn-bundle">¡Mejor Oferta!</button>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );


};

export default Ofertas;