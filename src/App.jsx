import React from 'react';

const pizzas = [
  {
    name: 'Margherita',
    price: 299,
    ingredients: 'Tomato sauce, Mozzarella, Fresh basil, Olive oil',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
  {
    name: 'Pepperoni Feast',
    price: 699,
    ingredients: 'Tomato sauce, Mozzarella, Pepperoni slices, Oregano',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
  {
    name: 'Veggie Delight',
    price: 429,
    ingredients: 'Tomato sauce, Mozzarella, Bell peppers, Olives, Onions, Mushrooms',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
  {
    name: 'BBQ Chicken',
    price: 549,
    ingredients: 'BBQ sauce, Mozzarella, Grilled chicken, Red onions, Cilantro',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
  {
    name: 'Four Cheese',
    price: 599,
    ingredients: 'Mozzarella, Parmesan, Gorgonzola, Ricotta Cheese',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
  {
    name: 'Hawaiian',
    price: 399,
    ingredients: 'Tomato sauce, Mozzarella, Ham, Pineapple',
    image: 'https://images.unsplash.com/photo-1601002022020-1c1c1c1c1c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDF8fHBpenphfGVufDB8fHx8MTYxNjY5MjY0Nw&ixlib=rb-1.2.1&q=80&w=400',
  },
];

const styles = {
  root: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#fff3e0',
    color: '#3e2723',
    minHeight: '100vh',
    padding: '2rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    fontWeight: 900,
    fontSize: '3rem',
    marginBottom: '0.25rem',
    letterSpacing: '0.06em',
    color: '#d84315',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadow: '1px 1px 2px #ff7043',
  },
  subtitle: {
    fontSize: '1.2rem',
    marginBottom: '2rem',
    color: '#ff7043',
    fontWeight: 600,
  },
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
    width: '100%',
    maxWidth: 960,
  },
  card: {
    backgroundColor: '#fbe9e7',
    borderRadius: 16,
    boxShadow: '0 4px 16px rgba(216, 67, 21, 0.2)',
    padding: '1.5rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'default',
  },
  cardHover: {
    transform: 'translateY(-8px)',
    boxShadow: '0 8px 24px rgba(216, 67, 21, 0.2)',
  },
  name: {
    fontSize: '1.6rem',
    fontWeight: 900,
    color: '#d84315',
    marginBottom: '0.5rem',
  },
  price: {
    fontWeight: 700,
    color: '#ff7043',
    fontSize: '1.2rem',
    marginBottom: '1rem',
  },
  ingredients: {
    fontSize: '1rem',
    lineHeight: 1.4,
    color: '#5d4037',
    flexGrow: 1,
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
};

function PizzaCard({ pizza }) {
  const [hover, setHover] = React.useState(false);

  return (
    <div
      style={hover ? { ...styles.card, ...styles.cardHover } : styles.card}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={pizza.image} alt={pizza.name} style={styles.image} />
      <div style={styles.name}>{pizza.name}</div>
      <div style={styles.price}>{pizza.price.toFixed(2)}</div>
      <div style={styles.ingredients}>{pizza.ingredients}</div>
    </div>
  );
}

export default function PizzaMenu() {
  return (
    <div style={styles.root}>
      <h1 style={styles.title}>Pizza Menu</h1>
      <p style={styles.subtitle}>Delicious Pizzas with Fresh Ingredients</p>
      <div style={styles.container}>
        {pizzas.map((pizza, index) => (
          <PizzaCard key={index} pizza={pizza} />
        ))}
      </div>
    </div>
  );
}
