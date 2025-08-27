import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settingStyle';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ProgressStats from '@/component/ProgressStats';
import Preferences from '@/component/Preferences';
import DangerZone from '@/component/DangerZone';


const settingScreen = () => {
  const [isAutoSync, setIsAutoSync] = useState(true);
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(true)

  const { colors } = useTheme();

  const settingsStyles = createSettingsStyles(colors);

  return (

    <LinearGradient colors={colors.gradients.background} style={settingsStyles.container}>
      <SafeAreaView style={settingsStyles.safeArea}>
        {/* Header */}
        <View style={settingsStyles.header}>
          <View style={settingsStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settingsStyles.iconContainer}>
              <Ionicons name='settings' size={28} color="#fff" />
            </LinearGradient>
            <Text style={settingsStyles.title}>Settings</Text>
          </View>
   </View>

   <ScrollView
   style={settingsStyles.scrollView}
   contentContainerStyle={settingsStyles.content}
   showsVerticalScrollIndicator={false}
   >

<ProgressStats />

{/* PREFERENCES */}
  <Preferences />

{/* Danger Zone */}
<DangerZone />
   </ScrollView>
      </SafeAreaView>
    </LinearGradient>

  )
}

export default settingScreen