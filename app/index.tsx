import { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Animated, ImageBackground } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

import BgImage from "../myimages/bg.jpeg"; // replace with your image path

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [today, setToday] = useState("");
  const [age, setAge] = useState(null);
  const [error, setError] = useState("");
  const [showDobPicker, setShowDobPicker] = useState(false);
  const [showTodayPicker, setShowTodayPicker] = useState(false);

  const [fadeAnim] = useState(new Animated.Value(0));

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const calculateAge = () => {
    setError("");

    if (!dob || !today) {
      setError("Please select both dates.");
      return;
    }

    const birthDate = new Date(dob);
    const currentDate = new Date(today);

    if (birthDate > currentDate) {
      setError("Date of Birth cannot be after Today's date.");
      return;
    }

    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    let hours = currentDate.getHours() - birthDate.getHours();
    let minutes = currentDate.getMinutes() - birthDate.getMinutes();

    if (minutes < 0) {
      hours -= 1;
      minutes += 60;
    }

    if (hours < 0) {
      days -= 1;
      hours += 24;
    }

    if (days < 0) {
      months -= 1;
      const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
      days += lastMonth;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setAge({ years, months, days, hours, minutes });
    fadeIn();
  };

  const clearAll = () => {
    setDob("");
    setToday("");
    setAge(null);
    setError("");
  };

  return (
    <ImageBackground
      source={BgImage}
      resizeMode="cover"
      className="flex-1"
    >
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-3xl text-green-100 font-extrabold mb-6">
          Age Calculator
        </Text>

        <View className="w-full bg-white/80 p-5 rounded-2xl shadow-md">
          {/* DOB Picker */}
          <Text className="text-gray-700 mb-1 font-semibold">Date of Birth</Text>
          <TouchableOpacity onPress={() => setShowDobPicker(true)}>
            <TextInput
              className="bg-gray-200 p-3 rounded-xl"
              value={dob}
              editable={false}
              placeholder="YYYY-MM-DD"
            />
          </TouchableOpacity>
          {showDobPicker && (
            <DateTimePicker
              mode="date"
              value={dob ? new Date(dob) : new Date()}
              maximumDate={today ? new Date(today) : new Date()}
              onChange={(event, date) => {
                setShowDobPicker(false);
                if (date) setDob(date.toISOString().split("T")[0]);
              }}
            />
          )}

          {/* Today Picker */}
          <Text className="text-gray-700 mt-4 mb-1 font-semibold">Today's Date</Text>
          <TouchableOpacity onPress={() => setShowTodayPicker(true)}>
            <TextInput
              className="bg-gray-200 p-3 rounded-xl"
              value={today}
              editable={false}
              placeholder="YYYY-MM-DD"
            />
          </TouchableOpacity>
          {showTodayPicker && (
            <DateTimePicker
              mode="date"
              value={today ? new Date(today) : new Date()}
              minimumDate={dob ? new Date(dob) : undefined}
              maximumDate={new Date()}
              onChange={(event, date) => {
                setShowTodayPicker(false);
                if (date) setToday(date.toISOString().split("T")[0]);
              }}
            />
          )}

          {/* Error Message */}
          {error && <Text className="text-red-600 mt-2 font-semibold">{error}</Text>}

          {/* Buttons */}
          <TouchableOpacity
            onPress={calculateAge}
            className="bg-green-600 p-3 rounded-xl w-full items-center mt-4"
          >
            <Text className="text-white font-bold text-lg">Calculate</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={clearAll}
            className="bg-gray-700 p-3 rounded-xl w-full items-center mt-2"
          >
            <Text className="text-white font-bold text-lg">Clear</Text>
          </TouchableOpacity>
        </View>

        {/* Fade-in Age Result */}
        {age && (
          <Animated.View style={{ opacity: fadeAnim }} className="mt-6 items-center">
            <Text className="text-xl font-semibold text-green-100">🎉 Your Age:</Text>
            <Text className="text-2xl font-bold text-green-100">{age.years} Years</Text>
            <Text className="text-lg font-medium text-green-100">
              {age.months} Months, {age.days} Days
            </Text>
           
          </Animated.View>
        )}
      </View>
    </ImageBackground>
  );
}
