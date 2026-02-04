import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text} from 'react-native';

import {AuthProvider, useAuthContext} from './contexts/AuthContext';
import Chargement from './components/Chargement';

import Connexion from './screens/Connexion';
import Inscription from './screens/Inscription';
import ListeEtudiants from './screens/ListeEtudiants';
import DetailEtudiant from './screens/DetailEtudiant';
import FormulaireEtudiant from './screens/FormulaireEtudiant';
import Profil from './screens/Profil';

const AuthStack = createNativeStackNavigator();
const EtudiantsStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const stackScreenOptions = {
  headerStyle: {backgroundColor: '#1a1a2e'},
  headerTintColor: '#f0ead6',
  headerTitleStyle: {fontWeight: '900' as const, fontSize: 18, letterSpacing: 1},
  headerShadowVisible: false,
  animation: 'slide_from_right' as const,
  contentStyle: {backgroundColor: '#1a1a2e'},
};

function EtudiantsNavigator() {
  return (
    <EtudiantsStack.Navigator screenOptions={stackScreenOptions}>
      <EtudiantsStack.Screen
        name="ListeEtudiants"
        component={ListeEtudiants}
        options={{title: 'STUDS.'}}
      />
      <EtudiantsStack.Screen
        name="DetailEtudiant"
        component={DetailEtudiant}
        options={{title: 'PROFIL'}}
      />
      <EtudiantsStack.Screen
        name="FormulaireEtudiant"
        component={FormulaireEtudiant}
        options={({route}) => ({
          title: route.params?.etudiant ? 'MODIFIER' : 'NOUVEAU',
        })}
      />
    </EtudiantsStack.Navigator>
  );
}

function Navigation() {
  const {user, loading} = useAuthContext();

  if (loading) {
    return <Chargement />;
  }

  return (
    <NavigationContainer
      theme={{dark: true, colors: {background: '#1a1a2e', card: '#1a1a2e', text: '#f0ead6', border: '#2a2a4e', primary: '#e85d4a', notification: '#e85d4a'}, fonts: {regular: {fontFamily: 'System', fontWeight: '400'}, medium: {fontFamily: 'System', fontWeight: '500'}, bold: {fontFamily: 'System', fontWeight: '700'}, heavy: {fontFamily: 'System', fontWeight: '900'}}}}>
      {user ? (
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#1a1a2e',
              borderTopWidth: 2,
              borderTopColor: '#2a2a4e',
              paddingTop: 6,
              paddingBottom: 8,
              height: 60,
            },
            tabBarActiveTintColor: '#e85d4a',
            tabBarInactiveTintColor: '#6b6453',
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '900',
              letterSpacing: 1,
            },
          }}>
          <Tab.Screen
            name="EtudiantsTab"
            component={EtudiantsNavigator}
            options={{
              title: 'ÉTUDIANTS',
              tabBarIcon: ({color}) => (
                <Text style={{color, fontSize: 20, fontWeight: '900'}}>E</Text>
              ),
            }}
          />
          <Tab.Screen
            name="ProfilTab"
            component={Profil}
            options={{
              title: 'PROFIL',
              headerShown: true,
              headerStyle: {backgroundColor: '#1a1a2e'},
              headerTintColor: '#f0ead6',
              headerTitleStyle: {fontWeight: '900', fontSize: 18, letterSpacing: 1},
              headerShadowVisible: false,
              tabBarIcon: ({color}) => (
                <Text style={{color, fontSize: 20, fontWeight: '900'}}>P</Text>
              ),
            }}
          />
        </Tab.Navigator>
      ) : (
        <AuthStack.Navigator screenOptions={{headerShown: false}}>
          <AuthStack.Screen name="Connexion" component={Connexion} />
          <AuthStack.Screen name="Inscription" component={Inscription} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}

function App() {
  return (
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
}

export default App;
