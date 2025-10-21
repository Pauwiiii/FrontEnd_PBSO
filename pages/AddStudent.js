import {View, Text, Button, TextInput, Alert} from 'react-native'
import {useState} from 'react'
import axios from 'axios'

import styles from "../styles"

export default function AddStudent({navigation}) {

    const [formData, setFormData] = useState({
        student_id:"",
        full_name:"",
        course:"",
        year_level:"",
    })

    const handleChange = (field, value) => {
        setFormData({...formData, [field]:value});
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/studentapi/api/register/', formData);  
            Alert.alert("Success", "Registration Successful");

            if (navigation && navigation.goBack) {
                navigation.goBack();
            }
            
        } catch (error) {
            console.error("Submission Error:", error);
            const errorMessage = error.response?.data?.message || error.response?.data || "Something went wrong.";
            Alert.alert("Error", errorMessage.toString());
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.header}>ADD STUDENT</Text>

                <TextInput
                style={styles.input}
                placeholder='Student ID'
                value={formData.student_id}
                onChangeText={(text) => handleChange('student_id', text)} 
                keyboardType='numeric'/>

                <TextInput
                style={styles.input}
                placeholder='Full Name'
                value={formData.full_name}
                onChangeText={(text) => handleChange('full_name', text)} />

                <TextInput
                style={styles.input}
                placeholder='Course'
                value={formData.course}
                onChangeText={(text) => handleChange('course', text)} />

                <TextInput
                style={styles.input}
                placeholder='Year Level'
                value={formData.year_level}
                onChangeText={(text) => handleChange('year_level', text)} />

                <Button title='Submit' onPress={handleSubmit}/>
            </View>
        </View>
  );
}