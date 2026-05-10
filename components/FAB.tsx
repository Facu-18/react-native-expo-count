import { Pressable, Text, StyleSheet } from 'react-native'
import React from 'react'

interface Props {
    label: string;
    position?: 'left' | 'right';
    onPress?: () => void;
    onLongPress?: () => void;
}

export default function FAB({
    label,
    onPress,
    onLongPress,
    position = 'right' }: Props) {
    return (
        <Pressable
            onPress={onPress}
            onLongPress={onLongPress}
            style={({ pressed }) => [
                styles.floatBtn,
                position === 'right' ? styles.positionRight : styles.positionLeft,
                { transform: [{ translateY: pressed ? 5 : 0 }] },
            ]}
        >
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>{label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    floatBtn: {
        position: 'absolute',
        bottom: 20,
        backgroundColor: '#65558f',
        padding: 20,
        borderRadius: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        elevation: 3,
    },

    positionRight: {
        right: 20,
    },

    positionLeft: {
        left: 20,
    }
});