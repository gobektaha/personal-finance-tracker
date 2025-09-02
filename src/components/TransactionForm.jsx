import React, { useState } from 'react';
import { Box, TextField, Button, MenuItem, Select, InputLabel, FormControl } from '@mui/material';

function TransactionForm({ setTransactions }) {
  
  const [type, setType] = useState('income');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category || !amount) return;

    const newTransaction = {
      id: Date.now(),
      type,
      category,
      amount: parseFloat(amount),
      date: new Date().toLocaleDateString()
    };

    
    setTransactions(prev => [newTransaction, ...prev]);

    
    setCategory('');
    setAmount('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <FormControl fullWidth>
        <InputLabel>Tür</InputLabel>
        <Select value={type} onChange={(e) => setType(e.target.value)}>
          <MenuItem value="income">Gelir</MenuItem>
          <MenuItem value="expense">Gider</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Kategori"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        fullWidth
      />

      <TextField
        label="Miktar"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        fullWidth
      />

      <Button type="submit" variant="contained" color="primary">
        Ekle
      </Button>
    </Box>
  );
}

export default TransactionForm;
