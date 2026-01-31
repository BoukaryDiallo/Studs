import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const OPTIONS = ['Masculin', 'Feminin'];
const LABELS = {Masculin: 'MASCULIN', Feminin: 'FEMININ'};

const SelecteurSexe = ({value, onChange}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>SEXE</Text>
      <View style={styles.options}>
        {OPTIONS.map(option => (
          <TouchableOpacity
            key={option}
            style={[styles.option, value === option && styles.optionActive]}
            onPress={() => onChange(option)}
            activeOpacity={0.8}>
            <Text
              style={[
                styles.optionText,
                value === option && styles.optionTextActive,
              ]}>
              {LABELS[option]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
  },
  label: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1a1a2e',
    letterSpacing: 2,
    marginBottom: 8,
  },
  options: {
    flexDirection: 'row',
    gap: 12,
  },
  option: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#1a1a2e',
    backgroundColor: '#f0ead6',
    alignItems: 'center',
  },
  optionActive: {
    backgroundColor: '#1a1a2e',
  },
  optionText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1a1a2e',
    letterSpacing: 1.5,
  },
  optionTextActive: {
    color: '#f0ead6',
  },
});

export default SelecteurSexe;
