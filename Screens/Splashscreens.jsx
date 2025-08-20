import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Splashscreens = () => {
  return (
    <SafeAreaView className="flex-1">
    <View>
        <Image source={require("../assets/logo.png")}/>
    </View>
    <View>
      <Text className="text-2xl font-bold text-blue-700">Gronur</Text>
    </View>

    </SafeAreaView>
  )
}

export default Splashscreens

const styles = StyleSheet.create({})
