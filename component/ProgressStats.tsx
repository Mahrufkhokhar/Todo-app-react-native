import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settingStyle';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
const ProgressStats = () => {

    const { colors } = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const todos = useQuery(api.todos.getTodos);
    const totalTodo = todos ? todos.length : 0;
    const completedTodo = todos ? todos.filter((todo) => todo.isCompleted).length : 0;
    const activeTodo = totalTodo - completedTodo;

    return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Progress Stats</Text>

            <View style={settingsStyles.statsContainer}>
                {/* Total Todo */}
            <LinearGradient
                colors={colors.gradients.background}
                style={[settingsStyles.statCard, { borderLeftColor: colors.primary }]}
            >
                <View style={settingsStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyles.statIcon}>
                        <Ionicons name='list' size={20} color="#fff" />
                    </LinearGradient>
                </View>
                <View>
                    <Text style={settingsStyles.statNumber}>{totalTodo}</Text>
                    <Text style={settingsStyles.statLabel}>Total Todo</Text>
                </View>
            </LinearGradient>

              <LinearGradient
                colors={colors.gradients.background}
                style={[settingsStyles.statCard, { borderLeftColor: colors.success }]}
            >
                <View style={settingsStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.success} style={settingsStyles.statIcon}>
                        <Ionicons name='checkmark-circle' size={20} color="#fff" />
                    </LinearGradient>
                </View>
                <View>
                    <Text style={settingsStyles.statNumber}>{completedTodo}</Text>
                    <Text style={settingsStyles.statLabel}>Completed</Text>
                </View>
            </LinearGradient>

              <LinearGradient
                colors={colors.gradients.background}
                style={[settingsStyles.statCard, { borderLeftColor: colors.warning }]}
            >
                <View style={settingsStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.warning} style={settingsStyles.statIcon}>
                        <Ionicons name='time' size={20} color="#fff" />
                    </LinearGradient>
                </View>
                <View>
                    <Text style={settingsStyles.statNumber}>{activeTodo}</Text>
                    <Text style={settingsStyles.statLabel}>Active</Text>
                </View>
            </LinearGradient>
            </View>
        </LinearGradient>
    )
}

export default ProgressStats