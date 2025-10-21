import React from 'react'
import {View, Text, Button} from 'react-native'

import styles from '../styles';

export default function HomePage ({navigation}) { 
    return (
        <View style={styles.container}>
            <Text style={styles.header} >HOMEPAGE</Text>

            <View style={styles.buttonContainer}>
                <Button 
                title='View Students'
                onPress={() => navigation.navigate('StudentList')} 
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button 
                title='Add Student'
                onPress={() => navigation.navigate('AddStudent')} 
                />
            </View>
        </View>
    ); 
}