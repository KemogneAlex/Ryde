import GoogleTextInput from '@/components/GoogleTextInput';
import Map from '@/components/Map';
import RideCard from '@/components/RideCard';
import { icons, images } from '@/constants';
import { useFetch } from '@/lib/fetch';
import { useLocationStore } from '@/store';
import { useAuth, useUser } from '@clerk/clerk-expo';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Page() {
  const { setUserLocation, setDestinationLocation } = useLocationStore();
  const [hasPermission, setHasPermission] = useState<boolean>(false);

  const { user } = useUser();
  const { signOut } = useAuth();
  const { data: recentRides, loading } = useFetch(`${process.env.EXPO_PUBLIC_API_URL}/api/ride/${user?.id}`);
  const handleSignOut = () => {
    signOut();
    router.replace('/(auth)/sign-in');
  };

  const handleDestinationPress = (location: {
    latitude: number;
    longitude: number;
    address: string;
  }) => {
    setDestinationLocation(location);

    router.push('/(root)/find-ride');
  };

  useEffect(() => {
    (async () => {
      console.log('Demande de permissions de localisation...');
      let { status } = await Location.requestForegroundPermissionsAsync();
      console.log('Statut des permissions :', status);
      if (status !== 'granted') {
        setHasPermission(false);
        console.log('Permissions refusées');
        return;
      }

      console.log('Récupération de la position actuelle...');
      let location = await Location.getCurrentPositionAsync({});
      console.log('Position récupérée :', location);

      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords?.latitude!,
        longitude: location.coords?.longitude!,
      });
      console.log('Adresse récupérée :', address);

      setUserLocation({
        latitude: location.coords?.latitude,
        longitude: location.coords?.longitude,

        address: `${address[0].name}, ${address[0].region}`,
      });
      console.log('Localisation utilisateur définie');
    })();
  }, [setUserLocation]);

  return (
    <SafeAreaView className='bg-general-500'>
      <FlatList
        data={(Array.isArray(recentRides) ? recentRides.slice(0, 5) : []) || []}
        renderItem={({ item }) => <RideCard ride={item} />}
        className='px-5'
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListEmptyComponent={() => (
          <View className='flex flex-col items-center justify-center'>
            {!loading ? (
              <>
                <Image
                  source={images.noResult}
                  className='h-40 w-40'
                  alt='Aucun trajet récent'
                  resizeMode='contain'
                />
                <Text className='text-sm'>Aucun trajet récent</Text>
              </>
            ) : (
              <ActivityIndicator size='small' color='#000' />
            )}
          </View>
        )}
        ListHeaderComponent={
          <>
            <View className='my-5 flex flex-row items-center justify-between'>
              <Text className='font-JakartaExtraBold text-2xl'>
                Bienvenue, {user?.firstName || user?.emailAddresses[0].emailAddress.split('@')[0]}👋
              </Text>
              <TouchableOpacity
                onPress={handleSignOut}
                className='h-10 w-10 items-center justify-center rounded-full bg-white'
              >
                <Image source={icons.out} className='h-4 w-4' />
              </TouchableOpacity>
            </View>

            <GoogleTextInput
              icon={icons.search}
              containerStyle='bg-white shadow-md shadow-neutral-300'
              handlePress={handleDestinationPress}
            />

            <>
              <Text className='mb-3 mt-5 font-JakartaBold text-xl'>Votre position actuelle</Text>
              <View className='w-full overflow-hidden rounded-2xl' style={{ height: 300 }}>
                <Map />
              </View>
            </>

            <Text className='mb-3 mt-5 font-JakartaBold text-xl'>Trajets récents</Text>
          </>
        }
      />
    </SafeAreaView>
  );
}
