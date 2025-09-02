import React from 'react';
import { Box, Typography, IconButton, List, ListItem, ListItemText, ListItemSecondaryAction } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function TransactionList({ transactions, setTransactions }) {

  const handleDelete = (id) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        İşlem Listesi
      </Typography>

      <List>
        {transactions.map((t) => (
          <ListItem key={t.id} sx={{ bgcolor: t.type === 'income' ? '#e0f7fa' : '#ffebee', mb: 1, borderRadius: 1 }}>
            <ListItemText
              primary={`${t.category} - ${t.amount}₺`}
              secondary={`${t.type === 'income' ? 'Gelir' : 'Gider'} • ${t.date}`}
            />
            <ListItemSecondaryAction>
              <IconButton edge="end" onClick={() => handleDelete(t.id)}>
                <DeleteIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default TransactionList;
