import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import bgImg from '../assets/bannerbg.jpg';
import Footer from '../components/Footer';
import { loginUser } from '../services/authApi';

const LoginPage = ({
  initialEmail = '',
  onAuthSuccess,
  onNavigateSignup,
  onNavigateLanding,
}) => {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errors.password = 'Please enter your password.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const authData = await loginUser({
        email: email.trim(),
        password,
      });
      onAuthSuccess?.(authData);
    } catch (err) {
      if (err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      setServerError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${bgImg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black" />

      <div className="relative z-10 flex-1 flex flex-col">
        <header className="px-6 md:px-16 lg:px-24 py-5 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateLanding}
            className="text-3xl md:text-4xl font-extrabold text-[#e50914] tracking-wide cursor-pointer hover:opacity-90 transition"
          >
            NETFLIX
          </button>
          <button
            type="button"
            onClick={onNavigateSignup}
            className="text-sm font-semibold text-white hover:text-gray-300 border border-white/30 hover:border-white/60 rounded px-4 py-2 transition cursor-pointer"
          >
            Sign Up
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center px-5 py-10">
          <div className="w-full max-w-md bg-black/80 backdrop-blur-sm border border-white/10 rounded-lg p-8 sm:p-12 shadow-2xl">
            <h1 className="text-3xl font-bold mb-6">Sign In</h1>

            {serverError && (
              <div
                role="alert"
                className="mb-5 rounded bg-amber-600/20 border border-amber-500/70 text-amber-200 text-sm px-4 py-3 leading-relaxed"
              >
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="login-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: '' }));
                    }
                  }}
                  placeholder="Email address"
                  className={`w-full bg-zinc-900/90 border rounded px-4 py-3.5 text-white placeholder-gray-400 outline-none transition ${
                    fieldErrors.email
                      ? 'border-red-500 focus:border-red-400'
                      : 'border-zinc-600 focus:border-white'
                  }`}
                />
                {fieldErrors.email && (
                  <p className="text-red-400 text-xs mt-1.5">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="sr-only">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({ ...prev, password: '' }));
                      }
                    }}
                    placeholder="Password"
                    className={`w-full bg-zinc-900/90 border rounded pl-4 pr-11 py-3.5 text-white placeholder-gray-400 outline-none transition ${
                      fieldErrors.password
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-zinc-600 focus:border-white'
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-red-400 text-xs mt-1.5">{fieldErrors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#e50914] hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition text-white font-semibold py-3.5 rounded mt-2 cursor-pointer"
              >
                {submitting ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <p className="text-gray-400 text-sm mt-8">
              New to Netflix?{' '}
              <button
                type="button"
                onClick={onNavigateSignup}
                className="text-white font-semibold hover:underline cursor-pointer"
              >
                Sign up now
              </button>
              .
            </p>
          </div>
        </main>
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default LoginPage;
