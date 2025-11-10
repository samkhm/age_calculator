import { Stack } from "expo-router";
import "./globals.css";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack>
        <Stack.Screen
          name="index" // <-- specify the screen name
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
