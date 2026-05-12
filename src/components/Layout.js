import { Component } from "react";

const styles = {
  container: {
    backgroundColor: '#fff',
    color: '#0A283E',
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
  }
}

class Layout extends Component {
  render() {
    return (
      <div style={styles.container}> {}
        <div style={{ width: '1200px' }}> {}
          {this.props.children}
        </div>
      </div>
    )
  }
}

export default Layout