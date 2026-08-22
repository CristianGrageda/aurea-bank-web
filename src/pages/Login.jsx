import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Login.module.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login(email, password);
    } catch (err) {
      setError('Email o contraseña incorrectos');
    }
  };

  return (
  <div className={styles.container}>
    <div className={styles.brandPanel}>
      <div className={styles.titleContainer}>
        <h1 className={styles.mainTitle}>Aurea Bank</h1>
      </div>
      <div>
        <h3 className={styles.brandTitle}>Tu banco, sin vueltas</h3>
        <p className={styles.brandSubtitle}>Cuentas, transferencias y movimientos en un solo lugar.</p>
      </div>
    </div>
    <div className={styles.formPanel}>
      <div className={styles.formWrapper}>
        <h2 className={styles.formTitle}>Iniciar sesión</h2>
        <p className={styles.formSubtitle}>Ingresá tus credenciales para continuar</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Contraseña</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p>{error}</p>}
          <button className={styles.submitButton} type="submit">Ingresar</button>
          <div className={styles.registerLink}>
            <span>¿No tenés cuenta? </span>
            <a href="#">Registrate</a>
          </div>
        </form>
      </div>
    </div>
  </div>
);
}

export default Login;