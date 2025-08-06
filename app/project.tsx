
import React from 'react';
import { SectionList, Text, StyleSheet, View, TouchableOpacity, Linking, SafeAreaView } from 'react-native';
// Correct path: up from app
import { softwareProjects, coreEngineeringProjects } from '../data/info'; 

const projectSections = [
  { title: 'Software & Machine Learning', data: softwareProjects },
  { title: 'Core Engineering & Hardware', data: coreEngineeringProjects },
];

const ProjectItem = ({ item }: {item: any}) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{item.title}</Text>
    <Text style={styles.cardDescription}>{item.description}</Text>
    <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
      <Text style={styles.viewLink}>View Project &rarr;</Text>
    </TouchableOpacity>
  </View>
);

const ProjectsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <SectionList
        sections={projectSections}
        keyExtractor={(item, index) => item.title + index}
        renderItem={({ item }) => <ProjectItem item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};
// ... styles remain the same
const styles = StyleSheet.create({ safeArea: { flex: 1, backgroundColor: '#f5f5f5', }, listContainer: { paddingBottom: 20, }, header: { fontSize: 22, fontWeight: 'bold', color: '#111', backgroundColor: '#e9ecef', paddingVertical: 10, paddingHorizontal: 15, marginTop: 10, }, card: { backgroundColor: 'white', padding: 15, marginHorizontal: 15, marginVertical: 8, borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, }, cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 }, cardDescription: { color: '#555', marginBottom: 15, lineHeight: 22, }, viewLink: { color: '#007AFF', fontWeight: 'bold', fontSize: 16, }, });
export default ProjectsScreen;