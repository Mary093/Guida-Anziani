import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoginViewModel } from './LoginViewModel';
import { useNotification } from '../../hooks/useNotification';
import AlertNotificationContainer from '../AlertNotificationContainer';
import './LoginForm.css';

export type AuthMode = 'login' | 'register';

interface LoginFormProps {
  initialMode?: AuthMode;
  onSuccess?: () => void;
  redirectTo?: string;
}

export default function LoginForm({ initialMode = 'login', onSuccess, redirectTo = '/' }: LoginFormProps) {
  const navigate = useNavigate();
  const notify = useNotification();

  // Callback dopo login/register success: custom o redirect
  const handleLoginSuccess = () => {
    if (onSuccess) {
      onSuccess();
    } else {
      navigate(redirectTo);
    }
  };

  const {
    mode,
    isSubmitting,
    credentials,
    emailError,
    passwordError,
    nameError,
    confirmPasswordError,
    formError,
    handleChange,
    handleSubmit,
    switchToLogin,
    switchToRegister,
  } = useLoginViewModel(
    initialMode,
    handleLoginSuccess,
    (message) => notify.success(message),
    (message) => notify.error(message)
  );

  const isRegister = mode === 'register';

  return (
    <div className="login-box" role="region" aria-labelledby="login-title">
      <div className="login-tabs" role="tablist" aria-label="Auth tabs">
        <button
          role="tab"
          aria-selected={!isRegister}
          className={`tab ${!isRegister ? 'active' : ''}`}
          onClick={switchToLogin}
          type="button"
        >
          Accedi
        </button>
        <button
          role="tab"
          aria-selected={isRegister}
          className={`tab ${isRegister ? 'active' : ''}`}
          onClick={switchToRegister}
          type="button"
        >
          Registrati
        </button>
      </div>

      <h2 id="login-title" className="login-title">{isRegister ? 'Registrati' : 'Accedi'}</h2>

      <form
        onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleSubmit();
        }}
        noValidate
      >
        {isRegister && (
          <div className="field">
            <label htmlFor="name">Nome:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={credentials.name}
              onChange={handleChange}
              className="input"
              placeholder="Es. Mario Rossi"
              autoComplete="name"
            />
            {nameError && <p className="help is-danger">{nameError}</p>}
          </div>
        )}

        <div className="field">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            className="input"
            placeholder="Es. mario.rossi@email.it"
            autoComplete="email"
            required
          />
          {emailError && <p className="help is-danger">{emailError}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            className="input"
            placeholder={isRegister ? "Minimo 8 caratteri" : "Inserisci la tua password"}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
          />
          {passwordError && <p className="help is-danger">{passwordError}</p>}
        </div>

        {isRegister && (
          <div className="field">
            <label htmlFor="confirmPassword">Conferma Password:</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={credentials.confirmPassword}
              onChange={handleChange}
              className="input"
              placeholder="Ripeti la stessa password"
              autoComplete="new-password"
              required
            />
            {confirmPasswordError && <p className="help is-danger">{confirmPasswordError}</p>}
          </div>
        )}

        {formError && <p className="help is-danger">{formError}</p>}

        <button type="submit" className="btn-submit" disabled={isSubmitting}>
          {isSubmitting ? (isRegister ? 'Registrazione...' : 'Accesso...') : (isRegister ? 'Registrati' : 'Accedi')}
        </button>
      </form>
      <AlertNotificationContainer notifications={notify.notifications} onRemove={notify.removeNotification} />
    </div>
  );
}