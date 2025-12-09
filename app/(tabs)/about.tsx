import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AboutScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Image
          source={require('@/assets/images/logo nexus.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Título */}
        <Text style={styles.welcomeTitle}>Insira seu login!</Text>

        {/* Inputs */}
        <View style={styles.inputsContainer}>
          {/* Input Email */}
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail..."
            placeholderTextColor="rgba(255, 255, 255, 0.6)"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          {/* Input Senha */}
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha..."
            placeholderTextColor="rgba(255, 255, 255, 0.6)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
          />
        </View>

        {/* Botão Entrar */}
        <TouchableOpacity style={styles.signInButton}>
          <Text style={styles.signInButtonText}>ENTRAR</Text>
        </TouchableOpacity>

        {/* Links de ajuda */}
        <View style={styles.helpLinksContainer}>
          <TouchableOpacity>
            <Text style={styles.helpLink}>Esqueceu sua senha?</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.helpLink}>Precisa de ajuda?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#1a1a2e',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 40,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  inputsContainer: {
    width: '100%',
    maxWidth: 300,
    marginBottom: 25,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 15,
    color: '#ffffff',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  signInButton: {
    backgroundColor: '#0052ff',
    borderRadius: 25,
    paddingHorizontal: 60,
    paddingVertical: 14,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#0052ff',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  signInButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  helpLinksContainer: {
    alignItems: 'center',
    gap: 12,
  },
  helpLink: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});
