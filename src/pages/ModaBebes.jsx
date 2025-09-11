import "./ModaBebes.css";

const ProductCard = ({ img, name, description, color, size, price, category, age }) => {
    return (
        <div
            className="product-card"
            data-category={category}
            data-color={(color || "").toLowerCase()}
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
                    <span><i className="fa-solid fa-palette"></i> {color}</span>
                    <span><i className="fa-solid fa-ruler"></i> {size}</span>
                </div>
                <div className="product-price">{price}</div>
                <button className="add-to-cart">
                    <i className="fa-solid fa-bag-shopping"></i> Añadir al Carrito
                </button>
            </div>
        </div>
    );
};

const ModaBebes = () => {
    return (
        <main className="main-content">
            <div className="container">

                {/* Sidebar de filtros */}
                <aside className="filters-sidebar">
                    <h3><i className="fa-solid fa-filter"></i> Filtros</h3>

                    {/* Categoría */}
                    <div className="filter-group">
                        <h4>Categoría</h4>
                        <div className="filter-options">
                            <label><input type="radio" name="category" value="all" defaultChecked /> Todas</label>
                            <label><input type="radio" name="category" value="bodysuits" /> Bodysuits</label>
                            <label><input type="radio" name="category" value="mamelucos" /> Mamelucos</label>
                            <label><input type="radio" name="category" value="pijamas" /> Pijamas</label>
                            <label><input type="radio" name="category" value="conjuntos" /> Conjuntos</label>
                            <label><input type="radio" name="category" value="accesorios" /> Accesorios</label>
                        </div>
                    </div>

                    {/* Color */}
                    <div className="filter-group">
                        <h4>Color</h4>
                        <div className="filter-options">
                            <label><input type="radio" name="color" value="all" defaultChecked /> Todos</label>
                            <label><input type="radio" name="color" value="blanco" /> Blanco</label>
                            <label><input type="radio" name="color" value="crema" /> Crema</label>
                            <label><input type="radio" name="color" value="beige" /> Beige</label>
                            <label><input type="radio" name="color" value="azul" /> Azul</label>
                            <label><input type="radio" name="color" value="rosa" /> Rosa</label>
                            <label><input type="radio" name="color" value="menta" /> Menta</label>
                            <label><input type="radio" name="color" value="gris" /> Gris</label>
                        </div>
                    </div>

                    {/* Talla */}
                    <div className="filter-group">
                        <h4>Talla</h4>
                        <div className="filter-options">
                            <label><input type="radio" name="size" value="all" defaultChecked /> Todas</label>
                            <label><input type="radio" name="size" value="NB" /> NB</label>
                            <label><input type="radio" name="size" value="0-3m" /> 0-3m</label>
                            <label><input type="radio" name="size" value="3-6m" /> 3-6m</label>
                            <label><input type="radio" name="size" value="6-9m" /> 6-9m</label>
                            <label><input type="radio" name="size" value="9-12m" /> 9-12m</label>
                            <label><input type="radio" name="size" value="12-18m" /> 12-18m</label>
                            <label><input type="radio" name="size" value="18-24m" /> 18-24m</label>
                        </div>
                    </div>

                    {/* Edad */}
                    <div className="filter-group">
                        <h4>Edad</h4>
                        <div className="filter-options">
                            <label><input type="radio" name="age" value="all" defaultChecked /> Todas</label>
                            <label><input type="radio" name="age" value="0-3" /> 0-3m</label>
                            <label><input type="radio" name="age" value="3-6" /> 3-6m</label>
                            <label><input type="radio" name="age" value="6-9" /> 6-9m</label>
                            <label><input type="radio" name="age" value="9-12" /> 9-12m</label>
                            <label><input type="radio" name="age" value="12-18" /> 12-18m</label>
                            <label><input type="radio" name="age" value="18-24" /> 18-24m</label>
                        </div>
                    </div>
                </aside>

                {/* Productos */}
                <section className="products-section">
                    <div className="products-header">
                        <h2>Moda para Bebés</h2>
                    </div>

                    <div className="products-grid">
                        {/* Bodysuits */}
                        <ProductCard
                            img="/multimedia/medias"
                            name="Bodysuit Ositos Blanco"
                            description="Algodón suave con broches inferiores para cambios rápidos."
                            color="Blanco"
                            size="NB"
                            price="$39.900"
                            category="bodysuits"
                            age="0-3"
                        />
                        <ProductCard
                            img="/multimedia/bodysuit-menta-estrellas.jpg"
                            name="Bodysuit Menta Estrellas"
                            description="Tela respirable y estirable para máximo confort."
                            color="Menta"
                            size="0-3m"
                            price="$41.900"
                            category="bodysuits"
                            age="0-3"
                        />

                        {/* Mamelucos */}
                        <ProductCard
                            img="/multimedia/mameluco-rosa-orejitas.jpg"
                            name="Mameluco Rosa con Orejitas"
                            description="Cierre frontal y capucha con orejitas. ¡Ternura nivel experto!"
                            color="Rosa"
                            size="3-6m"
                            price="$59.900"
                            category="mamelucos"
                            age="3-6"
                        />
                        <ProductCard
                            img="/multimedia/mameluco-azul-rayas.jpg"
                            name="Mameluco Azul a Rayas"
                            description="Interior afelpado suave para noches frescas."
                            color="Azul"
                            size="6-9m"
                            price="$62.900"
                            category="mamelucos"
                            age="6-9"
                        />

                        {/* Pijamas */}
                        <ProductCard
                            img="/multimedia/pijama-crema-nubes.jpg"
                            name="Pijama Crema Nubes"
                            description="Con patica integrada y cierre bidireccional."
                            color="Crema"
                            size="9-12m"
                            price="$54.900"
                            category="pijamas"
                            age="9-12"
                        />
                        <ProductCard
                            img="/multimedia/pijama-gris-luna.jpg"
                            name="Pijama Gris Luna"
                            description="Tejido hipoalergénico con estampado lunar."
                            color="Gris"
                            size="12-18m"
                            price="$56.900"
                            category="pijamas"
                            age="12-18"
                        />

                        {/* Conjuntos */}
                        <ProductCard
                            img="/multimedia/conjunto-beige-osito.jpg"
                            name="Conjunto Beige Osito"
                            description="Dos piezas: suéter ligero y pantaloncito."
                            color="Beige"
                            size="6-9m"
                            price="$69.900"
                            category="conjuntos"
                            age="6-9"
                        />
                        <ProductCard
                            img="/multimedia/conjunto-rosa-floral.jpg"
                            name="Conjunto Rosa Floral"
                            description="Blusita estampada + polainas elásticas."
                            color="Rosa"
                            size="9-12m"
                            price="$72.900"
                            category="conjuntos"
                            age="9-12"
                        />

                        {/* Accesorios */}
                        <ProductCard
                            img="/multimedia/gorro-blanco-algodon.jpg"
                            name="Gorrito Blanco Algodón"
                            description="Ligero y suave; ideal para recién nacido."
                            color="Blanco"
                            size="NB"
                            price="$19.900"
                            category="accesorios"
                            age="0-3"
                        />
                        <ProductCard
                            img="/multimedia/medias-menta-pack.jpg"
                            name="Pack de Medias Menta (3)"
                            description="Puño suave anti-marcas. Perfectas para diario."
                            color="Menta"
                            size="0-3m"
                            price="$24.900"
                            category="accesorios"
                            age="0-3"
                        />
                    </div>
                </section>
            </div>
        </main>
    );
};

export default ModaBebes;