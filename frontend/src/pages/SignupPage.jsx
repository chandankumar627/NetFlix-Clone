import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import bgImg from '../assets/bannerbg.jpg';
import Footer from '../components/Footer';
import { signupUser } from '../services/authApi';

const SignupPage = ({
  initialEmail = '',
  onAuthSuccess,
  onNavigateLogin,
  onNavigateLanding,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      errors.fullName = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Please create a password.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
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
      const authData = await signupUser({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });
      onAuthSuccess?.(authData);
    } catch (err) {
      if (err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      setServerError(err.message || 'Unable to create your account. Please try again.');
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
            onClick={onNavigateLogin}
            className="text-sm font-semibold bg-[#e50914] hover:bg-red-700 text-white rounded px-4 py-2 transition cursor-pointer"
          >
            Sign In
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center px-5 py-10">
          <div className="w-full max-w-md bg-black/80 backdrop-blur-sm border border-white/10 rounded-lg p-8 sm:p-12 shadow-2xl">
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className="text-gray-400 text-sm mb-6">
              Sign up to start watching unlimited movies and shows.
            </p>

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
                <label htmlFor="signup-name" className="sr-only">
                  Full name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) {
                      setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                    }
                  }}
                  placeholder="Full name"
                  className={`w-full bg-zinc-900/90 border rounded px-4 py-3.5 text-white placeholder-gray-400 outline-none transition ${
                    fieldErrors.fullName
                      ? 'border-red-500 focus:border-red-400'
                      : 'border-zinc-600 focus:border-white'
                  }`}
                />
                {fieldErrors.fullName && (
                  <p className="text-red-400 text-xs mt-1.5">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="signup-email"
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
                <label htmlFor="signup-password" className="sr-only">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({ ...prev, password: '' }));
                      }
                    }}
                    placeholder="Password (min. 6 characters)"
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

              <div>
                <label htmlFor="signup-confirm-password" className="sr-only">
                  Confirm password
                </label>
                <input
                  id="signup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (fieldErrors.confirmPassword) {
                      setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                  placeholder="Confirm password"
                  className={`w-full bg-zinc-900/90 border rounded px-4 py-3.5 text-white placeholder-gray-400 outline-none transition ${
                    fieldErrors.confirmPassword
                      ? 'border-red-500 focus:border-red-400'
                      : 'border-zinc-600 focus:border-white'
                  }`}
                />
                {fieldErrors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1.5">{fieldErrors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#e50914] hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition text-white font-semibold py-3.5 rounded mt-2 cursor-pointer"
              >
                {submitting ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>

            <p className="text-gray-400 text-sm mt-8">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onNavigateLogin}
                className="text-white font-semibold hover:underline cursor-pointer"
              >
                Sign in now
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

export default SignupPage;
