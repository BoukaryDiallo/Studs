import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import ListeEtudiants from './screens/ListeEtudiants';
import DetailEtudiant from './screens/DetailEtudiant';
import FormulaireEtudiant from './screens/FormulaireEtudiant';

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: {backgroundColor: '#1a1a2e'},
  headerTintColor: '#f0ead6',
  headerTitleStyle: {fontWeight: '900' as const, fontSize: 18, letterSpacing: 1},
  headerShadowVisible: false,
  animation: 'slide_from_right' as const,
  contentStyle: {backgroundColor: '#1a1a2e'},
};

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={screenOptions}>
        <Stack.Screen
          name="ListeEtudiants"
          component={ListeEtudiants}
          options={{title: 'STUDS.'}}
        />
        <Stack.Screen
          name="DetailEtudiant"
          component={DetailEtudiant}
          options={{title: 'PROFIL'}}
        />
        <Stack.Screen
          name="FormulaireEtudiant"
          component={FormulaireEtudiant}
          options={({route}) => ({
            title: route.params?.etudiant ? 'MODIFIER' : 'NOUVEAU',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
