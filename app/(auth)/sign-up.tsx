import CustomButton from '@/components/CustomButton';
import InputField from '@/components/InputField';
import OAuth from '@/components/OAuth';
import { icons, images } from '@/constants';
import { fetchAPI } from '@/lib/fetch';
import { useSignUp } from '@clerk/clerk-expo';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ScrollView, Text, View } from 'react-native';
import { ReactNativeModal } from 'react-native-modal';
const clerkErrorToFr: Record<string, string> = {
  form_password_length_too_short: 'Le mot de passe doit contenir au moins 8 caractères.',
  form_password_not_strong_enough: 'Le mot de passe n’est pas suffisamment sécurisé.',
  form_password_pwned: 'Ce mot de passe est compromis. Veuillez en choisir un autre.',
  form_session_exists: 'Vous êtes déjà connecté. Veuillez vous déconnecter avant de créer un nouveau compte.',
  form_identifier_exists: 'Un compte avec cet e-mail existe déjà.',
  form_code_incorrect: 'Le code est incorrect.',
  form_code_expired: 'Le code a expiré. Veuillez en demander un nouveau.',
  form_identifier_not_found: 'Aucun compte trouvé avec cet identifiant.',
  form_password_incorrect: 'Mot de passe incorrect.',
  'You are already signed in': 'Vous êtes déjà connecté.',
  'Session already exists': 'Une session existe déjà.',
  'Invalid credentials': 'Identifiants invalides.',
};
const SignUp = () => {
  const { isLoaded, signUp, setActive } = useSignUp();

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [verification, setVerification] = useState({
    state: 'default',
    error: '',
    code: '',
  });

  const [isVerifying, setIsVerifying] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;
    try {
      await signUp.create({
        emailAddress: form.email,
        password: form.password,
      });
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setVerification({
        ...verification,
        state: 'pending',
      });
    } catch (err: any) {
      console.log(JSON.stringify(err, null, 2));
      const code = err?.errors?.[0]?.code as string | undefined;
      const fallback =
        err?.errors?.[0]?.longMessage || "Une erreur est survenue lors de l'inscription.";
      const msg = (code && clerkErrorToFr[code]) || fallback;
      Alert.alert('Erreur', msg);
    }
  };

  const onPressVerify = async () => {
    if (!isLoaded) return;

    setIsVerifying(true);
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: verification.code,
      });
      if (completeSignUp.status === 'complete') {
        console.log('Vérification réussie, création utilisateur...');
        console.log('Données envoyées:', {
          name: form.name,
          email: form.email,
          clerkId: completeSignUp.createdUserId,
        });

        await fetchAPI(`${process.env.EXPO_PUBLIC_API_URL}/api/user`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            clerkId: completeSignUp.createdUserId,
          }),
        });

        console.log('Utilisateur créé avec succès');

        await setActive({ session: completeSignUp.createdSessionId });
        setVerification({
          ...verification,
          state: 'success',
        });

        // Afficher le modal de succès au lieu de rediriger automatiquement
        setShowSuccessModal(true);
      } else {
        setVerification({
          ...verification,
          error: 'Échec de la vérification. Veuillez réessayer.',
          state: 'failed',
        });
      }
    } catch (err: any) {
      const code = err?.errors?.[0]?.code as string | undefined;
      const fallback =
        err?.errors?.[0]?.longMessage || 'Une erreur est survenue. Veuillez réessayer.';
      const msg = (code && clerkErrorToFr[code]) || fallback;
      setVerification({
        ...verification,
        error: msg,
        state: 'failed',
      });
    } finally {
      setIsVerifying(false);
    }
  };
  return (
    <ScrollView className='flex-1 bg-white'>
      <View className='flex-1 bg-white'>
        <View className='relative h-[250px] w-full'>
          <Image source={images.signUpCar} className='z-0 h-[250px] w-full' />
          <Text className='absolute bottom-5 left-5 font-JakartaSemiBold text-2xl text-black'>
            Créez votre compte
          </Text>
        </View>
        <View className='p-5'>
          <InputField
            label='Nom'
            placeholder='Entrez votre nom'
            icon={icons.person}
            value={form.name}
            onChangeText={value => setForm({ ...form, name: value })}
          />
          <InputField
            label='E-mail'
            placeholder='Entrez votre e-mail'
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
          <CustomButton title="S'inscrire" onPress={onSignUpPress} className='mt-6' />
          <OAuth />
          <Link href='/sign-in' className='mt-10 text-center text-lg text-general-200'>
            Vous avez déjà un compte ? <Text className='text-primary-500'>Se connecter</Text>
          </Link>
        </View>
        <ReactNativeModal
          isVisible={verification.state === 'pending'}
          // onBackdropPress={() =>
          //   setVerification({ ...verification, state: "default" })
          // }
          onModalHide={() => {
            if (verification.state === 'success') {
              setShowSuccessModal(true);
            }
          }}
        >
          <View className='min-h-[300px] rounded-2xl bg-white px-7 py-9'>
            <Text className='mb-2 font-JakartaExtraBold text-2xl'>Vérification</Text>
            <Text className='mb-5 font-Jakarta'>
              Nous avons envoyé un code de vérification à {form.email}.
            </Text>
            <InputField
              label={'Code'}
              icon={icons.lock}
              placeholder={'12345'}
              value={verification.code}
              keyboardType='numeric'
              onChangeText={code => setVerification({ ...verification, code })}
            />
            {verification.error && (
              <Text className='mt-1 text-sm text-red-500'>{verification.error}</Text>
            )}
            <CustomButton
              title={isVerifying ? 'Vérification...' : 'Vérifier l’adresse e-mail'}
              onPress={onPressVerify}
              className='mt-5 bg-success-500'
              disabled={isVerifying}
            />
          </View>
        </ReactNativeModal>
        <ReactNativeModal isVisible={showSuccessModal}>
          <View className='min-h-[300px] rounded-2xl bg-white px-7 py-9'>
            <Image source={images.check} className='mx-auto my-5 h-[110px] w-[110px]' />
            <Text className='text-center font-JakartaBold text-3xl'>Vérifié</Text>
            <Text className='mt-2 text-center font-Jakarta text-base text-gray-400'>
              Votre compte a été vérifié avec succès.
            </Text>
            <CustomButton
              title='Aller à l’accueil'
              onPress={() => router.push(`/(root)/(tabs)/home`)}
              className='mt-5'
            />
          </View>
        </ReactNativeModal>
      </View>
    </ScrollView>
  );
};

export default SignUp;
