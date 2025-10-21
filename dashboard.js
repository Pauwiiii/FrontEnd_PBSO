import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'

import HomePage from './pages/HomePage'; 
import StudentList from './pages/StudentList';
import AddStudent from './pages/AddStudent';

const Stack = createNativeStackNavigator(); 

export default function Dashboard() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomePage} />
                <Stack.Screen name="StudentList" component={StudentList} />
                <Stack.Screen name="AddStudent" component={AddStudent} />
            </Stack.Navigator> 
        </NavigationContainer>
    )
}