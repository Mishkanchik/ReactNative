import { useState } from "react";
import { TextInput, Button, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 items-center justify-center bg-[#18122B] p-6">
      <ThemedText type="title" className="text-white">
        Реєстрація
      </ThemedText>

      <TextInput
        className="w-full bg-[#393053] text-white p-3 rounded-2xl "
        placeholder="Ім’я"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        className="w-full bg-[#393053] text-white p-3 rounded-2xl "
        placeholder="Email"
        placeholderTextColor="#aaa"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        className="w-full bg-[#393053] text-white p-3 rounded-2xl "
        placeholder="Пароль"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title="Зареєструватися"
        onPress={() => {
          console.log("Дані:", { name, email, password });
        }}
        color="#635985"
      />
    </View>
  );
}
