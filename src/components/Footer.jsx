import "./Footer.css";

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        
        <div className="footer-col">
          <h3>MOTHERCARE</h3>
          <div className="social-links">
            {/* WhatsApp */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
              <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0 -1h-1a.5.5 0 0 0 0 1" />
            </svg>

            {/* Facebook */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="w-6 h-6 text-blue-600 icon"
              viewBox="0 0 24 24"
            >
              <title>Facebook</title>
              <path d="M12 2C6.477 2 2 6.477 2 12c0 5.093 3.738 9.31 8.601 9.943v-7.008H7.075v-2.935h2.526V9.01c0-2.483 1.455-3.844 3.73-3.844 1.055 0 1.956.079 2.222.114v2.548h-1.503c-1.17 0-1.4.557-1.4 1.373v1.815h2.813l-.454 2.935h-2.359v7.008C18.262 21.31 22 17.093 22 12c0-5.523-4.477-10-10-10z" />
            </svg>

            {/* Instagram */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="w-6 h-6 text-pink-600 icon"
              viewBox="0 0 24 24"
            >
              <title>Instagram</title>
              <path d="M12 2c-2.716 0-5.432.062-8.148.185C2.115 2.296 2 2.392 2 4.19v15.62c0 1.802.115 1.895 1.852 2.005 2.716.123 5.432.185 8.148.185s5.432-.062 8.148-.185c1.737-.11 1.852-.203 1.852-2.005V4.19c0-1.802-.115-1.895-1.852-2.005C17.432 2.062 14.716 2 12 2zM12 4.28c2.616 0 5.232.046 7.848.158 1.13.064 1.25.12 1.25 1.488v14.152c0 1.369-.12 1.424-1.25 1.488-2.616.112-5.232.158-7.848.158s-5.232-.046-7.848-.158c-1.13-.064-1.25-.12-1.25-1.488V5.92c0-1.368.12-1.424 1.25-1.488C6.768 4.326 9.384 4.28 12 4.28zM12 7.2a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5z" />
            </svg>
          </div>
        </div>

        {/* Columna 2 - Información */}
        <div className="footer-col">
          <h3>Información</h3>
          <ul>
            <li>
              <a href="/devoluciones">Devoluciones</a>
            </li>
          </ul>
        </div>

        {/* Columna 3 - Atención al cliente */}
        <div className="footer-col">
          <h3>Atención al Cliente</h3>
          <p>
            <strong>Horario:</strong> Lunes a Viernes, 9am - 6pm
          </p>
          <p>
            <strong>NIT:</strong> 123456789-0
          </p>
          <p>
            <a href="mailto:contacto@mothercare.com">Escríbenos</a>
          </p>
        </div>
      </div>

      {/* Derechos reservados */}
      <div className="copyright">
        <p>&copy; 2025 MOTHERCARE - Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;