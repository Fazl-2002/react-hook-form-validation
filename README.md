# 🌸 SpringBlossom Registration Form

<div align="center">
  
  ![Version](https://img.shields.io/badge/version-1.0.0-ffb7c5?style=for-the-badge&labelColor=ffe4e9&logoColor=ffb7c5)
  ![React](https://img.shields.io/badge/React-18.3.1-b5e2f0?style=for-the-badge&logo=react&logoColor=white&labelColor=ffe4e9)
  ![Hook Form](https://img.shields.io/badge/React%20Hook%20Form-7.54.0-e2d1ff?style=for-the-badge&logo=reacthookform&logoColor=white&labelColor=ffe4e9)
  ![Yup](https://img.shields.io/badge/Yup-1.4.0-c5e0b4?style=for-the-badge&logo=yup&logoColor=white&labelColor=ffe4e9)

  <h3>✨ A Dreamy Registration Form with Spring Colors & Glassmorphism ✨</h3>
  
  <p align="center">
    <img src="https://img.shields.io/badge/🌸-Spring%20Blossom-ffb7c5?style=flat-square" />
    <img src="https://img.shields.io/badge/🦋-Glassmorphism-b5e2f0?style=flat-square" />
    <img src="https://img.shields.io/badge/🌈-Rainbow%20Glow-e2d1ff?style=flat-square" />
    <img src="https://img.shields.io/badge/🎈-Bouncy%20Fonts-c5e0b4?style=flat-square" />
  </p>
</div>

---

## 🌸 **About This Project**

Welcome to the **SpringBlossom Registration Form** – a magical, whimsical, and super cute form built with **React Hook Form** and **Yup validation**. 

This project transforms a boring registration form into a delightful spring garden experience! Every detail is designed to make you smile while you sign up. 🌷

---

## ✨ **Magical Features**

### 🌈 **Visual Delights**
| Feature | Description |
|---------|-------------|
| 🎨 **Spring Color Palette** | Blossom pink, sky blue, lavender, fresh green |
| 🔮 **Floating Glass Balls** | 6 magical spheres floating in the background |
| ✨ **Rainbow Glow Border** | Form border cycles through spring colors |
| 🎈 **Bouncy Fonts** | Gochi Hand, Patrick Hand, Comic Neue |
| 🌀 **Spinning Icons** | Logo and icons rotate magically |
| 🦋 **Hover Animations** | Everything dances when you hover |

### 📝 **Form Features**
- ✅ **Full Name** – Required, minimum 3 characters
- 📧 **Email** – Required, valid email format
- 🔐 **Password** – Required, min 8 chars, at least 1 number
- ✓ **Confirm Password** – Must match password
- 🌸 **Terms & Conditions** – Must be checked
- 🎯 **Real-time Validation** – Instant feedback as you type
- 💫 **Success Message** – Sweet alert on successful registration
- 📋 **Console Log** – Form data logged on submit

---

## 🎨 **Color Palette**

<div align="center">

| Color Name | Hex | Usage |
|------------|-----|-------|
| 🌸 Blossom Pink | `#ffb7c5` | Primary accent |
| 🦋 Sky Blue | `#b5e2f0` | Secondary accent |
| 🌿 Spring Green | `#c5e0b4` | Tertiary accent |
| 💜 Lavender | `#e2d1ff` | Quaternary accent |
| 🎀 Light Pink | `#ffe4e9` | Background base |
| ☁️ Morning Mist | `#e1f0f0` | Gradient mix |
| 🍑 Sunset Peach | `#ffd7b5` | Ball color |
| 🤍 Soft White | `#fff9f5` | Text background |

</div>

---

## 🎈 **Fonts Used**

- **Gochi Hand** – Main headings (super bouncy!)
- **Patrick Hand** – Navigation links
- **Comic Neue** – Fallback font
- **Quicksand** – Body text (clean and readable)

---

## 🛠️ **Technologies Used**

```json
{
  "core": {
    "React": "^18.3.1",
    "React Hook Form": "^7.54.0",
    "Yup": "^1.4.0",
    "@hookform/resolvers": "^3.9.1"
  },
  "fonts": {
    "Comic Neue": "Google Fonts",
    "Quicksand": "Google Fonts",
    "Patrick Hand": "Google Fonts",
    "Gochi Hand": "Google Fonts"
  },
  "build": {
    "Vite": "^6.2.0"
  }
}
🚀 How to Run
📋 Prerequisites
Node.js (v18 or higher)

npm or yarn

🌸 Steps
bash
# 1. Clone the repository
git clone https://github.com/Fazl-2002/react-hook-form-validation.git

# 2. Navigate to project folder
cd react-hook-form-validation

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open your browser
#    http://localhost:5173
📁 Project Structure
text
📦 react-hook-form-validation
├── 📂 public
├── 📂 src
│   ├── 📂 components
│   │   ├── 📄 RegisterForm.jsx
│   │   └── 📄 RegisterForm.css
│   ├── 📄 App.jsx
│   ├── 📄 main.jsx
│   └── 📄 App.css
├── 📄 index.html
├── 📄 package.json
├── 📄 README.md
└── 📄 vite.config.js
🌟 Component: RegisterForm.jsx
🎯 Validation Schema (Yup)
javascript
const schema = yup.object({
  fullName: yup
    .string()
    .required('🌸 Full name is required')
    .min(3, '🌸 Full name must be at least 3 characters'),
  
  email: yup
    .string()
    .required('🌸 Email is required')
    .email('🌸 Please enter a valid email address'),
  
  password: yup
    .string()
    .required('🌸 Password is required')
    .min(8, '🌸 Password must be at least 8 characters')
    .matches(/[0-9]/, '🌸 Password must contain at least 1 number'),
  
  confirmPassword: yup
    .string()
    .required('🌸 Please confirm your password')
    .oneOf([yup.ref('password')], '🌸 Passwords must match'),
  
  terms: yup
    .boolean()
    .oneOf([true], '🌸 You must accept the terms and conditions')
});
🎣 React Hook Form Setup
javascript
const { 
  register, 
  handleSubmit, 
  formState: { errors, isSubmitting } 
} = useForm({
  resolver: yupResolver(schema),
  mode: 'onBlur' // Validate when leaving field
});
🎨 CSS Magic
✨ Floating Glass Balls Animation
css
@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(30px, -20px) scale(1.1);
  }
  50% {
    transform: translate(15px, 30px) scale(0.95);
  }
  75% {
    transform: translate(-25px, 15px) scale(1.05);
  }
}
🌈 Rainbow Border Animation
css
@keyframes cardGlow {
  0% { 
    border-color: var(--blossom-pink);
    box-shadow: 0 0 30px rgba(255, 183, 197, 0.3);
  }
  33% { 
    border-color: var(--sky-blue);
    box-shadow: 0 0 30px rgba(181, 226, 240, 0.3);
  }
  66% { 
    border-color: var(--lavender);
    box-shadow: 0 0 30px rgba(226, 209, 255, 0.3);
  }
  100% { 
    border-color: var(--spring-green);
    box-shadow: 0 0 30px rgba(197, 224, 180, 0.3);
  }
}
🎯 Form Fields Overview
Field	Type	Validation Rules	Emoji
Full Name	Text	Required, Min 3 chars	👤 → 🌸
Email	Email	Required, Valid format	📧 → 🦋
Password	Password	Required, Min 8 chars, 1 number	🔐 → ✨
Confirm Password	Password	Required, Must match	✓ → 🌺
Terms	Checkbox	Must be checked	☑️ → 🌸
💝 Special Touches
🌸 Emoji Feedback – Happy emojis appear when fields are valid

🎀 Error Messages – Soft pink with slide-down animation

🦋 Input Icons – Animated icons inside input fields

✨ Loading State – "🌸 Creating Account..." with animation

🌺 Success Alert – Sweet message with spring emojis

🎈 Hover Effects – Everything lifts and glows

👩‍💻 Developer
<div align="center"> <h3>🌸 Farahnaz Fazl 🌸</h3> <p> <img src="https://img.shields.io/badge/GitHub-Fazl--2002-ffb7c5?style=for-the-badge&logo=github&logoColor=white&labelColor=ffe4e9" /> </p> <p> <img src="https://img.shields.io/badge/📍-Herat%2C%20Afghanistan-ffb7c5?style=flat-square" /> </p> <p> <i>✨ Crafting magical experiences with code and love ✨</i> </p> <p> <img src="https://img.shields.io/badge/🌸-Made%20with%20Spring%20Blossoms-ffb7c5?style=for-the-badge&labelColor=ffe4e9" /> </p> </div>
📝 License
This project is licensed under the MIT License – feel free to use it and spread the spring magic!

🌸 Thank You!
<div align="center">
✨ May your days be as beautiful as spring flowers! ✨
<p> <img src="https://img.shields.io/badge/🌸-Happy%20Coding!-ffb7c5?style=for-the-badge&labelColor=ffe4e9" /> </p> <p> <img src="https://img.shields.io/badge/🌟-Don't%20forget%20to%20star%20this%20repo!-b5e2f0?style=for-the-badge&labelColor=ffe4e9" /> </p> </div> ```