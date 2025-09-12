import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Devoluciones.css";

function Devoluciones() {
  return (
    <div className="app-container">
    

      <main className="main-content">
        <section className="seccion-politica">
          <div className="contenedor-politica">
            <h2>Política de Cambios y Devoluciones</h2>
            <p>
              En MOTHERCARE, queremos que estés 100% satisfecha con tu compra. Si necesitas realizar un cambio o una
              devolución, aquí te explicamos nuestra política y cómo hacerlo de forma sencilla.
            </p>

            {/* Cambio */}
            <div className="bloque-politica" id="politica-cambios">
              <h3>1. ¿Cómo realizar un cambio?</h3>
              <p>
                Si el producto que recibiste no es de tu talla, color o simplemente no era lo que esperabas, puedes
                solicitar un cambio.
              </p>
              <h4>Condiciones para cambios:</h4>
              <ul>
                <li>Producto sin usar y con etiquetas originales.</li>
                <li>Solicitarlo dentro de <strong>30 días</strong>.</li>
                <li>El cliente asume el costo de envío.</li>
              </ul>
            </div>

            {/* Devolución */}
            <div className="bloque-politica" id="politica-devoluciones">
              <h3>2. ¿Cómo solicitar una devolución?</h3>
              <p>
                Si no estás satisfecha con tu compra, puedes solicitar una devolución y el reembolso de tu dinero.
              </p>
              <h4>Condiciones para devoluciones:</h4>
              <ul>
                <li>Producto sin usar y con empaques originales.</li>
                <li>Solicitarlo dentro de <strong>15 días</strong>.</li>
                <li>No aplica para productos en oferta, solo cambio.</li>
              </ul>
            </div>

            {/* Proceso */}
            <div className="seccion-proceso-devoluciones">
              <h2>Proceso para Realizar un Cambio o Devolución</h2>

              <div className="paso">
                <h3>Paso 1: Revisa nuestra Política</h3>
                <p>
                  Lee las <a href="#politica-cambios">condiciones de cambios</a> o{" "}
                  <a href="#politica-devoluciones">devoluciones</a>.
                </p>
              </div>

              <div className="paso">
                <h3>Paso 2: Envía tu Solicitud por Correo</h3>
                <p>Envía un correo según el caso:</p>
                <ul>
                  <li>
                    <strong>Cambios:</strong>{" "}
                    <a href="mailto:cambios@mothercare.com">cambios@mothercare.com</a>
                  </li>
                  <li>
                    <strong>Devoluciones:</strong>{" "}
                    <a href="mailto:devoluciones@mothercare.com">devoluciones@mothercare.com</a>
                  </li>
                </ul>
                <p>
                  Incluye: nombre completo, cédula, número de pedido, descripción del producto, motivo, y en caso de
                  cambio, el nuevo producto deseado.
                </p>
              </div>

              <div className="paso">
                <h3>Paso 3: Espera nuestra Confirmación</h3>
                <p>
                  Te responderemos en <strong>2 días hábiles</strong> con las instrucciones y en caso de devolución, te
                  solicitaremos tus datos bancarios.
                </p>
              </div>

              <div className="paso">
                <h3>Paso 4: Envía el Producto</h3>
                <p>
                  Empácalo bien y usa un servicio con número de rastreo.{" "}
                  <strong>El envío corre por cuenta del cliente.</strong>
                </p>
              </div>

              <div className="paso">
                <h3>Paso 5: Recibe tu Nuevo Producto o Reembolso</h3>
                <ul>
                  <li>
                    <strong>Cambios:</strong> Recibirás el nuevo producto en 3 a 5 días hábiles.
                  </li>
                  <li>
                    <strong>Devoluciones:</strong> El reembolso se procesará en máximo 7 días hábiles.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bloque-politica">
              <h3>¿Tienes más dudas?</h3>
              <p>
                Escríbenos a <a href="mailto:contacto@mothercare.com">contacto@mothercare.com</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

    
    </div>
  );
}

export default Devoluciones;