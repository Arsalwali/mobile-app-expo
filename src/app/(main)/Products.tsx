
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setProducts,
  setLoading,
} from '../../core/slices/productSlice';

import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  TextInput,
} from 'react-native';

export default function Products() {
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  const { products, loading } = useSelector((state: any) => state.product);

  const dispatch = useDispatch();

  useEffect(() => {
    if (products.length === 0) {
      getProducts();
    }
  }, [])

  // Fetch products from API
  const getProducts = async () => {
    try {
      dispatch(setLoading(true));
      const response = await fetch('https://dummyjson.com/products/category/groceries');

      const data = await response.json();

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      dispatch(setProducts(data.products));

    } catch (error) {
      console.log(error);
    } finally {
      dispatch(setLoading(false));
      setRefreshing(false);
    }
  };

  const handleSearch = () => {
    const search = searchText.trim().toLowerCase();

    if (search === '') {
      setFilteredProducts([]);
      return;
    }

    const filtered = products.filter((item: any) =>
      item.title.toLowerCase().includes(search)
    );

    setFilteredProducts(filtered);
  };

  const clearSearch = () => {
    setSearchText('');
    setFilteredProducts([]);
  };

  const refreshControl = () => {
    return (
      <RefreshControl refreshing={refreshing} onRefresh={getProducts} />
    )
  }

  // Show each product
  const renderProduct = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.thumbnail }} style={styles.image} />
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
      </View>
    );
  };

  // Show loading indicator
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Products</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />

        {searchText.length > 0 && (
          <TouchableOpacity onPress={clearSearch}>
            <Text style={styles.clearButton}>✕</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
        >
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>

      </View>

      <FlatList
        data={searchText.trim() ? filteredProducts : products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        ListEmptyComponent={
          <Text>No products found.</Text>
        }
        refreshControl={refreshControl()}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5',
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  card: {
    flex: 1,
    backgroundColor: 'white',
    margin: 5,
    padding: 10,
    borderRadius: 10,
  },

  image: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },

  rating: {
    fontSize: 13,
    marginTop: 5,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },

  searchButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },

  searchButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  clearButton: {
    fontSize: 18,
    color: '#888',
    paddingHorizontal: 10,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#777',
  },

});
