import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface SearchBarProps {
  onSearch: (keyword: string, city: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Keyword"
        value={keyword}
        onChangeText={setKeyword}
      />
      <TextInput
        style={styles.input}
        placeholder="City"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Search" onPress={() => onSearch(keyword, city)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});

export default SearchBar;