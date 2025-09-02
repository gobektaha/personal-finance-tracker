import React, { useState, useEffect } from 'react';
import { Container, Typography, Box } from '@mui/material';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Balance from './components/Balance';
import BudgetChart from './components/BudgetChart';

function App() {
  
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem('transactions')) || []
  );

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Kişisel Finans Takip Uygulaması
      </Typography>

      <Balance transactions={transactions} />
      <BudgetChart transactions={transactions} />

      <Box sx={{ mt: 4 }}>
        <TransactionForm setTransactions={setTransactions} />
      </Box>

      <Box sx={{ mt: 4 }}>
        <TransactionList transactions={transactions} setTransactions={setTransactions} />
      </Box>
    </Container>
  );
}

export default App;
