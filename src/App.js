import { Component } from 'react';
import Productos from './components/Productos'
import Layout from './components/Layout';
import Navbar from './components/Navbar'
import Title from './components/Title'

class App extends Component {
  state = {
    productos: [
      {name: 'gatito 1', price: 100, img: '/productos/gatito_1.jpg'},
      {name: 'gatito 2', price: 150, img: '/productos/gatito_2.jpg'},
      {name: 'gatito 3', price: 90, img: '/productos/gatito_3.jpg'},
      {name: 'gatito 4', price: 200, img: '/productos/gatito_4.jpg'},
    ],
    carro: [],
    esCarroVisible: false,
  }
  

 agregarAlCarro = (producto) => {
  const { carro } = this.state

  if (carro.find(x => x.name === producto.name)) {
    const newCarro = carro.map(x => x.name === producto.name
      ? ({ ...x, cantidad: x.cantidad + 1 })
      : x
    )
    return this.setState({ carro: newCarro })
  }

  return this.setState({
    carro: this.state.carro.concat({
      ...producto,
      cantidad: 1,
    })
  })
}


 mostrarCarro = () => {
  if (this.state.carro.length) {
  }
  this.setState({
    esCarroVisible: !this.state.esCarroVisible
  })
}
  render() {
    const { esCarroVisible } = this.state
   return (
    <div>
      <Navbar carro={this.state.carro} esCarroVisible={esCarroVisible} mostrarCarro={this.mostrarCarro} />
      <Layout>
        <Title />
        <Productos
        agregarAlCarro={this.agregarAlCarro}
        productos={this.state.productos}
      />   
      </Layout>
    </div>
   ) 
  }
}



export default App;
