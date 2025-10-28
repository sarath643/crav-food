# 🍔 Cravfood - Food Delivery Web Application

![Cravfood Banner](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=300&fit=crop)

A modern, responsive food delivery web application built with **Next.js 14+**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**. Features a beautiful UI, smooth animations, and complete shopping cart functionality - all frontend-only with mocked data.

---

## ✨ Features

### 🏠 **Home Page**

- Stunning hero section with gradient background
- Search functionality for food and restaurants
- Featured dishes showcase
- Feature highlights (Fast Delivery, Secure Payment, Quality Food)
- Responsive design for all devices

### 🍕 **Menu Page**

- Browse all available food items
- Real-time search functionality
- Filter by category (Pizza, Burger, Sushi, Dessert, Drinks, Salad)
- Sort options (Featured, Rating, Price)
- Smooth animations on scroll

### 🛒 **Cart Page**

- View all cart items
- Adjust quantities (increment/decrement)
- Remove items from cart
- Order summary with subtotal, delivery fee, and tax
- Persistent cart using localStorage
- Empty cart state with call-to-action

### 💳 **Checkout Page**

- Complete delivery information form
- Payment method section (demo mode)
- Order summary sidebar
- Form validation
- Success screen after order placement
- Auto-clear cart after successful order

### 🔐 **Authentication**

- **Login Page** with email/password
- **Register Page** with full form validation
- User data persistence in localStorage
- Protected routes (automatic redirects)
- Demo mode - works with any credentials

---

## 🛠️ Tech Stack

| Technology            | Purpose                             |
| --------------------- | ----------------------------------- |
| **Next.js 14+**       | React framework with App Router     |
| **TypeScript**        | Type-safe development               |
| **Tailwind CSS**      | Utility-first CSS framework         |
| **shadcn/ui**         | Beautiful, accessible UI components |
| **Framer Motion**     | Smooth animations and transitions   |
| **React Context API** | State management (Cart & Auth)      |
| **localStorage**      | Client-side data persistence        |
| **Lucide React**      | Beautiful icon library              |
| **Sonner**            | Toast notifications                 |
| **Bun**               | Fast package manager and runtime    |

---

## 📁 Project Structure

```
cravfood/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx          # Login page
│   │   └── register/
│   │       └── page.tsx          # Register page
│   ├── (shop)/
│   │   ├── menu/
│   │   │   └── page.tsx          # Menu page
│   │   ├── cart/
│   │   │   └── page.tsx          # Cart page
│   │   └── checkout/
│   │       └── page.tsx          # Checkout page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── alert.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   └── separator.tsx
│   ├── cart-item.tsx             # Cart item component
│   ├── food-card.tsx             # Food card component
│   ├── footer.tsx                # Footer component
│   └── navbar.tsx                # Navigation bar
│
├── context/
│   ├── AuthContext.tsx           # Authentication context
│   └── CartContext.tsx           # Shopping cart context
│
├── lib/
│   ├── mockData.ts               # Mock food & restaurant data
│   ├── storage.ts                # localStorage utilities
│   └── utils.ts                  # Utility functions
│
├── public/                       # Static assets
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ or **Bun** installed
- Basic knowledge of React and Next.js

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/cravfood.git
   cd cravfood
   ```

2. **Install dependencies**

   ```bash
   # Using Bun (recommended)
   bun install

   # Or using npm
   npm install

   # Or using yarn
   yarn install
   ```

3. **Run the development server**

   ```bash
   # Using Bun
   bun dev

   # Or using npm
   npm run dev

   # Or using yarn
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎯 Key Features Explained

### 1. **Context API State Management**

- **AuthContext**: Manages user authentication state
- **CartContext**: Handles shopping cart operations
- Both use localStorage for persistence

### 2. **Mock Data System**

- All data comes from `lib/mockData.ts`
- Easy to replace with real API calls
- Includes 12 food items and 4 restaurants

### 3. **Responsive Design**

- Mobile-first approach
- Breakpoints: 480px, 768px, 1200px
- Collapsible mobile menu
- Touch-friendly buttons and interactions

### 4. **Animations**

- Framer Motion for smooth transitions
- Stagger effects on food cards
- Page transition animations
- Hover and click interactions

### 5. **Form Validation**

- Client-side validation
- Clear error messages
- Real-time feedback
- Accessible form controls

---

## 🧪 Demo Credentials

The app uses **mock authentication**, so you can log in with any credentials:

- **Email**: Any valid email format (e.g., `user@example.com`)
- **Password**: Any password with 6+ characters

---

## 📱 Responsive Breakpoints

| Breakpoint | Width      | Description          |
| ---------- | ---------- | -------------------- |
| Mobile     | ≤480px     | Single column layout |
| Tablet     | 481-768px  | Two column grid      |
| Laptop     | 769-1200px | Three column grid    |
| Desktop    | >1200px    | Four column grid     |

---

## 🐛 Known Limitations

1. **No Backend**: All data is mocked and stored in localStorage
2. **No Real Payments**: Payment processing is simulated
3. **No User Verification**: Email verification not implemented
4. **No Image Upload**: Uses placeholder images from Unsplash
5. **No Order Tracking**: Orders aren't actually processed

---

## 🚀 Future Enhancements

- [ ] Connect to real backend API
- [ ] Integrate payment gateway (Stripe/PayPal)
- [ ] Add user profile page
- [ ] Order history and tracking
- [ ] Restaurant management dashboard
- [ ] Real-time order updates
- [ ] Email notifications
- [ ] Reviews and ratings system
- [ ] Favorites/Wishlist feature
- [ ] Multiple delivery addresses
- [ ] Promo codes and discounts
- [ ] Dark mode support

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@sarath643](https://github.com/sarath643)
- Email: sarathsurendran0643@gmail.com

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - UI Components
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Unsplash](https://unsplash.com/) - Food images
- [Lucide](https://lucide.dev/) - Icons

---

## 📞 Support

For support, email support@cravfood.com or open an issue in the GitHub repository.

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

**Made with ❤️ and 🍕 by the Cravfood Team**
