# Financial Customer Management System

A modern customer management system built with **Next.js 14**, **MongoDB**, and **Material-UI**. This application demonstrates full-stack development with CRUD operations, responsive design, and modern React patterns.

## 🚀 Features

- **Customer Management**: Complete CRUD operations for customer data
- **Product & Category Management**: Manage products with categorization
- **Modern UI**: Built with Material-UI and Tailwind CSS
- **Responsive Design**: Works seamlessly across devices
- **Search & Pagination**: Efficient data browsing capabilities
- **Form Validation**: React Hook Form integration
- **API Routes**: RESTful API endpoints with Next.js
- **Database Integration**: MongoDB with Mongoose ODM

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Material-UI, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **Forms**: React Hook Form
- **Styling**: Material-UI + Tailwind CSS
- **Database**: MongoDB

## 📋 Data Models

### Customer Model
- **name**: String (required)
- **dateOfBirth**: Date (required)  
- **memberNumber**: Number (required, unique)
- **interests**: Enum ['movies', 'football', 'gym', 'gaming']

### Product Model
- **code**: String (required)
- **name**: String (required)
- **description**: String (required)
- **price**: Number (required)
- **category**: ObjectId reference to Category

### Category Model
- **name**: String (required)
- **order**: Number (optional)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB database (local or cloud)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/krit-IS-me/final.git
   cd final
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Run the application**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
fin-customer/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── customer/      # Customer CRUD endpoints
│   │   ├── product/       # Product CRUD endpoints
│   │   └── category/      # Category CRUD endpoints
│   ├── v2/                # Version 2 UI components
│   │   ├── components/    # Reusable UI components
│   │   ├── customer/      # Customer management pages
│   │   └── product/       # Product management pages
│   └── layout.js          # Root layout
├── models/                 # Mongoose schemas
│   ├── Customer.js
│   ├── Product.js
│   └── Category.js
├── lib/                   # Utility functions
│   └── db.js             # Database connection
└── actions/               # Server actions
    └── articles.js
```

## 🔧 Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## 🌟 Key Features Walkthrough

### 1. Customer Management
- Create, read, update, and delete customers
- Search customers by name or interests
- Pagination support
- Form validation with unique member numbers

### 2. Product Management  
- Manage product catalog with categories
- Product-category relationships
- Comprehensive product information

### 3. Modern UI Components
- Material-UI components with custom styling
- Responsive navigation bar
- Data grids for efficient data display
- Form components with validation

### 4. API Integration
- RESTful API endpoints
- Error handling and validation
- Search and pagination support

## 🧪 Testing

Refer to `TESTING_GUIDE.md` for comprehensive testing instructions including:
- API endpoint testing with curl commands
- Manual testing procedures
- Sample data for testing

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed on any platform supporting Node.js:
- Netlify
- Railway
- Heroku
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Krit** - [krit-IS-me](https://github.com/krit-IS-me)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Material-UI for the component library
- MongoDB for the database solution

---

**Happy Coding!** 🎉
