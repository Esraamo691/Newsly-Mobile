import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import StackNames from '../../Navigation/Stacks/StackNames';
import { MainStackParamList } from '../../Navigation/MainStack';
import { styles } from './styles';

export default function LoginScreen() {
  const { navigate } =
    useNavigation<NavigationProp<MainStackParamList, StackNames.AuthStack>>();
  const [userName, setUserName] = useState();
  const [password, setPassword] = useState();
  function handleLogin() {
    if (userName === 'Esraa' && password === '12345') {
      navigate(StackNames.MainTabs);
    } else {
      Alert.alert('Invalid UserName or Password');
    }
  }
  return (
    // <View style={styles.container}>
    //   <Text style={styles.title}>Login Screen</Text>
    //   <Text style={styles.note}>Have an Account? please login</Text>

    //   <View style={styles.formCont}>
    //     <View style={styles.inputCont}>
    //       <Text style={styles.label}>username</Text>
    //       <TextInput
    //         style={styles.input}
    //         placeholder="Enter your username"
    //         onChangeText={t => setUserName(t)}
    //       />
    //     </View>
    //     <View style={styles.inputCont}>
    //       <Text style={styles.label}>Password</Text>
    //       <TextInput
    //         style={styles.input}
    //         secureTextEntry={true}
    //         placeholder="Enter your Password"
    //         onChangeText={p => setPassword(p)}
    //       />
    //     </View>
    //   </View>
    //   <TouchableOpacity onPress={handleLogin} style={styles.submitBtn}>
    //     <Text style={styles.submitText}>Login</Text>
    //   </TouchableOpacity>
    // </View>
    <View style={styles.container}>
      <View style={styles.topSection}>
        {/* <Text style={styles.backText}>Back</Text> */}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.note}>Hello there, sign in to continue</Text>

        <View style={styles.inputCont}>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            onChangeText={t => setUserName(t)}
          />
        </View>

        <View style={styles.inputCont}>
          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="Enter your password"
            onChangeText={p => setPassword(p)}
          />
        </View>

        <View style={styles.optionsRow}>
          <Text style={styles.optionText}>Remember me</Text>
          <Text style={styles.optionText}>Forgot password?</Text>
        </View>

        <TouchableOpacity onPress={handleLogin} style={styles.submitBtn}>
          <Text style={styles.submitText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.socialText}>Sign in with</Text>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account?</Text>
          <Text style={styles.signupLink}>Sign up</Text>
        </View>
      </View>
    </View>
  );
}
