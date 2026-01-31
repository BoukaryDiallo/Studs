import {useState, useCallback} from 'react';
import {Alert} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {getEtudiants, supprimerEtudiant} from '../api';

// Hook pour gérer la liste des étudiants
const useEtudiants = () => {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Recharger à chaque focus sur l'écran
  useFocusEffect(
    useCallback(() => {
      charger();
    }, []),
  );

  const charger = async () => {
    try {
      setLoading(true);
      const data = await getEtudiants();
      setEtudiants(data);
    } catch (error) {
      console.log('Erreur chargement:', error);
      Alert.alert('Erreur', 'Impossible de charger les étudiants');
    } finally {
      setLoading(false);
    }
  };

  const supprimer = async id => {
    try {
      await supprimerEtudiant(id);
      charger();
    } catch (error) {
      console.log('Erreur suppression:', error);
      Alert.alert('Erreur', 'Impossible de supprimer cet étudiant');
    }
  };

  const confirmerSuppression = (id, nom, prenom) => {
    Alert.alert(
      'Confirmer la suppression',
      `Voulez-vous vraiment supprimer ${prenom} ${nom} ?`,
      [
        {text: 'Annuler', style: 'cancel'},
        {text: 'Supprimer', style: 'destructive', onPress: () => supprimer(id)},
      ],
    );
  };

  return {etudiants, loading, confirmerSuppression};
};

export default useEtudiants;
