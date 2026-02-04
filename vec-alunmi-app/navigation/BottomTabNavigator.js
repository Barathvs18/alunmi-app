// navigation/BottomTabNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import NewsScreen from '../screens/NewsScreen';
import EventsScreen from '../screens/EventsScreen';
import NetworkingScreen from '../screens/NetworkingScreen';
import JobsScreen from '../screens/JobsScreen';
import ForumsScreen from '../screens/ForumsScreen';
import FundraisingScreen from '../screens/FundraisingScreen';
import MediaGalleryScreen from '../screens/MediaGalleryScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'News':
              iconName = 'newspaper';
              break;
            case 'Events':
              iconName = 'calendar';
              break;
            case 'Networking':
              iconName = 'people';
              break;
            case 'Jobs':
              iconName = 'briefcase';
              break;
            case 'Forums':
              iconName = 'chatbubbles';
              break;
            case 'Fundraising':
              iconName = 'heart';
              break;
            case 'Gallery':
              iconName = 'images';
              break;
            case 'Notifications':
              iconName = 'notifications';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="News" component={NewsScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Networking" component={NetworkingScreen} />
      <Tab.Screen name="Jobs" component={JobsScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
