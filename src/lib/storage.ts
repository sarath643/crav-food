export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

// Cart Storage
export const getCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const cart = localStorage.getItem('cravfood_cart');
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

export const saveCart = (cart: CartItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('cravfood_cart', JSON.stringify(cart));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
};

export const clearCart = (): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('cravfood_cart');
  } catch (error) {
    console.error('Failed to clear cart:', error);
  }
};

// Auth Storage
export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  try {
    const user = localStorage.getItem('cravfood_user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const saveUser = (user: User): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('cravfood_user', JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save user:', error);
  }
};

export const clearUser = (): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('cravfood_user');
  } catch (error) {
    console.error('Failed to clear user:', error);
  }
};
