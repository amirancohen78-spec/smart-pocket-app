import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Paper,
  AppBar,
  Toolbar,
  Alert,
  Stack,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ChecklistIcon from "@mui/icons-material/Checklist";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SavingsIcon from "@mui/icons-material/Savings";
import SearchIcon from "@mui/icons-material/Search";
import {
  CATEGORIES_DATA,
  INITIAL_CHECKLIST,
  type ExpenseItem,
  type ChecklistItem,
} from "./data";
import BudgetTab from "./BudgetTab";

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("הכל");
  const [searchQuery, setSearchQuery] = useState("");

  const [monthlyIncome, setMonthlyIncome] = useState<number>(() => {
    const saved = localStorage.getItem("smart_income");
    return saved ? Number(saved) : 12000;
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem("smart_expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem("smart_checklist");
    return saved ? JSON.parse(saved) : INITIAL_CHECKLIST;
  });

  useEffect(() => {
    localStorage.setItem("smart_income", String(monthlyIncome));
  }, [monthlyIncome]);

  useEffect(() => {
    localStorage.setItem("smart_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("smart_checklist", JSON.stringify(checklist));
  }, [checklist]);

  const handleLiveSearch = (site: "chp" | "zap") => {
    if (!searchQuery.trim()) return;
    const encoded = encodeURIComponent(searchQuery.trim());
    const chpUrl = "https://chp.co.il" + encoded;
    const zapUrl = "https://zap.co.il" + encoded;
    const url = site === "chp" ? chpUrl : zapUrl;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleToggleTask = (id: number) => {
    setChecklist((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const filteredCategories =
    selectedCategory === "הכל"
      ? CATEGORIES_DATA
      : CATEGORIES_DATA.filter((item) => item.category === selectedCategory);

  const completedCount = checklist.filter((t) => t.done).length;
  const progress = Math.round((completedCount / checklist.length) * 100);

  return (
    <Box dir="rtl" sx={{ minHeight: "100vh", bgcolor: "#f4f6f8", pb: 6 }}>
      <AppBar position="static" sx={{ bgcolor: "#1b5e20" }}>
        <Toolbar>
          <SavingsIcon sx={{ ml: 1.5 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            חכם בכיס – צרכנות נבונה והתארגנות כלכלית
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Paper elevation={2} sx={{ mb: 4, borderRadius: 2 }}>
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            variant="fullWidth"
          >
            <Tab icon={<ShoppingCartIcon />} label="איפה הכי זול?" />
            <Tab icon={<AccountBalanceWalletIcon />} label="תקציב והוצאות" />
            <Tab icon={<ChecklistIcon />} label="צ'ק-ליסט לחיסכון" />
          </Tabs>
        </Paper>

        {activeTab === 0 && (
          <Box>
            <Paper
              elevation={2}
              sx={{ p: 2.5, mb: 3, borderRadius: 2, bgcolor: "#e8f5e9" }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 1 }}
              >
                חיפוש והשוואת מחיר חי למוצר:
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="הקלידו שם מוצר (לדוגמה: שמן זית, שואב אבק, טלוויזיה)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{ bgcolor: "white", borderRadius: 1 }}
                />
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<SearchIcon sx={{ ml: 1 }} />}
                  onClick={() => handleLiveSearch("chp")}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  סופר (CHP)
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<SearchIcon sx={{ ml: 1 }} />}
                  onClick={() => handleLiveSearch("zap")}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  כללי (Zap)
                </Button>
              </Stack>
            </Paper>

            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
              <Chip
                label="הכל"
                color={selectedCategory === "הכל" ? "success" : "default"}
                onClick={() => setSelectedCategory("הכל")}
                clickable
              />
              {CATEGORIES_DATA.map((item) => (
                <Chip
                  key={item.id}
                  label={item.category}
                  color={
                    selectedCategory === item.category ? "success" : "default"
                  }
                  onClick={() => setSelectedCategory(item.category)}
                  clickable
                />
              ))}
            </Stack>

            <Stack spacing={2.5}>
              {filteredCategories.map((item) => (
                <Card key={item.id} elevation={2} sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Chip
                      label={item.category}
                      size="small"
                      color="primary"
                      sx={{ mb: 1 }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {item.title}
                    </Typography>
                    <Stack
                      direction="row"
                      sx={{ flexWrap: "wrap", gap: 1, my: 1.5 }}
                    >
                      {item.cheapestPlaces.map((place, idx) => (
                        <Chip
                          key={idx}
                          label={place}
                          variant="outlined"
                          color="success"
                          size="small"
                        />
                      ))}
                    </Stack>
                    <Alert severity="info">
                      <strong>טיפ לחיסכון:</strong> {item.tip}
                    </Alert>
                  </CardContent>
                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      endIcon={<OpenInNewIcon sx={{ mr: 1 }} />}
                      href={item.compareUrl}
                      target="_blank"
                    >
                      {item.compareLabel}
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Stack>
          </Box>
        )}

        {activeTab === 1 && (
          <BudgetTab
            monthlyIncome={monthlyIncome}
            setMonthlyIncome={setMonthlyIncome}
            expenses={expenses}
            setExpenses={setExpenses}
          />
        )}

        {activeTab === 2 && (
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
              התקדמות התארגנות כלכלית: {progress}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              color="success"
              sx={{ height: 10, borderRadius: 5, mb: 2 }}
            />
            <List>
              {checklist.map((task) => (
                <ListItem key={task.id} disablePadding>
                  <ListItemButton onClick={() => handleToggleTask(task.id)}>
                    <ListItemIcon>
                      <Checkbox
                        edge="start"
                        checked={task.done}
                        color="success"
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={task.text}
                      sx={{
                        textDecoration: task.done ? "line-through" : "none",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
