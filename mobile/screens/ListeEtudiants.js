import React from 'react';
import {View, FlatList, Text, StyleSheet} from 'react-native';
import useEtudiants from '../hooks/useEtudiants';
import CarteEtudiant from '../components/CarteEtudiant';
import Bouton from '../components/Bouton';
import Chargement from '../components/Chargement';

const ListeEtudiants = ({navigation}) => {
  const {etudiants, loading, confirmerSuppression} = useEtudiants();

  if (loading) {
    return <Chargement />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.compteur}>
        <Text style={styles.compteurNombre}>{etudiants.length}</Text>
        <Text style={styles.compteurLabel}>INSCRITS</Text>
      </View>

      {etudiants.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.videSymbol}>--</Text>
          <Text style={styles.vide}>Aucun étudiant pour le moment</Text>
        </View>
      ) : (
        <FlatList
          data={etudiants}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{paddingHorizontal: 16, paddingBottom: 16}}
          renderItem={({item}) => (
            <CarteEtudiant
              etudiant={item}
              onPress={() =>
                navigation.navigate('DetailEtudiant', {id: item.id})
              }
              onSupprimer={() =>
                confirmerSuppression(item.id, item.nom, item.prenom)
              }
            />
          )}
        />
      )}
      <View style={styles.footer}>
        <Bouton
          titre="+ Nouveau"
          onPress={() => navigation.navigate('FormulaireEtudiant', {})}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  compteur: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 8,
  },
  compteurNombre: {
    fontSize: 42,
    fontWeight: '900',
    color: '#e85d4a',
  },
  compteurLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6b6453',
    letterSpacing: 3,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videSymbol: {
    fontSize: 40,
    color: '#3a3a5e',
    fontWeight: '900',
    marginBottom: 8,
  },
  vide: {
    fontSize: 14,
    color: '#6b6453',
    letterSpacing: 0.5,
  },
  footer: {
    padding: 16,
    borderTopWidth: 2,
    borderTopColor: '#2a2a4e',
  },
});

export default ListeEtudiants;
