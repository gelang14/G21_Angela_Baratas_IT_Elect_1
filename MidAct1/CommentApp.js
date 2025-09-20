
import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from "react-native";


export default function CommentApp() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState(null);

  const addComment = () => {
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      { id: Date.now().toString(), text: newComment, likes: 0, replies: [] },
    ]);
    setNewComment("");
  };

  const likeComment = (id) => {
    setComments(
      comments.map((c) =>
        c.id === id ? { ...c, likes: c.likes + 1 } : c
      )
    );
  };

  const addReply = (id) => {
    if (!replyText.trim()) return;
    setComments(
      comments.map((c) =>
        c.id === id
          ? { ...c, replies: [...c.replies, { id: Date.now().toString(), text: replyText }] }
          : c
      )
    );
    setReplyText("");
    setActiveReplyId(null);
  };

  const renderComment = ({ item }) => (
    <View style={{ marginBottom: 12, padding: 8, backgroundColor: '#eee', borderRadius: 6 }}>
      <Text>{item.text}</Text>
      <View style={{ flexDirection: 'row', marginTop: 4 }}>
        <TouchableOpacity onPress={() => likeComment(item.id)}>
          <Text style={{ marginRight: 16 }}>👍 {item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveReplyId(item.id)}>
          <Text>💬 Reply</Text>
        </TouchableOpacity>
      </View>
      {activeReplyId === item.id && (
        <View style={{ flexDirection: 'row', marginTop: 4 }}>
          <TextInput
            style={{ flex: 1, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, padding: 4, marginRight: 4, backgroundColor: '#fff' }}
            placeholder="Write a reply..."
            value={replyText}
            onChangeText={setReplyText}
          />
          <Button title="Send" onPress={() => addReply(item.id)} />
        </View>
      )}
      {item.replies.length > 0 && (
        <View style={{ marginTop: 4, paddingLeft: 10 }}>
          {item.replies.map((r) => (
            <Text key={r.id} style={{ fontSize: 13, color: '#555' }}>↳ {r.text}</Text>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 12, backgroundColor: '#fafafa' }}>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={renderComment}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No comments yet.</Text>}
      />
      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <TextInput
          style={{ flex: 1, borderWidth: 1, borderColor: '#aaa', borderRadius: 20, paddingHorizontal: 12, backgroundColor: '#fff', marginRight: 6 }}
          placeholder="Write a comment..."
          value={newComment}
          onChangeText={setNewComment}
        />
        <Button title="Post" onPress={addComment} />
      </View>
    </View>
  );
}




