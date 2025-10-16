import CustomButton from '@/components/CustomButton';
import InputField from '@/components/InputField';
import OAuth from '@/components/OAuth';
import { useSignIn } from '@clerk/clerk-expo';
import { Link, useRouter } from 'expo-router';
import { icons, images } from '@/constants';
import { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, Text, View } from 'react-native';

const clerkErrorToFr: Record<string, string> = {
  form_identifier_not_found: 'Aucun compte trouvé avec cet identifiant.',
  form_password_incorrect: 'Mot de passe incorrect.',
  form_identifier_exists: 'Un compte avec cet e-mail existe déjà.',
  form_password_length_too_short: 'Le mot de passe doit contenir au moins 8 caractères.',
  form_password_not_strong_enough: 'Le mot de passe n’est pas suffisamment sécurisé.',
  form_password_pwned: 'Ce mot de passe est compromis. Veuillez en choisir un autre.',
  form_code_incorrect: 'Le code est incorrect.',
  form_code_expired: 'Le code a expiré. Veuillez en demander un nouveau.',
  form_session_exists: 'Vous êtes déjà connecté. Veuillez vous déconnecter avant de continuer.',
  'You are already signed in': 'Vous êtes déjà connecté.',
  'Session already exists': 'Une session existe déjà.',
  'Invalid credentials': 'Identifiants invalides.',
};

const SignIn = () => {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const onSignInPress = useCallback(async () => {
    if (!isLoaded) return;

    try {
      const signInAttempt = await signIn.create({
        identifier: form.email,
        password: form.password,
      });

      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace('/');
      } else {
        console.log(JSON.stringify(signInAttempt, null, 2));
        Alert.alert('Erreur', 'Échec de la connexion. Veuillez réessayer.');
      }
    } catch (err: any) {
      console.log(JSON.stringify(err, null, 2));
      const code = err?.errors?.[0]?.code as string | undefined;
      const fallback =
        err?.errors?.[0]?.longMessage || 'Une erreur est survenue lors de la connexion.';
      const msg = (code && clerkErrorToFr[code]) || fallback;
      Alert.alert('Erreur', msg);
    }
  }, [isLoaded, form.email, form.password, signIn, setActive, router]);

  return (
    <ScrollView className='flex-1 bg-white'>
      <View className='flex-1 bg-white'>
        <View className='relative h-[250px] w-full'>
          <Image source={images.signUpCar} className='z-0 h-[250px] w-full' />
          <Text className='absolute bottom-5 left-5 font-JakartaSemiBold text-2xl text-black'>
            Bienvenue 👋
          </Text>
        </View>

        <View className='p-5'>
          <InputField
            label='Adresse e-mail'
            placeholder='Entrez votre adresse e-mail'
            icon={icons.email}
            textContentType='emailAddress'
            value={form.email}
            onChangeText={value => setForm({ ...form, email: value })}
          />

          <InputField
            label='Mot de passe'
            placeholder='Entrez votre mot de passe'
            icon={icons.lock}
            secureTextEntry={true}
            textContentType='password'
            value={form.password}
            onChangeText={value => setForm({ ...form, password: value })}
          />

          <CustomButton title='Se connecter' onPress={onSignInPress} className='mt-6' />

          <OAuth />

          <Link href='/sign-up' className='mt-10 text-center text-lg text-general-200'>
            Vous n’avez pas encore de compte ?{' '}
            <Text className='text-primary-500'>Inscrivez-vous</Text>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignIn;
