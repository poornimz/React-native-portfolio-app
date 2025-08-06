
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Linking, SafeAreaView } from 'react-native';
// Correct path: up from (tabs), then up from app
import { personalInfo, aboutText } from '../../data/info'; 

const AboutScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image 
          // Correct path: up from (tabs), then up from app
          source={require('../../assets/avatar.png')} 
          style={styles.avatar} 
        /> 
        <Text style={styles.name}>{personalInfo.name}</Text>
        <Text style={styles.title}>{personalInfo.title}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonPrimary} onPress={() => Linking.openURL(personalInfo.linkedin)}>
            <Text style={styles.buttonText}>LinkedIn</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonSecondary} onPress={() => Linking.openURL(personalInfo.github)}>
            <Text style={styles.buttonText}>GitHub</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.aboutHeader}>About Me</Text>
        <Text style={styles.bio}>{aboutText}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};
// ... styles remain the same
const styles = StyleSheet.create({ safeArea: { flex: 1, backgroundColor: '#ffffff', }, container: { padding: 20, alignItems: 'center', paddingBottom: 40, }, avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20, borderWidth: 2, borderColor: '#007AFF', }, name: { fontSize: 28, fontWeight: 'bold', color: '#111', textAlign: 'center' }, title: { fontSize: 18, color: '#007AFF', marginBottom: 20, textAlign: 'center' }, buttonContainer: { flexDirection: 'row', marginBottom: 30 }, buttonPrimary: { backgroundColor: '#007AFF', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, marginHorizontal: 5 }, buttonSecondary: { backgroundColor: '#333', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, marginHorizontal: 5 }, buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }, aboutHeader: { fontSize: 22, fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: 10, color: '#111', borderBottomWidth: 2, borderBottomColor: '#f0f0f0', paddingBottom: 5, }, bio: { fontSize: 16, textAlign: 'left', color: '#333', lineHeight: 24 }, });
export default AboutScreen;