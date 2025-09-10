import "./ModaNiñas.css"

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

const ModaNiñas = () => {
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
              <label><input type="radio" name="category" value="vestidos" /> Vestidos</label>
              <label><input type="radio" name="category" value="pantalones" /> Pantalones</label>
              <label><input type="radio" name="category" value="medias" /> Medias</label>
            </div>
          </div>

          {/* Filtro Color */}
          <div className="filter-group">
            <h4>Color</h4>
            <div className="filter-options">
              <label><input type="radio" name="color" value="all" defaultChecked /> Todos</label>
              <label><input type="radio" name="color" value="rosa" /> Rosa</label>
              <label><input type="radio" name="color" value="azul" /> Azul</label>
              <label><input type="radio" name="color" value="blanco" /> Blanco</label>
              <label><input type="radio" name="color" value="rojo" /> Rojo</label>
              <label><input type="radio" name="color" value="amarillo" /> Amarillo</label>
              <label><input type="radio" name="color" value="verde" /> Verde</label>
              <label><input type="radio" name="color" value="morado" /> Morado</label>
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
            <h2>Nuestra Colección</h2>
          </div>

          <div className="products-grid">
            <ProductCard 
              img="/public/multimedia/camiseta roja niña.jpg"
              name="Camisa Corazones Roja"
              description="Camiseta roja con corazones dorados, perfecta para las más pequeñas de la casa."
              color="Rojo"
              size="XS (1-2 años)"
              price="$22.000"
              category="camisas"
              age="1-3"
            />
            <ProductCard 
              img="/public/multimedia/camisa amarilla niña.png"
              name="Camisa Estrellitas Amarilla"
              description="Camisa amarilla brillante con estampado de estrellitas plateadas, muy alegre."
              color="Amarillo"
              size="XL (9-10 años)"
              price="$32.000"
              category="camisas"
              age="10-12"
            />

            <ProductCard 
            img="/public/multimedia/camisa niña verde.jpg"
            name="Camisa Gatitos Verde"
            description="Camisa verde menta, suave y cómoda para uso diario"
            color="Verde"
            size="XXL (11-12 años)"
            price="$35.000"
            category="camisas"
            age="10-12"
            />

            <ProductCard 
            img= "/public/multimedia/vestido rosa niña.png"
            name= "Vestido Princesa Rosa"
            description= "Vestido rosa con tul y detalles brillantes, perfecto para fiestas."
            color= "Rosa"
            size= "S (3-4 años)"
            price= "$55.000"
            category= "vestidos"
            age= "3-4"
            
            />

             <ProductCard 
            img= "/public/multimedia/vestido azul niña.png"
            name= "Vestido de Fiesta Azul"
            description= "Vestido azul con detalles en encaje, ideal para fiestas y celebraciones."
            color= "Azul"
            size= "M (5-6 años)"
            price= "$55.000"
            category= "vestidos"
            age= "5-6"
        
            />

            <ProductCard 
            img= "/public/multimedia/vestido blaco niña.png"
            name= "Vestido Casual Blanco"
            description= "Vestido blanco casual comodo para el dia a dia."
            color= "Blanco"
            size= "S (7-8 años)"
            price= "$55.000"
            category= "vestidos"
            age= "7-8"
            />


            <ProductCard 
            img= "/public/multimedia/pantalon verde niña.png"
            name= "Pantalón Cómodo Verde"
            description= "Pantalón verde suave perfecto para gran movimiento."
            color= "Verde"
            size= "XS (1-2 años)"
            price= "$28.000"
            category= "pantalones"
            age= "1-2"
            />

            <ProductCard 
            img= "/public/multimedia/jogger morado niña.png"
            name= "Pantalón Jogger Morado"
            description= "Jogger morado con cordón ajustable, cómodo y moderno."
            color= "Morado"
            size= "XL (9-10 años)"
            price= "$38.000"
            category= "pantalones"
            age= "9-10"
            />

            <ProductCard 
            img= "/public/multimedia/short rojo niña.png"
            name= "Short Rojo Niña"
            description= "Short rojo elegante,para eventos especiales."
            color= "Rojo"
            size= "XXL (11-12 años)"
            price= "$48.000"
            category= "pantalones"
            age= "11-12"
            />

            <ProductCard 
              img= "/public/multimedia/medias blancas para niñas.jpg"
              name= "Medias Blancas Clásicas"
              description= "Medias blancas para combinar con cualquier look."
              color= "Blanco"
              size= "M (5-6 años)"
              price= "$10.000"
              category= "medias"
              age= "5-6"
            />

             <ProductCard 
              img= "/public/multimedia/medias rosas niñas.jpg"
              name= "Medias Princesas Rosas"
              description= "Medias con lindo diseño, suaves y cómodas para todo el dia."
              color= "Rosa"
              size= "S (3-4 años)"
              price= "$10.000"
              category= "medias"
              age= "3-4"
            />

             <ProductCard 
              img= "/public/multimedia/media azules niña.jpg"
              name= "Medias Azules"
              description= "Medias azules con diseño colorido y llamativas."
              color= "Azul"
              size= "L (7-8 años)"
              price= "$15.000"
              category= "medias"
              age= "7-8"
            />

            
            
          </div>
        </section>
      </div>
    </main>
  )
}


export default ModaNiñas

