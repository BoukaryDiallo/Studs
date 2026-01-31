import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import useEtudiant from '../hooks/useEtudiant';
import LigneInfo from '../components/LigneInfo';
import Bouton from '../components/Bouton';
import Chargement from '../components/Chargement';

const DetailEtudiant = ({route, navigation}) => {
  const {id} = route.params;
  const {etudiant, loading, confirmerSuppression} = useEtudiant(id);

  if (loading) {
    return <Chargement />;
  }

  if (!etudiant) {
    return (
      <View style={styles.center}>
        <Text style={styles.nonTrouve}>Étudiant non trouvé</Text>
      </View>
    );
  }

  const dateCreation = new Date(etudiant.created_at).toLocaleDateString(
    'fr-FR',
    {year: 'numeric', month: 'long', day: 'numeric'},
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.initiales}>
          {etudiant.prenom[0]}{etudiant.nom[0]}
        </Text>
        <Text style={styles.nomComplet}>
          {etudiant.prenom} {etudiant.nom}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {etudiant.sexe === 'Masculin' ? 'M' : 'F'}
          </Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <LigneInfo label="Âge" valeur={`${etudiant.age} ans`} />
        <LigneInfo label="Téléphone" valeur={etudiant.telephone} />
        <LigneInfo label="Inscription" valeur={dateCreation} />
      </View>

      <View style={styles.buttons}>
        <Bouton
          titre="Modifier"
          couleur="succes"
          onPress={() =>
            navigation.navigate('FormulaireEtudiant', {etudiant})
          }
          style={{flex: 1}}
        />
        <Bouton
          titre="Supprimer"
          couleur="danger"
          onPress={() => confirmerSuppression(() => navigation.goBack())}
          style={{flex: 1}}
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  nonTrouve: {
    color: '#6b6453',
    fontSize: 14,
  },
  header: {
    backgroundColor: '#f0ead6',
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#1a1a2e',
  },
  initiales: {
    fontSize: 36,
    fontWeight: '900',
    color: '#e85d4a',
    letterSpacing: 4,
    marginBottom: 8,
  },
  nomComplet: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1a1a2e',
  },
  badge: {
    marginTop: 10,
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 2,
  },
  badgeText: {
    color: '#f0ead6',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  infoSection: {
    backgroundColor: '#f0ead6',
    margin: 16,
    borderRadius: 4,
    padding: 16,
    borderWidth: 2,
    borderColor: '#1a1a2e',
  },
  buttons: {
    flexDirection: 'row',
    marginHorizontal: 16,
    gap: 12,
  },
});

export default DetailEtudiant;
