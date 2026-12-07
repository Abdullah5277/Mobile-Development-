
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
} from 'react-native';

import MenuCard from '../components/MenuCard';

// Cafe menu data
const menuItems = [
  {
    id: '1',
    name: 'Chicken Burger',
    price: 180,
    details: 'Fresh chicken burger with salad',
  },
  {
    id: '2',
    name: 'Zinger Burger',
    price: 250,
    details: 'Crispy zinger with special sauce',
  },
  {
    id: '3',
    name: 'French Fries',
    price: 100,
  },
  {
    id: '4',
    name: 'Chicken Sandwich',
    price: 150,
    details: 'Fresh chicken sandwich',
  },
  {
    id: '5',
    name: 'Cold Coffee',
    price: 120,
  },
];

export default function HomeScreen() {

  // State variables for order
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  // Add selected item to order
  const handleAddToOrder = (price) => {
    setItemCount(itemCount + 1);
    setTotal(total + price);
  };

  // Clear the complete order
  const handleClear = () => {
    setItemCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Bites Cafe
      </Text>

      <Text style={styles.subtitle}>
        Delicious Food, Affordable Prices!
      </Text>

      <Text style={styles.menuCount}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items found
          </Text>
        }
      />

      <View style={styles.orderBox}>

        <Text style={styles.orderHeading}>
          Your Order
        </Text>

        <Text style={styles.orderText}>
          Items: {itemCount}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <View style={styles.button}>
          <Button
            title="Clear Order"
            onPress={handleClear}
            color="#c0392b"
          />
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
    paddingTop: 45,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },

  menuCount: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },

  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    color: 'red',
    marginTop: 30,
  },

  orderBox: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  orderHeading: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },

  orderText: {
    fontSize: 17,
    marginBottom: 5,
    color: '#333',
  },

  button: {
    marginTop: 10,
  },

});
