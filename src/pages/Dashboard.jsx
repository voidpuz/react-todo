import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import {
  AttachMoney,
  ShoppingCart,
  People,
  Inventory,
} from '@mui/icons-material';
import StatCard from '../components/Dashboard/StatCard';
import SalesChart from '../components/Dashboard/SalesChart';
import RevenueChart from '../components/Dashboard/RevenueChart';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import {
  dashboardStats,
  salesData,
  revenueByCategory,
  recentTransactions,
} from '../data/mockData';

const Dashboard = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
        Dashboard Overview
      </Typography>
      
      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Revenue"
            value={dashboardStats.totalRevenue}
            growth={dashboardStats.revenueGrowth}
            icon={<AttachMoney />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Orders"
            value={dashboardStats.totalOrders}
            growth={dashboardStats.ordersGrowth}
            icon={<ShoppingCart />}
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={dashboardStats.totalUsers}
            growth={dashboardStats.usersGrowth}
            icon={<People />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Products"
            value={dashboardStats.totalProducts}
            growth={dashboardStats.productsGrowth}
            icon={<Inventory />}
            color="secondary"
          />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={8}>
          <SalesChart data={salesData} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <RevenueChart data={revenueByCategory} />
        </Grid>
      </Grid>

      {/* Recent Transactions */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <RecentTransactions transactions={recentTransactions} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
