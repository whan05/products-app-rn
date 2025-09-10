import { Button, Input, Layout, Text } from '@ui-kitten/components';
import { ScrollView, useWindowDimensions } from 'react-native';
import { MyIcon } from '../../components/MyIcon';
import { StackScreenProps } from '@react-navigation/stack';
import { RootSatckParams } from '../../navigation/StackNavigator';

interface Props extends StackScreenProps<RootSatckParams, 'RegisterScreen'> {}

export const RegisterScreen = ({ navigation }: Props) => {
  const { height } = useWindowDimensions();

  return (
    <Layout style={{ flex: 1 }}>
      <ScrollView style={{ marginHorizontal: 40 }}>
        <Layout style={{ paddingTop: height * 0.3 }}>
          <Text category="h1">Crear Cuenta</Text>
          <Text category="p2">Por favor, crea una cuenta para continuar</Text>
        </Layout>
        {/* Inputs */}
        <Layout style={{ marginTop: 30 }}>
          <Input
            placeholder="Nombre Completo"
            style={{ marginBottom: 10 }}
            accessoryLeft={<MyIcon iconName="person-outline" size={25} />}
          />
          <Input
            placeholder="Correo Electronico"
            keyboardType="email-address"
            autoCapitalize="none"
            style={{ marginBottom: 10 }}
            accessoryLeft={<MyIcon iconName="mail-outline" size={25} />}
          />
          <Input
            placeholder="Contraseña"
            autoCapitalize="none"
            secureTextEntry
            style={{ marginBottom: 10 }}
            accessoryLeft={<MyIcon iconName="lock-closed-outline" size={25} />}
          />
          {/* Space */}
          <Layout style={{ height: 20 }} />
          {/* Button */}
          <Layout>
            <Button
              accessoryRight={
                <MyIcon iconName={'arrow-forward-outline'} size={25} />
              }
              onPress={() => {}}
            >
              Crear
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
            <Text>Ya tienes cuenta?</Text>
            <Text
              status="primary"
              category="s1"
              onPress={() => navigation.goBack()}
            >
              Inicia Sesion
            </Text>
          </Layout>
        </Layout>
      </ScrollView>
    </Layout>
  );
};
