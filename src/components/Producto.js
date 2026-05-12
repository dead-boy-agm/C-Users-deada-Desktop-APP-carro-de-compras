import { Component } from "react";
import Button from './Button'
const styles = {
}

class Producto extends Component {
    render() {
  const { producto, agregarAlCarro } = this.props;

  return (
    <div style={{ border: '1px solid #eee', padding: '10px', borderRadius: '5px', width: '200px' }}>
      <img alt={producto.name} src={producto.img} 
        style={{ width: '100%', height: '150px', objectFit: 'cover' }} 
      />
      <h3>{producto.name}</h3>
      <p>${producto.price}</p>
      <Button onClick={() => agregarAlCarro(producto)}>
        Agregar al carro
      </Button>
    </div>

        )
    }
}

export default Producto