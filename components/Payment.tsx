import { useAuth } from '@clerk/clerk-expo';
import { useStripe } from '@stripe/stripe-react-native';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { ReactNativeModal } from 'react-native-modal';

import CustomButton from '@/components/CustomButton';
import { images } from '@/constants';
import { fetchAPI } from '@/lib/fetch';
import { useLocationStore } from '@/store';
import { PaymentProps } from '@/types/type';

const Payment = ({ fullName, email, amount, driverId, rideTime }: PaymentProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const {
    userAddress,
    userLongitude,
    userLatitude,
    destinationLatitude,
    destinationAddress,
    destinationLongitude,
  } = useLocationStore();

  const { userId } = useAuth();
  const [success, setSuccess] = useState<boolean>(false);

  const openPaymentSheet = async () => {
    console.log('Bouton "Confirmer la course" cliqué !');
    console.log('Montant:', amount);
    console.log('Email:', email);
    console.log('Nom complet:', fullName);

    await initializePaymentSheet();

    const { error } = await presentPaymentSheet();

    if (error) {
      let message = error.message;

      // Traduction des messages d'erreur courants en français
      if (error.code === 'Canceled') {
        message = "Le paiement a été annulé par l'utilisateur.";
      } else if (error.code === 'Failed') {
        message = 'Le paiement a échoué. Veuillez réessayer.';
      }

      Alert.alert(`Erreur de paiement`, message);
    } else {
      setSuccess(true);
    }
  };

  const initializePaymentSheet = async () => {
    const { error } = await initPaymentSheet({
      merchantDisplayName: 'Drivly',
      intentConfiguration: {
        mode: {
          amount: Math.round(parseFloat(amount) * 100), // Convertir en centimes
          currencyCode: 'eur',
        },
        confirmHandler: async (paymentMethod, shouldSavePaymentMethod, intentCreationCallback) => {
          console.log('Payment method selected:', paymentMethod);
          console.log('Amount to charge:', amount);

          const { paymentIntent, customer } = await fetchAPI(
            `${process.env.EXPO_PUBLIC_API_URL}/api/stripe/create`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                name: fullName || email.split('@')[0],
                email: email,
                amount: amount,
                paymentMethodId: paymentMethod.id,
              }),
            },
          );

          console.log('Payment Intent créé:', paymentIntent);

          if (paymentIntent.client_secret) {
            const { result } = await fetchAPI(`${process.env.EXPO_PUBLIC_API_URL}/api/stripe/pay`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                payment_method_id: paymentMethod.id,
                payment_intent_id: paymentIntent.id,
                customer_id: customer,
                client_secret: paymentIntent.client_secret,
              }),
            });

            console.log('Payment result:', result);

            if (result.client_secret) {
              await fetchAPI(`${process.env.EXPO_PUBLIC_API_URL}/api/ride/create`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  origin_address: userAddress,
                  destination_address: destinationAddress,
                  origin_latitude: userLatitude,
                  origin_longitude: userLongitude,
                  destination_latitude: destinationLatitude,
                  destination_longitude: destinationLongitude,
                  ride_time: rideTime.toFixed(0),
                  fare_price: parseInt(amount) * 100,
                  payment_status: 'paid',
                  driver_id: driverId,
                  user_id: userId,
                }),
              });

              intentCreationCallback({
                clientSecret: result.client_secret,
              });
            }
          }
        },
      },
      returnURL: 'ryde://book-ride',
    });

    if (error) {
      console.error("Erreur lors de l'initialisation du Payment Sheet :", error);
      Alert.alert(
        'Erreur de paiement',
        error.message || "Une erreur est survenue lors de l'initialisation du paiement",
      );
      return;
    }
  };

  return (
    <>
      <CustomButton title='Confirmer la course' className='my-10' onPress={openPaymentSheet} />

      <ReactNativeModal isVisible={success} onBackdropPress={() => setSuccess(false)}>
        <View className='flex flex-col items-center justify-center rounded-2xl bg-white p-7'>
          <Image source={images.check} className='mt-5 h-28 w-28' />

          <Text className='mt-5 text-center font-JakartaBold text-2xl'>
            Réservation effectuée avec succès
          </Text>

          <Text className='text-md font-JakartaRegular mt-3 text-center text-general-200'>
            Merci pour votre réservation. Votre réservation a été effectuée avec succès. Veuillez
            procéder à votre trajet.
          </Text>

          <CustomButton
            title="Retour à l'accueil"
            onPress={() => {
              setSuccess(false);
              router.push('/(root)/(tabs)/home');
            }}
            className='mt-5'
          />
        </View>
      </ReactNativeModal>
    </>
  );
};

export default Payment;
