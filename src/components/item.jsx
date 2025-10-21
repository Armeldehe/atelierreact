import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import PropTypes from 'prop-types';

function Item(props) {
    const {image, name, prix,} = props.product
  return (
    <Card style={{ width: '16rem', margin: '5px', flexShrink: 0 }}>
      <Card.Img variant="top" src={image} style={{ height: '400px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title> nom: {name} </Card.Title>
        <Card.Text>
          prix: {prix} FCFA
        </Card.Text>
      </Card.Body>
      <Button variant="primary" onClick={() => props.myAlertfunc(name)} >Alert products</Button>
    </Card>
  );
}

Item.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    prix: PropTypes.number.isRequired,
  }).isRequired,
  myAlertfunc: PropTypes.func.isRequired,
}

export default Item;