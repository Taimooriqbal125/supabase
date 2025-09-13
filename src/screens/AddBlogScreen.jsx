import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addBlog, resetAddBlogState } from "../features/AddBlogSlice";

const AddBlogScreen = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.addBlog);

  const handleAddBlog = () => {
    if (!title || !content) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    // ✅ only send title & content
    dispatch(addBlog({ title, content }));
  };

  useEffect(() => {
    if (success) {
      Alert.alert("Success", "Blog added successfully!");
      setTitle("");
      setContent("");
      dispatch(resetAddBlogState());
    }
  }, [success]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add a Blog</Text>

      <TextInput
        placeholder="Blog Title"
        value={title}
        placeholderTextColor="grey"
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Blog Content"
        value={content}
        onChangeText={setContent}
        placeholderTextColor="grey"
        multiline
        style={[styles.input, { height: 100 }]}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Add Blog" onPress={handleAddBlog} />
      )}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  error: { color: "red", marginTop: 10 },
});

export default AddBlogScreen;
