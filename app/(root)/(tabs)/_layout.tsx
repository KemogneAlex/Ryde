import { icons } from '@/constants';
import { Tabs } from 'expo-router';
import { Image, ImageSourcePropType, Platform, View } from 'react-native';

const TabIcon = ({ source, focused }: { source: ImageSourcePropType; focused: boolean }) => (
  <View
    className={`flex items-center justify-center rounded-full ${focused ? 'bg-general-300' : ''}`}
    style={{
      marginTop: Platform.OS === 'android' ? 11 : 12, // ⬇️ descendu légèrement plus pour un centrage parfait
    }}
  >
    <View
      className={`h-12 w-12 items-center justify-center rounded-full ${focused ? 'bg-general-400' : ''}`}
      style={{
        elevation: focused ? 5 : 0,
        shadowColor: focused ? '#000' : undefined,
        shadowOpacity: focused ? 0.25 : 0,
        shadowRadius: focused ? 4 : 0,
        shadowOffset: focused ? { width: 0, height: 2 } : { width: 0, height: 0 },
      }}
    >
      <Image source={source} tintColor='white' resizeMode='contain' className='h-7 w-7' />
    </View>
  </View>
);

export default function Layout() {
  return (
    <Tabs
      initialRouteName='home'
      screenOptions={{
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'white',
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#4B5563',
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 20,
          height: 78,
          position: 'absolute',
          overflow: 'hidden',

          // ✅ centrage parfait maintenant
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          paddingVertical: Platform.OS === 'android' ? 8 : 6,
        },
      }}
    >
      <Tabs.Screen
        name='home'
        options={{
          title: 'Accueil',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon source={icons.home} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name='rides'
        options={{
          title: 'Rechercher un trajet',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon source={icons.list} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name='chat'
        options={{
          title: 'Chat',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon source={icons.chat} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: 'Profil',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon source={icons.profile} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
