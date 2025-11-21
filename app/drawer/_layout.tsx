// app/drawer/_layout.tsx
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import DrawerHeader from '../../components/DrawerHeader';
import { useAuth } from '../../hooks/useAuth';

export default function DrawerLayout() {
  const { user } = useAuth();

  // Show loader if user info not yet available
  if (!user) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const isAdmin = user.role === 'ADMIN';

  return (
    <Drawer
      // Initial route dynamically based on user role
      initialRouteName={isAdmin ? 'admin/index' : 'user/index'}
      screenOptions={{
        header: () => (
          <DrawerHeader
            title={user.username || 'DairyApp'}
            subtitle={user.role || ''}
          />
        ),
      }}
    >
      {/* Admin drawer routes */}
      {isAdmin && (
        <>
          <Drawer.Screen
            name="admin/index"
            options={{ drawerLabel: 'Dashboard' }}
          />
          
          {/* Add User redirects to signup page */}
          <Drawer.Screen
            name="signup"
            options={{ drawerLabel: 'Add User' }}
          />

          <Drawer.Screen
            name="admin/manageUsers"
            options={{ drawerLabel: 'Manage Farmers' }}
          />
          <Drawer.Screen
            name="admin/reports"
            options={{ drawerLabel: 'Reports' }}
          />
        </>
      )}

      {/* User drawer routes */}
      {!isAdmin && (
        <>
          <Drawer.Screen
            name="user/index"
            options={{ drawerLabel: 'My Dashboard' }}
          />
          <Drawer.Screen
            name="user/profile"
            options={{ drawerLabel: 'My Profile' }}
          />
          <Drawer.Screen
            name="user/milkRecords"
            options={{ drawerLabel: 'Milk Records' }}
          />
        </>
      )}
    </Drawer>
  );
}
