import ProductCard from '../ProductCard';

export default {
  title: 'Components/ProductCard',
  component: ProductCard,
};

const Template = (args) => <ProductCard {...args} />;

export const Default = Template.bind({});
Default.args = {
  product: {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects.',
    category: 'beauty',
    price: 9.99,
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
  },
};

export const WithLongTitle = Template.bind({});
WithLongTitle.args = {
  product: {
    id: 2,
    title: 'This is a very long product title that should be truncated by the component',
    description: 'This is a description for a product with a very long title.',
    category: 'electronics',
    price: 199.99,
    thumbnail: 'https://via.placeholder.com/150',
  },
};

export const WithLongDescription = Template.bind({});
WithLongDescription.args = {
  product: {
    id: 3,
    title: 'Long Description Product',
    description: 'This is a very long description for a product. It should be truncated after two lines according to the component styles. The truncation is handled by the -webkit-line-clamp property in the CSS.',
    category: 'home-decoration',
    price: 49.99,
    thumbnail: 'https://via.placeholder.com/150',
  },
};
