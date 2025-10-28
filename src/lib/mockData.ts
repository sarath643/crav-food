export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Pizza' | 'Burger' | 'Sushi' | 'Dessert' | 'Drinks' | 'Salad';
  rating: number;
  restaurant: string;
  featured?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

export const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
    price: 300,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&h=400&fit=crop',
    category: 'Pizza',
    rating: 4.8,
    restaurant: 'Bella Italia',
    featured: true,
  },
  {
    id: '2',
    name: 'Spicy Chicken Burger',
    description: 'Crispy chicken with jalapeños, lettuce, and special sauce',
    price: 250,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop',
    category: 'Burger',
    rating: 4.6,
    restaurant: 'Burger Joint',
    featured: true,
  },
  {
    id: '3',
    name: 'California Roll',
    description: 'Fresh sushi roll with crab, avocado, and cucumber',
    price: 150,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&h=400&fit=crop',
    category: 'Sushi',
    rating: 4.9,
    restaurant: 'Sushi Master',
    featured: true,
  },
  {
    id: '4',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream',
    price: 400,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=400&fit=crop',
    category: 'Dessert',
    rating: 4.7,
    restaurant: 'Sweet Treats',
    featured: true,
  },
  {
    id: '5',
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and extra cheese',
    price: 350,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop',
    category: 'Pizza',
    rating: 4.7,
    restaurant: 'Bella Italia',
  },
  {
    id: '6',
    name: 'Vegan Buddha Bowl',
    description: 'Quinoa, roasted vegetables, chickpeas, and tahini dressing',
    price: 300,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop',
    category: 'Salad',
    rating: 4.5,
    restaurant: 'Green Garden',
  },
  {
    id: '7',
    name: 'Mango Smoothie',
    description: 'Fresh mango blended with yogurt and honey',
    price: 120,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&h=400&fit=crop',
    category: 'Drinks',
    rating: 4.8,
    restaurant: 'Juice Bar',
  },
  {
    id: '8',
    name: 'Salmon Nigiri Set',
    description: '8 pieces of premium salmon nigiri with wasabi and soy sauce',
    price: 450,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&h=400&fit=crop',
    category: 'Sushi',
    rating: 4.9,
    restaurant: 'Sushi Master',
  },
  {
    id: '9',
    name: 'BBQ Bacon Burger',
    description: 'Beef patty with BBQ sauce, bacon, cheddar, and onion rings',
    price: 280,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&h=400&fit=crop',
    category: 'Burger',
    rating: 4.8,
    restaurant: 'Burger Joint',
  },
  {
    id: '10',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers',
    price: 350,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop',
    category: 'Dessert',
    rating: 4.6,
    restaurant: 'Sweet Treats',
  },
  {
    id: '11',
    name: 'Greek Salad',
    description: 'Fresh tomatoes, cucumber, olives, and feta cheese',
    price: 220,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=400&fit=crop',
    category: 'Salad',
    rating: 4.4,
    restaurant: 'Green Garden',
  },
  {
    id: '12',
    name: 'Iced Matcha Latte',
    description: 'Premium matcha with oat milk and ice cream foam topping ',
    price: 180,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&h=400&fit=crop',
    category: 'Drinks',
    rating: 4.7,
    restaurant: 'Juice Bar',
  },
];

export const mockRestaurants: Restaurant[] = [
  {
    id: 'r1',
    name: 'Bella Italia',
    cuisine: 'Italian',
    rating: 4.8,
    deliveryTime: '25-35 min',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&h=300&fit=crop',
  },
  {
    id: 'r2',
    name: 'Burger Joint',
    cuisine: 'American',
    rating: 4.6,
    deliveryTime: '20-30 min',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&h=300&fit=crop',
  },
  {
    id: 'r3',
    name: 'Sushi Master',
    cuisine: 'Japanese',
    rating: 4.9,
    deliveryTime: '30-40 min',
    image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=500&h=300&fit=crop',
  },
  {
    id: 'r4',
    name: 'Sweet Treats',
    cuisine: 'Desserts',
    rating: 4.7,
    deliveryTime: '15-25 min',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=300&fit=crop',
  },
];
