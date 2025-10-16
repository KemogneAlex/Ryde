import { useOAuth } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { Alert, Image, Text, View } from 'react-native';

import CustomButton from '@/components/CustomButton';
import { icons } from '@/constants';
import { googleOAuth } from '@/lib/auth';

const OAuth = () => {
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' });

  const handleGoogleSignIn = async () => {
    const result = await googleOAuth(startOAuthFlow);

    if (result.code === 'session_exists') {
      Alert.alert('Succès', 'Session existe. Redirection vers l\'écran d\'accueil.');
      router.replace('/(root)/(tabs)/home');
    }

    Alert.alert(result.success ? 'Succès' : 'Erreur', result.message);
  };

  return (
    <View>
      <View className='mt-4 flex flex-row items-center justify-center gap-x-3'>
        <View className='h-[1px] flex-1 bg-general-100' />
        <Text className='text-lg'>Ou</Text>
        <View className='h-[1px] flex-1 bg-general-100' />
      </View>

      <CustomButton
        title='Se connecter avec Google'
        className='mt-5 w-full shadow-none'
        IconLeft={() => (
          <Image source={icons.google} resizeMode='contain' className='mx-2 h-5 w-5' />
        )}
        bgVariant='outline'
        textVariant='primary'
        onPress={handleGoogleSignIn}
      />
    </View>
  );
};

export default OAuth;
