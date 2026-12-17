import { useState } from "react";
import {
  Typography,
  Box,
  TextField,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Paper,
  Alert,
  Stack,
  IconButton,
  MenuItem,
  Divider,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import type { ExpenseItem } from "./data";
import DownloadIcon from "@mui/icons-material/Download";

interface BudgetTabProps {
  monthlyIncome: number;
  setMonthlyIncome: (val: number) => void;
  expenses: ExpenseItem[];
  setExpenses: (val: ExpenseItem[]) => void;
}

export default function BudgetTab({
  monthlyIncome,
  setMonthlyIncome,
  expenses,
  setExpenses,
}: BudgetTabProps) {
  const [expTitle, setExpTitle] = useState("");
  const [expAmount, setExpAmount] = useState("");
  const [expCategory, setExpCategory] = useState("מזון וסופר");

  const handleAddExpense = () => {
    const numAmount = Number(expAmount);
    if (!expTitle.trim() || numAmount <= 0) return;
    const newExp: ExpenseItem = {
      id: Date.now().toString(),
      title: expTitle.trim(),
      amount: numAmount,
      category: expCategory,
      date: new Date().toLocaleDateString("he-IL"),
    };
    setExpenses([newExp, ...expenses]);
    setExpTitle("");
    setExpAmount("");
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };
  const handleExportCSV = () => {
    if (expenses.length === 0) return;
    const headers = ["תאריך,תיאור,קטגוריה,סכום"];
    const rows = expenses.map(
      (e) =>
        `${e.date},"${e.title.replace(/"/g, '""')}",${e.category},${e.amount}`,
    );
    const csvContent = "\uFEFF" + [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `הוצאות_${new Date().toLocaleDateString("he-IL")}.csv`;
    link.click();
  };

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const maxSpendBudget = Math.round(monthlyIncome * 0.8);
  const remainingBudget = maxSpendBudget - totalSpent;
  const spentPercent =
    maxSpendBudget > 0
      ? Math.min(100, Math.round((totalSpent / maxSpendBudget) * 100))
      : 0;
  const categoryTotals = expenses.reduce<Record<string, number>>(
    (acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    },
    {},
  );

  return (
    <Stack spacing={3}>
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
          1. חלוקת הכנסה חודשית (כלל 50/30/20)
        </Typography>
        <TextField
          label="הכנסה חודשית נטו (בש״ח)"
          type="number"
          fullWidth
          value={monthlyIncome || ""}
          onChange={(e) => setMonthlyIncome(Number(e.target.value))}
          sx={{ my: 1.5 }}
        />
        <Stack spacing={1.5}>
          <Alert severity="info">
            <strong>50% הוצאות חובה:</strong> ₪
            {Math.round(monthlyIncome * 0.5).toLocaleString()} |{" "}
            <strong>30% פנאי:</strong> ₪
            {Math.round(monthlyIncome * 0.3).toLocaleString()}
          </Alert>
          <Alert severity="success">
            <strong>20% יעד חיסכון חודשי:</strong> ₪
            {Math.round(monthlyIncome * 0.2).toLocaleString()}
          </Alert>
        </Stack>
      </Paper>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
          2. מעקב הוצאות שוטפות (מתוך ₪{maxSpendBudget.toLocaleString()}{" "}
          להוצאות)
          <Button
            size="small"
            variant="outlined"
            color="success"
            startIcon={<DownloadIcon sx={{ ml: 1 }} />}
            onClick={handleExportCSV}
            disabled={expenses.length === 0}
            sx={{ mb: 2 }}
          >
            ייצוא לאקסל (CSV)
          </Button>
          {Object.keys(categoryTotals).length > 0 && (
            <Box
              sx={{
                mb: 3,
                p: 2,
                bgcolor: "#f8fafc",
                borderRadius: 2,
                border: "1px solid #e2e8f0",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: "bold", mb: 1.5 }}
              >
                התפלגות הוצאות לפי קטגוריה:
              </Typography>
              <Stack spacing={1}>
                {Object.entries(categoryTotals).map(([cat, amount]) => {
                  const percent =
                    totalSpent > 0
                      ? Math.round((amount / totalSpent) * 100)
                      : 0;
                  return (
                    <Box key={cat}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 0.3,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: "bold" }}
                        >
                          {cat}
                        </Typography>
                        <Typography variant="caption">
                          ₪{amount.toLocaleString()} ({percent}%)
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={percent}
                        color="primary"
                        sx={{ height: 6, borderRadius: 3 }}
                      />
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          )}
        </Typography>
        <Box sx={{ mb: 2.5 }}>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
          >
            <Typography variant="body2">
              נוצל: <strong>₪{totalSpent.toLocaleString()}</strong>
            </Typography>
            <Typography
              variant="body2"
              color={remainingBudget >= 0 ? "success.main" : "error.main"}
            >
              <strong>
                {remainingBudget >= 0
                  ? `נותר: ₪${remainingBudget.toLocaleString()}`
                  : `חריגה: ₪${Math.abs(remainingBudget).toLocaleString()}`}
              </strong>
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={spentPercent}
            color={
              spentPercent > 90
                ? "error"
                : spentPercent > 70
                  ? "warning"
                  : "success"
            }
            sx={{ height: 10, borderRadius: 5 }}
          />
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ mb: 2 }}
        >
          <TextField
            size="small"
            label="תיאור ההוצאה"
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            fullWidth
          />
          <TextField
            size="small"
            label="סכום (₪)"
            type="number"
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            sx={{ width: { sm: 140 } }}
          />
          <TextField
            size="small"
            select
            label="קטגוריה"
            value={expCategory}
            onChange={(e) => setExpCategory(e.target.value)}
            sx={{ width: { sm: 180 } }}
          >
            {[
              "מזון וסופר",
              "חשבונות ודיור",
              "פנאי ושופינג",
              "תחבורה ודלק",
              "אחר",
            ].map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>
          <Button
            variant="contained"
            color="success"
            startIcon={<AddCircleIcon sx={{ ml: 1 }} />}
            onClick={handleAddExpense}
          >
            הוסף
          </Button>
        </Stack>

        <Divider sx={{ my: 1.5 }} />

        {expenses.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ py: 2 }}
          >
            טרם הוזנו הוצאות החודש.
          </Typography>
        ) : (
          <List dense>
            {expenses.map((exp) => (
              <ListItem
                key={exp.id}
                divider
                secondaryAction={
                  <IconButton
                    edge="end"
                    color="error"
                    onClick={() => handleDeleteExpense(exp.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${exp.title} — ₪${exp.amount.toLocaleString()}`}
                  secondary={`${exp.category} • ${exp.date}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </Stack>
  );
}
