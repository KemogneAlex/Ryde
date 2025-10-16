import { icons } from '@/constants';
import { GoogleInputProps } from '@/types/type';
import { Image, View } from 'react-native';
import 'react-native-get-random-values';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

const googlePlacesApiKey = process.env.EXPO_PUBLIC_GOOGLE_API_KEY;

if (!googlePlacesApiKey) {
  console.warn('EXPO_PUBLIC_GOOGLE_API_KEY est manquante');
} else {
  console.log('Google Places API key chargée:', `${String(googlePlacesApiKey).slice(0, 6)}...`);
}

const GoogleTextInput = ({
  icon,
  initialLocation,
  containerStyle,
  textInputBackgroundColor,
  handlePress,
}: GoogleInputProps) => {
  return (
    <View
      className={`relative z-50 flex flex-row items-center justify-center rounded-xl ${containerStyle}`}
    >
      <GooglePlacesAutocomplete
        fetchDetails={true}
        placeholder={initialLocation ?? 'Où voulez-vous aller ?'}
        debounce={200}
        minLength={2}
        enablePoweredByContainer={false}
        predefinedPlaces={[]}
        query={{
          key: googlePlacesApiKey,
          language: 'fr',
        }}
        textInputProps={{
          placeholderTextColor: 'gray',
        }}
        keyboardShouldPersistTaps='handled'
        keepResultsAfterBlur={false}
        timeout={15000}
        onFail={error => {
          console.log('Erreur Google Places:', error);
        }}
        onPress={(data, details = null) => {
          if (!details?.geometry?.location) return;
          handlePress?.({
            latitude: details.geometry.location.lat,
            longitude: details.geometry.location.lng,
            address: data.description,
          });
        }}
        styles={{
          textInputContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 20,
            marginHorizontal: 20,
            position: 'relative',
            shadowColor: '#d4d4d4',
          },
          textInput: {
            backgroundColor: textInputBackgroundColor ?? 'white',
            fontSize: 16,
            fontWeight: '600',
            marginTop: 5,
            width: '100%',
            borderRadius: 200,
            height: 50,
            paddingLeft: 40,
          },
          listView: {
            backgroundColor: textInputBackgroundColor ?? 'white',
            position: 'relative',
            top: 0,
            width: '100%',
            borderRadius: 10,
            shadowColor: '#d4d4d4',
            zIndex: 99,
          },
        }}
        renderLeftButton={() => (
          <View className='h-6 w-6 items-center justify-center'>
            <Image source={icon || icons.search} className='h-6 w-6' resizeMode='contain' />
          </View>
        )}
      />
    </View>
  );
};

export default GoogleTextInput;
