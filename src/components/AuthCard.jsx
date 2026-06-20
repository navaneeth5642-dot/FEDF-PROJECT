import React, { useState } from 'react';

export default function AuthCard({ activeTab, setActiveTab, showToast }) {
  // Field States
  const [loginUser, setLoginUser] = useState('');
  const [loginPwd, setLoginPwd] = useState('');
  const [signupUser, setSignupUser] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPwd, setSignupPwd] = useState('');

  // UI States
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Password Strength calculations
  const getStrength = (val) => {
    if (!val) return { label: '', color: 'transparent', width: '0%' };
    let s = 0;
    if (val.length >= 8) s++;
    if (/[A-Z]/.test(val)) s++;
    if (/[0-9]/.test(val)) s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    const cfg = [
      { label: '', color: 'transparent', width: '0%' },
      { label: 'Weak', color: '#e17055', width: '25%' },
      { label: 'Fair', color: '#fdcb6e', width: '50%' },
      { label: 'Good', color: '#00b894', width: '75%' },
      { label: 'Strong', color: '#6c5ce7', width: '100%' },
    ];
    return cfg[s];
  };

  const strength = getStrength(signupPwd);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginUser.trim() || !loginPwd) {
      showToast('⚠️ Please fill in all fields', 'error');
      return;
    }
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      setLoginSuccess(true);
      showToast(`✅ Welcome back, ${loginUser}!`, 'success');
      setTimeout(() => {
        setLoginSuccess(false);
      }, 3000);
    }, 1400);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!signupUser.trim() || !signupEmail.trim() || !signupPwd) {
      showToast('⚠️ Please fill in all fields', 'error');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(signupEmail)) {
      showToast('⚠️ Enter a valid email', 'error');
      return;
    }
    if (signupPwd.length < 8) {
      showToast('⚠️ Password must be 8+ characters', 'error');
      return;
    }
    setSignupLoading(true);
    setTimeout(() => {
      setSignupLoading(false);
      setSignupSuccess(true);
      showToast(`🎉 Welcome, @${signupUser}! Account created.`, 'success');
      setTimeout(() => {
        setSignupSuccess(false);
      }, 3000);
    }, 1600);
  };

  const handleSocial = (provider) => {
    showToast(`🔗 Redirecting to ${provider} sign-in…`, 'info');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    const element = document.getElementById('signup');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="auth-card" id="signup">
      <div className="auth-tabs">
        <button
          className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
          onClick={() => switchTab('login')}
          id="tab-login"
        >
          Sign In
        </button>
        <button
          className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
          onClick={() => switchTab('signup')}
          id="tab-signup"
        >
          Sign Up
        </button>
      </div>

      {/* SIGN IN */}
      <div className={`auth-panel ${activeTab === 'login' ? 'active' : ''}`} id="panel-login">
        <form onSubmit={handleLoginSubmit}>
          <h2>Welcome back 👋</h2>
          <p className="sub">Sign in to access your wishlists and alerts</p>
          <div className="soc-row">
            <button type="button" className="soc-btn" onClick={() => handleSocial('Google')}>
              <svg width="14" height="14" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </button>
            <button type="button" className="soc-btn" onClick={() => handleSocial('GitHub')}>
              <i className="fa-brands fa-github" style={{ fontSize: '15px' }}></i> GitHub
            </button>
            <button type="button" className="soc-btn" onClick={() => handleSocial('Facebook')}>
              <i className="fa-brands fa-facebook" style={{ color: '#1877f2', fontSize: '15px' }}></i> Meta
            </button>
          </div>
          <div className="div-row">
            <span>or sign in with email</span>
          </div>
          <div className="field">
            <label>Username or Email</label>
            <div className="fw">
              <i className="fa-regular fa-user fi"></i>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="username or email@example.com"
              />
            </div>
          </div>
          <div className="field">
            <label>Password</label>
            <div className="fw">
              <i className="fa-solid fa-lock fi"></i>
              <input
                type={showLoginPwd ? 'text' : 'password'}
                value={loginPwd}
                onChange={(e) => setLoginPwd(e.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowLoginPwd(!showLoginPwd)}
              >
                <i className={`fa-regular ${showLoginPwd ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>
          <div className="opts-row">
            <label className="rem-label">
              <input type="checkbox" /> Remember me 30 days
            </label>
            <a href="#" className="fgt">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="auth-submit"
            style={loginSuccess ? { background: '#00b894' } : {}}
            disabled={loginLoading}
          >
            {loginLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> Signing in…
              </>
            ) : loginSuccess ? (
              <>
                <i className="fa-solid fa-check"></i> Signed in!
              </>
            ) : (
              <>
                <i className="fa-solid fa-arrow-right-to-bracket"></i> Sign in
              </>
            )}
          </button>
          <p className="auth-footer">
            New here?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); switchTab('signup'); }}>
              Create free account →
            </a>
          </p>
        </form>
      </div>

      {/* SIGN UP */}
      <div className={`auth-panel ${activeTab === 'signup' ? 'active' : ''}`} id="panel-signup">
        <form onSubmit={handleSignupSubmit}>
          <h2>Create account ✨</h2>
          <p className="sub">Join free and start saving your favourite items</p>
          <div className="soc-row">
            <button type="button" className="soc-btn" onClick={() => handleSocial('Google')}>
              <svg width="14" height="14" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>
            <button type="button" className="soc-btn" onClick={() => handleSocial('GitHub')}>
              <i className="fa-brands fa-github" style={{ fontSize: '15px' }}></i> GitHub
            </button>
          </div>
          <div className="div-row">
            <span>or register with email</span>
          </div>
          <div className="field">
            <label>Username</label>
            <div className="fw">
              <i className="fa-solid fa-at fi"></i>
              <input
                type="text"
                value={signupUser}
                onChange={(e) => setSignupUser(e.target.value)}
                placeholder="choose a username"
              />
            </div>
          </div>
          <div className="field">
            <label>Email address</label>
            <div className="fw">
              <i className="fa-regular fa-envelope fi"></i>
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div className="field">
            <label>Password</label>
            <div className="fw">
              <i className="fa-solid fa-lock fi"></i>
              <input
                type={showSignupPwd ? 'text' : 'password'}
                value={signupPwd}
                onChange={(e) => setSignupPwd(e.target.value)}
                placeholder="Create a strong password"
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowSignupPwd(!showSignupPwd)}
              >
                <i className={`fa-regular ${showSignupPwd ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            <div className="strength-bar">
              <div
                className="strength-fill"
                style={{
                  width: strength.width,
                  backgroundColor: strength.color,
                }}
              ></div>
            </div>
            <div style={{ fontSize: '.67rem', color: strength.color, marginTop: '3px' }}>
              {strength.label}
            </div>
          </div>
          <button
            type="submit"
            className="auth-submit"
            style={signupSuccess ? { background: '#00b894' } : {}}
            disabled={signupLoading}
          >
            {signupLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> Creating account…
              </>
            ) : signupSuccess ? (
              <>
                <i className="fa-solid fa-check"></i> Account created!
              </>
            ) : (
              <>
                <i className="fa-solid fa-user-plus"></i> Create account
              </>
            )}
          </button>
          <p className="terms">
            By signing up you agree to our <a href="#">Terms</a> &amp; <a href="#">Privacy Policy</a>
          </p>
          <p className="auth-footer" style={{ marginTop: '.6rem' }}>
            Already have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); switchTab('login'); }}>
              Sign in →
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
