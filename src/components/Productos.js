import { Component } from 'react';
import Producto from './Producto';

const styles = {
  productos: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',             
    gap: '15px',                  
    padding: '20px',
  }
}

class Productos extends Component {
  render() {
    const { productos, agregarAlCarro } = this.props;

    return (
      <div style={styles.productos}>
       {productos.map(producto => 
         <Producto
          agregarAlCarro={this.props.agregarAlCarro} // ¡No olvides pasarla aquí!
           key={producto.name}
            producto={producto}
            />
           )}
      </div>
    )
  }
}

export default Productos;