import { Component } from 'react';

const styles = {
    title: {
        marginBottom: '30px',
        color: '#0A283E',
        fontSize: '2rem',
        textAlign: 'center'
    }
}

class Title extends Component {
    render() {
        return (
            <h1 style={styles.title}>Tienda de Gatitos</h1>
        )
    }
}

export default Title;