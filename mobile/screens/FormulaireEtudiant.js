import React, {useState} from 'react';
import {View, ScrollView, Alert, StyleSheet} from 'react-native';
import {ajouterEtudiant, modifierEtudiant} from '../api';
import ChampTexte from '../components/ChampTexte';
import SelecteurSexe from '../components/SelecteurSexe';
import Bouton from '../components/Bouton';

const FormulaireEtudiant = ({route, navigation}) => {
  const etudiantExistant = route.params?.etudiant;
  const isModification = !!etudiantExistant;

  const [nom, setNom] = useState(etudiantExistant?.nom || '');
  const [prenom, setPrenom] = useState(etudiantExistant?.prenom || '');
  const [age, setAge] = useState(etudiantExistant?.age?.toString() || '');
  const [telephone, setTelephone] = useState(etudiantExistant?.telephone || '');
  const [sexe, setSexe] = useState(etudiantExistant?.sexe || 'Masculin');

  const handleSubmit = async () => {
    if (!nom.trim() || !prenom.trim()) {
      Alert.alert('Attention', 'Le nom et le prénom sont obligatoires');
      return;
    }

    const etudiant = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      age: age ? parseInt(age) : null,
      telephone: telephone.trim(),
      sexe,
    };

    try {
      if (isModification) {
        await modifierEtudiant(etudiantExistant.id, etudiant);
        Alert.alert('Succès', 'Étudiant modifié avec succès');
      } else {
        await ajouterEtudiant(etudiant);
        Alert.alert('Succès', 'Étudiant ajouté avec succès');
      }
      navigation.goBack();
    } catch (error) {
      console.log('Erreur:', error);
      Alert.alert('Erreur', "Une erreur s'est produite");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <ChampTexte
          label="Nom *"
          value={nom}
          onChangeText={setNom}
          placeholder="Entrer le nom"
        />
        <ChampTexte
          label="Prénom *"
          value={prenom}
          onChangeText={setPrenom}
          placeholder="Entrer le prénom"
        />
        <ChampTexte
          label="Âge"
          value={age}
          onChangeText={setAge}
          placeholder="Entrer l'âge"
          keyboardType="numeric"
        />
        <ChampTexte
          label="Téléphone"
          value={telephone}
          onChangeText={setTelephone}
          placeholder="Entrer le numéro"
          keyboardType="phone-pad"
        />
        <SelecteurSexe value={sexe} onChange={setSexe} />
        <Bouton
          titre={isModification ? 'Enregistrer' : 'Ajouter'}
          onPress={handleSubmit}
          style={{marginTop: 32}}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  form: {
    margin: 16,
    backgroundColor: '#f0ead6',
    borderWidth: 2,
    borderColor: '#1a1a2e',
    borderRadius: 4,
    padding: 20,
  },
});

export default FormulaireEtudiant;
