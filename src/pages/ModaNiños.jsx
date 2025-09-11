import "./ModaNiños.css"

const ProductCard = ({ img, name, description, color, size, price, category, age }) => {
  return (
    <div 
      className="product-card" 
      data-category={category} 
      data-color={color.toLowerCase()} 
      data-size={size} 
      data-age={age}
    >
      <div className="product-image">
        <img src={img} alt={name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>
        <div className="product-details">
          <span><i className="fas fa-palette"></i> {color}</span>
          <span><i className="fas fa-ruler"></i> {size}</span>
        </div>
        <div className="product-price">{price}</div>
        <button className="add-to-cart">
          <i className="fas fa-shopping-bag"></i> Añadir al Carrito
        </button>
      </div>
    </div>
  )
}

const ModaNiños = () => {
  return (
    <main className="main-content">
      <div className="container">

        {/* Sidebar de filtros */}
        <aside className="filters-sidebar">
          <h3><i className="fas fa-filter"></i> Filtros</h3>

          {/* Filtro Categoría */}
          <div className="filter-group">
            <h4>Categoría</h4>
            <div className="filter-options">
              <label><input type="radio" name="category" value="all" defaultChecked /> Todas</label>
              <label><input type="radio" name="category" value="camisas" /> Camisas</label>
              <label><input type="radio" name="category" value="chaquetas" /> Chaquetas</label>
              <label><input type="radio" name="category" value="pantalones" /> Pantalones</label>
              <label><input type="radio" name="category" value="zapatos" /> Zapatos</label>
              <label><input type="radio" name="category" value="gorras" /> Gorras</label>
            </div>
          </div>

          {/* Filtro Color */}
          <div className="filter-group">
            <h4>Color</h4>
            <div className="filter-options">
              <label><input type="radio" name="color" value="all" defaultChecked /> Todos</label>
              <label><input type="radio" name="color" value="azul" /> Azul</label>
              <label><input type="radio" name="color" value="verde" /> Verde</label>
              <label><input type="radio" name="color" value="gris" /> Gris</label>
              <label><input type="radio" name="color" value="negro" /> Negro</label>
              <label><input type="radio" name="color" value="rojo" /> Rojo</label>
              <label><input type="radio" name="color" value="amarillo" /> Amarillo</label>
            </div>
          </div>

          {/* Filtro Talla */}
          <div className="filter-group">
            <h4>Talla</h4>
            <div className="filter-options">
              <label><input type="radio" name="size" value="all" defaultChecked /> Todas</label>
              <label><input type="radio" name="size" value="XS" /> XS (1-2 años)</label>
              <label><input type="radio" name="size" value="S" /> S (3-4 años)</label>
              <label><input type="radio" name="size" value="M" /> M (5-6 años)</label>
              <label><input type="radio" name="size" value="L" /> L (7-8 años)</label>
              <label><input type="radio" name="size" value="XL" /> XL (9-10 años)</label>
              <label><input type="radio" name="size" value="XXL" /> XXL (11-12 años)</label>
            </div>
          </div>

          {/* Filtro Edad */}
          <div className="filter-group">
            <h4>Edad</h4>
            <div className="filter-options">
              <label><input type="radio" name="age" value="all" defaultChecked /> Todas</label>
              <label><input type="radio" name="age" value="1-3" /> 1-3 años</label>
              <label><input type="radio" name="age" value="4-6" /> 4-6 años</label>
              <label><input type="radio" name="age" value="7-9" /> 7-9 años</label>
              <label><input type="radio" name="age" value="10-12" /> 10-12 años</label>
            </div>
          </div>
        </aside>

        {/* Sección productos */}
        <section className="products-section">
          <div className="products-header">
            <h2>Nuestra Colección - Niños</h2>
          </div>

          <div className="products-grid">

            {/* Camisas */}
            <ProductCard 
              img="/multimedia/camiseta_verde_niño.png"
              name="Camiseta Aventuras Verde"
              description="Camiseta temática de aventuras y coches, cómoda y fresca."
              color="Verde"
              size="L (7-8 años)"
              price="$30.000"
              category="camisas"
              age="7-9"
            />
            <ProductCard 
              img="/multimedia/camiseta_niño.png"
              name="Camiseta Estrella Roja"
              description="Camiseta pequeña con estampado de estrellas — ideal para bebés activos."
              color="Rojo"
              size="XS (1-2 años)"
              price="$22.000"
              category="camisas"
              age="1-3"
            />
            <ProductCard 
              img="/multimedia/camiseta_amarilla_niño.jpg"
              name="Camiseta Sol Amarilla"
              description="Camiseta juvenil con dibujo de sol — perfecta para días soleados."
              color="Amarillo"
              size="XL (9-10 años)"
              price="$31.000"
              category="camisas"
              age="10-12"
            />

            {/* Chaquetas */}
            <ProductCard 
              img="/multimedia/chaqueta_azul_niño.jpg"
              name="Chaqueta Rompeviento Azul"
              description="Chaqueta ligera impermeable para aventuras al aire libre."
              color="Azul"
              size="M (5-6 años)"
              price="$55.000"
              category="chaquetas"
              age="4-6"
            />
            <ProductCard 
              img="/multimedia/chaqueta_negra_niño.jpg"
              name="Chaqueta Forro Negro"
              description="Chaqueta con forro suave para mantener calentitos a los más grandes."
              color="Negro"
              size="L (7-8 años)"
              price="$65.000"
              category="chaquetas"
              age="7-9"
            />

            {/* Pantalones */}
            <ProductCard 
              img="/multimedia/jean_casual_azul_para_niños.jpg"
              name="Jean Casual Azul"
              description="Pantalón mezclilla flexible, perfecto para jugar y correr."
              color="Azul"
              size="S (3-4 años)"
              price="$35.000"
              category="pantalones"
              age="4-6"
            />
            <ProductCard 
              img="/multimedia/joger_deportivo_verde.jpg"
              name="Jogger Deportivo Verde"
              description="Jogger suave con cordón, ideal para deportes y actividades."
              color="Verde"
              size="M (5-6 años)"
              price="$33.000"
              category="pantalones"
              age="4-6"
            />
            <ProductCard 
              img="/multimedia/pantalon_gris_niño.png"
              name="Pantalón Formal Gris"
              description="Pantalón elegante para eventos y celebraciones familiares."
              color="Gris"
              size="L (7-8 años)"
              price="$40.000"
              category="pantalones"
              age="7-9"
            />

            {/* Zapatos */}
            <ProductCard 
              img="/multimedia/zapatilas_negras_niños.jpg"
              name="Zapatillas Deportivas Negras"
              description="Zapatillas con suela antideslizante y cierre fácil — para jugar sin preocupaciones."
              color="Negro"
              size="M (5-6 años)"
              price="$60.000"
              category="zapatos"
              age="4-6"
            />
            <ProductCard 
              img="/multimedia/tenis_azul.jpg"
              name="Tenis Azul Marino"
              description="Calzado cómodo y resistente, con cierre de velcro para autonomía."
              color="Azul"
              size="L (7-8 años)"
              price="$62.000"
              category="zapatos"
              age="7-9"
            />

            {/* Gorras */}
            <ProductCard 
              img="/multimedia/gorra_roja_niño.jpg"
              name="Gorra Roja Aventurero"
              description="Gorra ajustable con visera para proteger del sol en salidas y parque."
              color="Rojo"
              size="S (3-4 años)"
              price="$15.000"
              category="gorras"
              age="4-6"
            />
            <ProductCard 
              img="/public/multimedia/gorra_negra_niño.png"
              name="Gorra Sol Amarilla"
              description="Pequeña gorra con diseño divertido, perfecta para bebés en la playa."
              color="Amarillo"
              size="XS (1-2 años)"
              price="$12.000"
              category="gorras"
              age="1-3"
            />

          </div>
        </section>
      </div>
    </main>
  )
}

export default ModaNiños