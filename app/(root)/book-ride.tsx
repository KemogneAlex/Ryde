import Payment from '@/components/Payment';
import RideLayout from '@/components/RideLayout';
import { icons } from '@/constants';
import { formatTime } from '@/lib/utils';
import { useDriverStore, useLocationStore } from '@/store';
import { useUser } from '@clerk/clerk-expo';
import { StripeProvider } from '@stripe/stripe-react-native';
import { Image, Text, View } from 'react-native';

const BookRide = () => {
  const { user } = useUser();
  const { userAddress, destinationAddress } = useLocationStore();
  const { drivers, selectedDriver } = useDriverStore();

  const driverDetails = drivers?.find(
    driver => driver.id === selectedDriver && selectedDriver !== null && selectedDriver !== 0,
  );

  // Debug logs pour voir les valeurs
  console.log('Drivers:', drivers);
  console.log('SelectedDriver:', selectedDriver);
  console.log('DriverDetails:', driverDetails);
  console.log('DriverDetails Price:', driverDetails?.price);

  return (
    <StripeProvider
      publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
      merchantIdentifier='merchant.com.uber'
      urlScheme='ryde'
    >
      <RideLayout title='Réserver un trajet'>
        <>
          <Text className='mb-3 font-JakartaSemiBold text-xl'>Informations du trajet</Text>

          <View className='mt-10 flex w-full flex-col items-center justify-center'>
            <Image
              source={{ uri: driverDetails?.profile_image_url }}
              className='h-28 w-28 rounded-full'
            />

            <View className='mt-5 flex flex-row items-center justify-center space-x-2'>
              <Text className='font-JakartaSemiBold text-lg'>{driverDetails?.title}</Text>

              <View className='flex flex-row items-center space-x-0.5'>
                <Image source={icons.star} className='h-5 w-5' resizeMode='contain' />
                <Text className='font-JakartaRegular text-lg'>{driverDetails?.rating}</Text>
              </View>
            </View>
          </View>

          <View className='mt-5 flex w-full flex-col items-start justify-center rounded-3xl bg-general-600 px-5 py-3'>
            <View className='flex w-full flex-row items-center justify-between border-b border-white py-3'>
              <Text className='font-JakartaRegular text-lg'>Prix du trajet</Text>
              <Text className='font-JakartaRegular text-lg text-[#0CC25F]'>
                €{driverDetails?.price}
              </Text>
            </View>

            <View className='flex w-full flex-row items-center justify-between border-b border-white py-3'>
              <Text className='font-JakartaRegular text-lg'>Heure d&apos;arrivée</Text>
              <Text className='font-JakartaRegular text-lg'>
                {formatTime(driverDetails?.time || 5!)}
              </Text>
            </View>

            <View className='flex w-full flex-row items-center justify-between py-3'>
              <Text className='font-JakartaRegular text-lg'>Places disponibles</Text>
              <Text className='font-JakartaRegular text-lg'>{driverDetails?.car_seats}</Text>
            </View>
          </View>

          <View className='mt-5 flex w-full flex-col items-start justify-center'>
            <View className='mt-3 flex w-full flex-row items-center justify-start border-b border-t border-general-700 py-3'>
              <Image source={icons.to} className='h-6 w-6' />
              <Text className='font-JakartaRegular ml-2 text-lg'>{userAddress}</Text>
            </View>

            <View className='flex w-full flex-row items-center justify-start border-b border-general-700 py-3'>
              <Image source={icons.point} className='h-6 w-6' />
              <Text className='font-JakartaRegular ml-2 text-lg'>{destinationAddress}</Text>
            </View>
          </View>
          <Payment
            fullName={user?.fullName || 'Utilisateur'}
            email={user?.emailAddresses[0].emailAddress || ''}
            amount={driverDetails?.price || '0'}
            driverId={driverDetails?.id || 0}
            rideTime={driverDetails?.time || 5}
          />
        </>
      </RideLayout>
    </StripeProvider>
  );
};

export default BookRide;
