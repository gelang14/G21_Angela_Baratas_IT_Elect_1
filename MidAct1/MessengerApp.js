
import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";


export default function MessengerApp() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), text: newMessage }]);
    setNewMessage("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5', padding: 10 }}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: '#d1e7ff', padding: 10, borderRadius: 10, marginVertical: 5, alignSelf: 'flex-start', maxWidth: '80%' }}>
            <Text style={{ fontSize: 16 }}>{item.text}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No messages yet.</Text>}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, borderTopWidth: 1, borderTopColor: '#ccc', paddingTop: 5 }}>
        <TextInput
          style={{ flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, paddingHorizontal: 15, marginRight: 10, backgroundColor: 'white' }}
          placeholder="Type a message..."
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

