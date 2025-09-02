import React from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';

function Balance({ transactions }) {
  // Toplam gelir
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  // Toplam gider
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  // Bakiye
  const balance = totalIncome - totalExpense;

  return (
    <Grid container spacing={2}>
      <Grid item xs={4}>
        <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e0f7fa' }}>
          <Typography variant="subtitle1">Gelir</Typography>
          <Typography variant="h6">{totalIncome}₺</Typography>
        </Paper>
      </Grid>
      <Grid item xs={4}>
        <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#ffebee' }}>
          <Typography variant="subtitle1">Gider</Typography>
          <Typography variant="h6">{totalExpense}₺</Typography>
        </Paper>
      </Grid>
      <Grid item xs={4}>
        <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e9' }}>
          <Typography variant="subtitle1">Bakiye</Typography>
          <Typography variant="h6">{balance}₺</Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Balance;
