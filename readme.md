# Newsly Pro API - Backend Server

A robust and scalable REST API backend for the Newsly Pro news aggregation platform. Built with Node.js, Express, and MongoDB, this server provides secure authentication, comprehensive article management, subscription handling, and real-time analytics for a modern news platform.

## 🌐 Live API

**Base URL:** [https://news-paper-server-six.vercel.app/](https://news-paper-server-six.vercel.app/)  
<!-- **API Documentation:** [https://your-api-url.com/docs](https://your-api-url.com/docs) -->

## 🔑 Admin Credentials

- **Username:** admin@Newsly.com
- **Password:** Admin@123

## ✨ Core Features

• **JWT Authentication System** - Secure user registration, login with token-based authentication and refresh token rotation
• **Role-Based Authorization** - Multi-tier access control with user, premium user, and admin roles with granular permissions
• **Advanced Article Management** - Complete CRUD operations with approval workflow, status tracking, and premium content designation
• **Real-Time Analytics** - Dynamic statistics calculation with user counts, article metrics, and publisher analytics
• **Subscription Management** - Time-based subscription system with automatic expiration handling and payment integration ready
• **Publisher Management** - Comprehensive publisher CRUD with logo management and article association tracking
• **Advanced Search & Filtering** - MongoDB aggregation pipelines for complex queries with full-text search capabilities
• **Image Upload Handling** - Integrated ImgBB/Cloudinary support with image optimization and CDN delivery
• **View Tracking System** - Real-time article view counting for trending article calculations
• **Email Notification System** - Automated notifications for article approvals, rejections, and subscription updates

## 🛠️ Technology Stack

### Core Technologies
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, minimalist web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for secure authentication

### Key Dependencies
- **bcryptjs** - Password hashing and security
- **cors** - Cross-origin resource sharing middleware
- **dotenv** - Environment variable management
- **express-validator** - Request validation middleware
- **mongoose** - MongoDB object modeling
- **multer** - File upload handling
- **nodemailer** - Email sending functionality
- **helmet** - Security headers middleware
- **express-rate-limit** - API rate limiting
- **morgan** - HTTP request logger

### Development Tools
- **nodemon** - Development server with auto-restart
- **jest** - Testing framework
- **supertest** - HTTP assertion library
- **eslint** - Code linting and formatting
- **prettier** - Code formatting

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas cluster)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Newsly-backend.git
   cd Newsly-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database
   MONGODB_URI=mongodb://localhost:27017/Newsly
   # or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/Newsly

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_REFRESH_SECRET=your_refresh_token_secret_here
   JWT_EXPIRE=24h
   JWT_REFRESH_EXPIRE=7d

   # Image Upload
   IMGBB_API_KEY=your_imgbb_api_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret

   # Email Configuration (Optional)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password

   # Frontend URL (for CORS)
   CLIENT_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

   The server will start at `http://localhost:5000`

## 📡 API Endpoints

### Authentication Routes
```
POST   /api/auth/register     - User registration
POST   /api/auth/login        - User login
POST   /api/auth/refresh      - Refresh JWT token
POST   /api/auth/logout       - User logout
GET    /api/auth/profile      - Get user profile
PUT    /api/auth/profile      - Update user profile
```

### Article Routes
```
GET    /api/articles          - Get all approved articles (with search/filter)
GET    /api/articles/:id      - Get article by ID
POST   /api/articles          - Create new article (Auth required)
PUT    /api/articles/:id      - Update article (Auth required)
DELETE /api/articles/:id      - Delete article (Auth required)
GET    /api/articles/my       - Get current user's articles
GET    /api/articles/premium  - Get premium articles (Premium required)
PUT    /api/articles/:id/view - Increment article view count
```

### Admin Routes
```
GET    /api/admin/users       - Get all users (Admin only)
PUT    /api/admin/users/:id   - Make user admin (Admin only)
GET    /api/admin/articles    - Get all articles (Admin only)
PUT    /api/admin/articles/:id/approve   - Approve article (Admin only)
PUT    /api/admin/articles/:id/decline   - Decline article (Admin only)
PUT    /api/admin/articles/:id/premium   - Make article premium (Admin only)
GET    /api/admin/stats       - Get platform statistics (Admin only)
```

### Publisher Routes
```
GET    /api/publishers        - Get all publishers
POST   /api/publishers        - Create publisher (Admin only)
PUT    /api/publishers/:id    - Update publisher (Admin only)
DELETE /api/publishers/:id    - Delete publisher (Admin only)
```

### Subscription Routes
```
POST   /api/subscriptions     - Create subscription (Auth required)
GET    /api/subscriptions/my  - Get user's subscription status
PUT    /api/subscriptions/cancel - Cancel subscription
```

## 🗄️ Database Schema

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  profilePicture: String,
  role: String (user/admin),
  premiumTaken: Date,
  subscriptionPeriod: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Article Schema
```javascript
{
  title: String,
  description: String,
  image: String,
  publisher: ObjectId (ref: Publisher),
  tags: [String],
  author: ObjectId (ref: User),
  status: String (pending/approved/declined),
  declineReason: String,
  isPremium: Boolean,
  viewCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Publisher Schema
```javascript
{
  name: String (unique),
  logo: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

### Authentication & Authorization
- **JWT Token Authentication** with access and refresh tokens
- **Password Hashing** using bcrypt with salt rounds
- **Role-based Access Control** (RBAC) for different user types
- **Protected Route Middleware** for sensitive endpoints

### API Security
- **CORS Configuration** for cross-origin requests
- **Rate Limiting** to prevent API abuse
- **Input Validation** using express-validator
- **SQL Injection Prevention** through Mongoose ODM
- **XSS Protection** with proper input sanitization
- **Security Headers** via Helmet middleware

### Data Protection
- **Environment Variable Management** for sensitive data
- **MongoDB Connection Security** with proper authentication
- **File Upload Validation** with size and type restrictions

## 📊 API Features

### Advanced Querying
- **Pagination** with limit and skip parameters
- **Sorting** by multiple fields (date, views, title)
- **Filtering** by publisher, tags, status, and premium status
- **Full-text Search** using MongoDB text indexes
- **Aggregation Pipelines** for complex data analytics

### Performance Optimizations
- **Database Indexing** on frequently queried fields
- **Query Optimization** with proper field selection
- **Caching Strategy** for frequently accessed data
- **Connection Pooling** for database efficiency

## 🧪 Testing

Run the test suite:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- Unit tests for all utility functions
- Integration tests for API endpoints
- Authentication middleware testing
- Database model validation tests

## 📈 Monitoring & Logging

### Request Logging
- **Morgan** for HTTP request logging
- **Error Logging** with stack traces
- **Performance Monitoring** for slow queries

### Health Checks
- **Database Connection** status endpoint
- **Server Health** monitoring endpoint
- **API Response Time** tracking

## 🔧 Development Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run test suite
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
npm run build      # Build for production (if applicable)
```

## 🚀 Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure production MongoDB URI
- [ ] Set secure JWT secrets
- [ ] Configure CORS for production domain
- [ ] Set up SSL certificates
- [ ] Configure reverse proxy (Nginx)
- [ ] Set up monitoring and logging
- [ ] Configure automatic backups

### Deployment Platforms
- **Heroku** - Easy deployment with add-ons
- **Railway** - Modern deployment platform
- **DigitalOcean** - VPS with Docker containers
- **AWS EC2** - Scalable cloud infrastructure
- **Vercel** - Serverless functions (with adaptations)

## 📝 API Documentation

Comprehensive API documentation is available at `/api/docs` when the server is running. The documentation includes:

- Detailed endpoint descriptions
- Request/response examples
- Authentication requirements
- Error code explanations
- Rate limiting information

<!-- ## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint configuration
- Write tests for new features
- Update API documentation
- Use conventional commit messages -->

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<!-- ## 📞 Contact & Support

**Developer:** Your Name  
**Email:** your.email@example.com  
**LinkedIn:** [Your LinkedIn](https://linkedin.com/in/yourprofile)  
**GitHub:** [Your GitHub](https://github.com/yourusername) -->

## 🙏 Acknowledgments

- Express.js community for excellent documentation
- MongoDB team for robust database solutions
- JWT.io for authentication standards
- Open source contributors

---

⭐ **If this project helped you, please give it a star!** ⭐