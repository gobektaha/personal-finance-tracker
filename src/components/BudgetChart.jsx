import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

function BudgetChart({ transactions }) {
  // Toplam gelir ve gider
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  // Gider yüzdesi
  const expensePercent = totalIncome === 0 ? 0 : (totalExpense / totalIncome) * 100;

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="subtitle1" gutterBottom>
        Bütçe Durumu
      </Typography>
      <LinearProgress
        variant="determinate"
        value={expensePercent > 100 ? 100 : expensePercent}
        sx={{
          height: 15,
          borderRadius: 5,
          bgcolor: '#e0e0e0',
          '& .MuiLinearProgress-bar': {
            bgcolor: expensePercent > 100 ? '#d32f2f' : '#1976d2',
          },
        }}
      />
      <Typography variant="body2" sx={{ mt: 1 }}>
        Gider: {totalExpense}₺ / Gelir: {totalIncome}₺ ({expensePercent.toFixed(1)}%)
      </Typography>
    </Box>
  );
}

export default BudgetChart;
