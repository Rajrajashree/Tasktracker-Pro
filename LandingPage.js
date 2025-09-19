import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/api'; // Make sure this path is correct
import './LandingPage.css';

// --- Login Form Component ---
const LoginForm = ({ onSwitch, onClose }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      if (res.data && res.data.token) {
        sessionStorage.setItem("token", res.data.token);
        sessionStorage.setItem("username", res.data.user.username);
        sessionStorage.setItem("userId", res.data.user.id);
        setMessage("✅ Login successful!!");
        onClose();
        navigate("/taskpage");
      } 
    } catch (err) {
      console.error(err);
      setMessage("❌ Please Register first!!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <h2>Welcome Back!</h2>
      <input
        type="text"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <button type="submit" className="modal-button">Login</button>
      {message && <p className="modal-message">{message}</p>}
      <p className="modal-switch-text">
        Don't have an account? <span onClick={onSwitch}>Register</span>
      </p>
    </form>
  );
};

// --- Register Form Component ---
const RegisterForm = ({ onSwitch, onClose }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


  const handleRegister = async (e) => {
    e.preventDefault();
    try {
        // Step 1: Register the user
        await register(form); 

        // Step 2: Immediately auto-login using the same form data
        const res = await login(form);
        const token = res.data.token;
        const username = res.data.username;
        
        // Step 3: Store the token and username in sessionStorage
        // Make sure you use sessionStorage, not localStorage.
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("username", username);

        // Step 4: Show success message and navigate
        setMessage("✅ Registration successful!");
        onClose();
        navigate("/taskpage");

    } catch (err) {
        // If registration or auto-login fails, handle the error here
        console.error("Registration or auto-login failed!", err);
        setMessage("❌ Registration failed. Please try again.");
    }
};
  

  // const handleRegister = async (e) => {
  //   e.preventDefault();
  //   try {
  //     await register(form);
  //     const res = await login(form); // Auto-login after register
  //     if (res.data && res.data.token) {
  //       localStorage.setItem("token", res.data.token);
  //       localStorage.setItem("username", res.data.user.username);
  //       setMessage("✅ Registration successful!!");
  //       onClose();
  //       navigate("/taskpage");
  //     }
  //   } catch (err) {
  //     console.error(err); // Log the full error object for debugging
  //     // ❌ Check the error status code to provide a specific message
  //     if (err.response && err.response.status === 409) {
  //       setMessage("❌ An account with this username already exists.");
  //     } else {
  //       setMessage("❌ Registration failed. Please try again.");
  //     }
  //   }
  // };

  return (
    <form onSubmit={handleRegister} className="modal-form">
      <h2>Create Your Account</h2>
      <input
        type="text"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <button type="submit" className="modal-button">Register</button>
      {message && <p className="modal-message">{message}</p>}
      <p className="modal-switch-text">
        Already have an account? <span onClick={onSwitch}>Login</span>
      </p>
    </form>
  );
};


// --- Main Landing Page ---
export default function LandingPage() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <>
      <div className="landing-background">
        <div className="landing-card">
          <div className="icon">✅</div>
          <h1>
            Welcome to <span className="brand">TaskTracker Pro</span>
          </h1>
          <p className="subtitle">
            Boost your productivity. Stay organized. Achieve your goals.
          </p>

          <div className="features-grid">
            <div className="feature-tile">
              <h3>📅 Plan Daily</h3>
              <p>Stay on top of tasks with clear priorities.</p>
            </div>
            <div className="feature-tile">
              <h3>⚡ Focus Fast</h3>
              <p>Minimize distractions and focus on what matters.</p>
            </div>
            <div className="feature-tile">
              <h3>📈 Track Progress</h3>
              <p>See how far you’ve come with smart insights.</p>
            </div>
            <div className="feature-tile">
              <h3>🌟 Build Habits</h3>
              <p>Turn productivity into a daily habit, not a task.</p>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={() => setActiveModal('register')}>Register</button>
            <button onClick={() => setActiveModal('login')}>Login</button>
          </div>

          <footer>
            Made with 💡 by <b>TaskTracker Pro</b> to help you succeed every day.
          </footer>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={() => setActiveModal(null)}>&times;</button>
            {activeModal === 'login' && (
              <LoginForm
                onSwitch={() => setActiveModal('register')}
                onClose={() => setActiveModal(null)}
              />
            )}
            {activeModal === 'register' && (
              <RegisterForm
                onSwitch={() => setActiveModal('login')}
                onClose={() => setActiveModal(null)}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
