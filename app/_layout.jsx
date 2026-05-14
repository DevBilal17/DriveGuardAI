import React from "react";
import { Stack } from "expo-router";
import { UserProvider } from "../context/UserContext";
import { AlertProvider } from "../context/AlertContext";

const Layout = () => {
  return (
    <AlertProvider>
    <UserProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </UserProvider>
    </AlertProvider>
  );
};

export default Layout;
