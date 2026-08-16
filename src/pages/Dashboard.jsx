import { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient.get('/accounts')
      .then((response) => setAccounts(response.data))
      .catch(() => setError('No se pudieron cargar las cuentas'));
  }, []);

  return (
    <div>
      <h1>Mis cuentas</h1>
      {error && <p>{error}</p>}
      <ul>
        {accounts.map((account) => (
          <li key={account.id}>
            Cuenta — {account.balance} {account.currency}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;