
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

const MenuCard = ({ name, price, details, onPress }) => {

  return (

    <Pressable onPress={onPress}>

      <View style={styles.card}>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

        <Text style={styles.tapText}>
          Tap to add to order
        </Text>

      </View>

    </Pressable>

  );
};

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2c3e50',
  },

  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 5,
  },

  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },

  tapText: {
    fontSize: 12,
    color: '#2980b9',
    marginTop: 8,
  },

});

export default MenuCard;
