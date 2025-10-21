import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // General container
  container: {
    flex: 1,
    backgroundColor: "#E7EFC7", // light green background
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  // Card style (for AddStudent + StudentList items)
  card: {
    backgroundColor: "#AEC8A4", // soft green card
    width: "100%",
    borderRadius: 15,
    padding: 20,
    marginVertical: 10,
    shadowColor: "#3B3B1A",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },

  // Header title
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#3B3B1A", // deep olive green text
    marginBottom: 20,
    textAlign: "center",
    letterSpacing: 1,
  },

  // Input boxes
  input: {
    borderWidth: 1.5,
    borderColor: "#8A784E", // warm brownish border
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#3B3B1A",
  },

  // Text in Student List
  textListUSer: {
    fontSize: 16,
    color: "#3B3B1A",
    marginBottom: 5,
  },

  // Button container for homepage layout
  buttonContainer: {
    width: "80%",
    marginVertical: 10,
    color: "#fff", 
    borderRadius: 10,
    width: '40%',
  },

  // Optional — if you add custom Text buttons later
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

});

export default styles;
