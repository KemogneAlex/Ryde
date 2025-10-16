import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';

import { icons } from '@/constants';
import { useFetch } from '@/lib/fetch';
import { calculateDriverTimes, calculateRegion, generateMarkersFromData } from '@/lib/map';
import { useDriverStore, useLocationStore } from '@/store';
import { Driver, MarkerData } from '@/types/type';

const directionsAPI = process.env.EXPO_PUBLIC_GOOGLE_API_KEY;

const Map = () => {
  const { userLongitude, userLatitude, destinationLatitude, destinationLongitude } =
    useLocationStore();
  const { selectedDriver, setDrivers } = useDriverStore();

  const { data: drivers } = useFetch<Driver[]>(
    `${process.env.EXPO_PUBLIC_API_URL}/api/driver`,
  );
  const [markers, setMarkers] = useState<MarkerData[]>([]);

  // Région affichée par défaut
  const region = calculateRegion({
    userLatitude,
    userLongitude,
    destinationLatitude,
    destinationLongitude,
  });

  // Génération des markers
  useEffect(() => {
    if (Array.isArray(drivers) && userLatitude && userLongitude) {
      const newMarkers = generateMarkersFromData({
        data: drivers,
        userLatitude,
        userLongitude,
      });
      setMarkers(newMarkers);
    }
  }, [drivers, userLatitude, userLongitude]);

  // Calcul des temps des conducteurs
  useEffect(() => {
    if (markers.length > 0 && destinationLatitude && destinationLongitude) {
      calculateDriverTimes({
        markers,
        userLatitude,
        userLongitude,
        destinationLatitude,
        destinationLongitude,
      }).then(drivers => setDrivers(drivers as MarkerData[]));
    }
  }, [markers, destinationLatitude, destinationLongitude]);

  // Vérifications de sécurité avant l'affichage de la carte
  if (!userLatitude || !userLongitude || userLatitude === 0 || userLongitude === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size='small' color='#000' />
        <Text className='mt-2 text-sm text-gray-600'>Obtention de la position...</Text>
      </View>
    );
  }

  // Vérifier que la région est correctement calculée
  if (!region || !region.latitude || !region.longitude ||
      region.latitude === 0 || region.longitude === 0 ||
      !region.latitudeDelta || !region.longitudeDelta) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size='small' color='#000' />
        <Text className='mt-2 text-sm text-gray-600'>Préparation de la carte...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, borderRadius: 20, overflow: 'hidden' }}>
      <MapView
        style={{ flex: 1 }}
        provider={PROVIDER_GOOGLE}
        mapType='standard'
        showsUserLocation
        showsPointsOfInterest={false}
        userInterfaceStyle='light'
        initialRegion={region}
      >
        {/* Markers des conducteurs - affichés seulement quand disponibles */}
        {Array.isArray(drivers) && markers.map(marker => (
          <Marker
            key={marker.id}
            coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
            title={marker.title}
            image={selectedDriver === +marker.id ? icons.selectedMarker : icons.marker}
          />
        ))}

        {/* Destination + Directions - affichés seulement quand destination définie */}
        {destinationLatitude && destinationLongitude && (
          <>
            <Marker
              key='destination'
              coordinate={{ latitude: destinationLatitude, longitude: destinationLongitude }}
              title='Destination'
              image={icons.pin}
            />
            <MapViewDirections
              origin={{
                latitude: userLatitude!,
                longitude: userLongitude!,
              }}
              destination={{
                latitude: destinationLatitude,
                longitude: destinationLongitude,
              }}
              apikey={directionsAPI!}
              strokeColor='#0286FF'
              strokeWidth={2}
            />
          </>
        )}
      </MapView>
    </View>
  );
};

export default Map;
