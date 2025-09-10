import { Button, Input, Layout, Text } from '@ui-kitten/components';
import { Alert, ScrollView, useWindowDimensions } from 'react-native';
import { MyIcon } from '../../components/MyIcon';
import { StackScreenProps } from '@react-navigation/stack';
import { RootSatckParams } from '../../navigation/StackNavigator';
import { useState } from 'react';
import { useAuthStore } from '../../store/auth/useAuthStore';

interface Props extends StackScreenProps<RootSatckParams, 'LoginScreen'> {}

export const LoginScreen = ({ navigation }: Props) => {
  const { login } = useAuthStore();
  const [isPosting, setIsPosting] = useState(false)
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const { height } = useWindowDimensions();

  const onLogin = async() => {
    if (form.email.length === 0 || form.password.length === 0) return;

    setIsPosting(true)
    const wasSuccessfull = await login(form.email, form.password);
    setIsPosting(false)
    if (wasSuccessfull) return;

    Alert.alert('Error', 'Usuario o contraseña incorrectaos');
  };



  return (
    <Layout style={{ flex: 1 }}>
      <ScrollView style={{ marginHorizontal: 40 }}>
        <Layout style={{ paddingTop: height * 0.35 }}>
          <Text category="h1">Ingresar</Text>
          <Text category="p2">Por favor, ingrese para continuar</Text>
        </Layout>
        {/* Inputs */}
        <Layout style={{ marginTop: 30 }}>
          <Input
            placeholder="Correo Electronico"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(email) => setForm({ ...form, email })}
            style={{ marginBottom: 10 }}
            accessoryLeft={<MyIcon iconName="mail-outline" size={25} />}
          />
          <Input
            placeholder="Contraseña"
            autoCapitalize="none"
            secureTextEntry
            value={form.password}
            onChangeText={(password) => setForm({ ...form, password })}
            style={{ marginBottom: 10 }}
            accessoryLeft={<MyIcon iconName="lock-closed-outline" size={25} />}
          />
          {/* Space */}
          <Layout style={{ height: 20 }} />
          {/* Button */}
          <Layout>
            <Button
              disabled={isPosting}
              accessoryRight={
                <MyIcon iconName={'arrow-forward-outline'} size={25} />
              }
              onPress={onLogin}
            >
              Ingresar
            </Button>
          </Layout>
          {/* Informacion para crear cuenta */}
          {/* Space */}
          <Layout style={{ height: 50 }} />
          <Layout
            style={{
              alignItems: 'flex-end',
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 3,
            }}
          >
            <Text>¿No tienes cuenta?</Text>
            <Text
              status="primary"
              category="s1"
              onPress={() => navigation.navigate('RegisterScreen')}
            >
              Crea Una
            </Text>
          </Layout>
        </Layout>
      </ScrollView>
    </Layout>
  );
};
