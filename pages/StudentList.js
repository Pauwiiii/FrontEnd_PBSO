import {View, Text, FlatList} from 'react-native';
import axios from 'axios';
import { useState, useEffect } from 'react';

import styles from '../styles';

export default function StudentList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/studentapi/api/register/')
        .then(res => {
            setUsers(res.data);
        })
        .catch((err) => {
            console.error(err);
        })
    }, []
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>STUDENT LIST</Text>
            <FlatList 
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <View style={styles.card}>
                        <Text style={styles.textListUSer}>Student ID: {item.student_id}</Text>
                        <Text style={styles.textListUSer}>Full Name: {item.full_name}</Text>
                        <Text style={styles.textListUSer}>Course: {item.course}</Text>
                        <Text style={styles.textListUSer}>Year Level: {item.year_level}</Text>
                    </View>
                )}/>
        </View>
    );
}