import "./global.css"
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import MainPage from "./pages/MainPage";
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './pages/ShoppingCart';
import UserProfile from './pages/UserProfile';

 
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Tab.Navigator 
        screenOptions={{
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: '#9ca3af',
            tabBarStyle:{
              backgroundColor:'#fff',
              borderTopWidth: 1 ,
              borderTopColor: '#e5e7eb'
            },
          }}>
            <Tab.Screen name="MainPage" options={{ title: 'MainPage',headerShown:false,tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}>icons</span>
            )}}>
          {() => (
        <Stack.Navigator
          screenOptions={{
            headerStyle: { 
              backgroundColor: '#3b82f6' ,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}>
          <Stack.Screen name="MainPage" component={MainPage}/>
          <Stack.Screen name="Detail" component={ProductDetail}/>
        </Stack.Navigator>
      )}
        </Tab.Screen>
        <Tab.Screen name="ShoppingCart" component={ShoppingCart} options={{ title: ' ShoppingCart',headerTitle:'ShoppingCart',tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}>cart</span>
            ),
            
            }}/>

            <Tab.Screen name="UserProfile" component={UserProfile} options={{ title: 'UserProfile',headerTitle:'UserProfile',tabBarIcon:({ color,size}) => (
              <span style={{fontSize:size ,color}}>profile</span>
            ),
           
            }}/>
        </Tab.Navigator>
        </NavigationContainer>  
  );
}