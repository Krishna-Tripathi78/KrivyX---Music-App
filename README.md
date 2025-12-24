# KrivyX - Music App

A modern music streaming application built with React and Node.js, featuring user authentication, email duplicate checking, and a clean user interface.

## 🎵 Features

- **User Authentication System**
  - Email-based registration and login
  - Duplicate email checking
  - Secure authentication service
- **Music Streaming Interface**
- **Responsive Design**
- **Email Validation & Management**

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Krishna-Tripathi78/KrivyX---Music-App.git
cd "KrivyX Assest"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
KrivyX Assest/
├── src/
│   ├── services/
│   │   └── AuthService.js     # Authentication service
│   └── components/            # React components
├── EmailDuplicateTest.js      # Email validation testing
├── package.json
└── README.md
```

## 🔧 Key Components

### Authentication Service
The `AuthService` provides:
- User registration with email validation
- Email duplicate checking (case-insensitive)
- User data management
- Authentication state management

### Email Duplicate Checking
- Prevents users from registering with existing emails
- Case-insensitive email validation
- Real-time email availability checking

## 🧪 Testing

Run the email duplicate checking test:
```bash
node EmailDuplicateTest.js
```

This test demonstrates:
- Email existence checking
- User registration process
- Case-insensitive email validation
- Multiple user registration scenarios

## 🛠️ Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Structure

The application follows a modular architecture:
- **Services**: Handle business logic and data management
- **Components**: Reusable UI components
- **Tests**: Validation and testing utilities

## 📝 Usage Example

```javascript
import AuthService from './src/services/AuthService';

// Check if email is already registered
const isRegistered = await AuthService.isEmailRegistered('user@example.com');

// Register new user
if (!isRegistered) {
  await AuthService.saveAuth({
    email: 'user@example.com',
    name: 'John Doe'
  });
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Krishna Tripathi**
- GitHub: [@Krishna-Tripathi78](https://github.com/Krishna-Tripathi78)

## 🔮 Future Enhancements

- [ ] Music playlist management
- [ ] User profile customization
- [ ] Social features (sharing, following)
- [ ] Advanced search functionality
- [ ] Offline music support
- [ ] Mobile app development

---

⭐ Star this repository if you found it helpful!