import {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import {getEtudiant, supprimerEtudiant} from '../api';

// Hook pour gérer le détail d'un étudiant
const useEtudiant = (id) => {
  const [etudiant, setEtudiant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    charger();
  }, []);

  const charger = async () => {
    try {
      const data = await getEtudiant(id);
      setEtudiant(data);
    } catch (error) {
      console.log('Erreur:', error);
      Alert.alert('Erreur', 'Impossible de charger les détails');
    } finally {
      setLoading(false);
    }
  };

  const supprimer = async (onSuccess) => {
    try {
      await supprimerEtudiant(id);
      onSuccess();
    } catch (error) {
      console.log('Erreur suppression:', error);
      Alert.alert('Erreur', 'Impossible de supprimer cet étudiant');
    }
  };

  const confirmerSuppression = (onSuccess) => {
    if (!etudiant) return;
    Alert.alert(
      'Confirmer la suppression',
      `Voulez-vous vraiment supprimer ${etudiant.prenom} ${etudiant.nom} ?`,
      [
        {text: 'Annuler', style: 'cancel'},
        {text: 'Supprimer', style: 'destructive', onPress: () => supprimer(onSuccess)},
      ],
    );
  };

  return {etudiant, loading, confirmerSuppression};
};

export default useEtudiant;
