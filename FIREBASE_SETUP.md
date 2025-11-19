# Firebase Integration Guide for Login Form

## Complete Setup Instructions

### 1. Install Firebase Package
```bash
npm install firebase
```

### 2. Get Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Click the **Settings** icon (gear) → **Project Settings**
4. Go to the **General** tab
5. Scroll down to find your **Firebase SDK snippet**
6. Copy the config object

### 3. Update firebase.js Configuration

Open `src/firebase.js` and replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 4. Enable Authentication Methods in Firebase Console

#### Email/Password Authentication:
1. Go to **Authentication** in Firebase Console
2. Click **Get Started**
3. Go to the **Sign-in method** tab
4. Enable **Email/Password** provider
5. Save changes

#### Google Sign-In:
1. In **Sign-in method** tab, click **Google**
2. Enable it
3. Set a project support email
4. Save changes

### 5. Add Authorized Redirect URIs (for Google Sign-In)

1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (for local development)
   - Your production domain

### 6. Test the Login Form

Run your dev server:
```bash
npm run dev
```

The login form will now:
- Accept email and password input
- Authenticate users against Firebase
- Show success/error messages
- Support Google Sign-In
- Redirect to `/dashboard` on successful login (change this path as needed)

### 7. Create a Protected Route (Optional)

To protect pages after login, create a `ProtectedRoute.jsx`:

```jsx
import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase"

export const ProtectedRoute = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return unsubscribe
    }, [])

    if (loading) return <div>Loading...</div>
    
    return user ? children : <Navigate to="/login" />
}
```

### 8. Troubleshooting

**Issue: "CORS error" or "blocked by browser"**
- Ensure your domain is in **Authorized domains** in Firebase Console

**Issue: "Invalid API key"**
- Check that your Firebase config is correctly copied from Firebase Console

**Issue: Google Sign-In popup doesn't appear**
- Verify Google Sign-In is enabled in Firebase Console
- Check browser console for errors

### 9. Important Files Created/Modified

- `src/firebase.js` - Firebase initialization config
- `src/components/Login.jsx` - Updated with Firebase authentication logic

### Environment Variables (Recommended for Production)

Create `.env` file:
```
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
```

Then update `firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
```

---

**Done!** Your login form is now connected to Firebase. Users can sign in with email/password or Google accounts.
