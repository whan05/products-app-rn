import {
  Button,
  ButtonGroup,
  Input,
  Layout,
  Text,
  useTheme,
} from '@ui-kitten/components';
import { MainLayout } from '../../layout/MainLayout';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getProductsById } from '../../../actions/products/get-product-by-id';
import { StackScreenProps } from '@react-navigation/stack';
import { RootSatckParams } from '../../navigation/StackNavigator';
import { useRef } from 'react';
import { FlatList, Image, ScrollView, useWindowDimensions } from 'react-native';
import { FadeInImage } from '../../components/ui/FadeInImage';
import { Gender, Product, Size } from '../../../domain/entities/product';
import { MyIcon } from '../../components/MyIcon';
import { Formik } from 'formik';
import { updateCreateProduct } from '../../../actions/products/update-create-product';
import { CameraAdapter } from '../../../config/adapters/camera-adapter';

const sizes: Size[] = [Size.Xs, Size.S, Size.M, Size.L, Size.Xl, Size.Xxl];
const gender: Gender[] = [Gender.Kid, Gender.Men, Gender.Women, Gender.Unisex];

interface Props extends StackScreenProps<RootSatckParams, 'ProductScreen'> {}

export const ProductScreen = ({ route }: Props) => {
  const productIdRef = useRef(route.params.productId);
  const theme = useTheme();
  const queryClient = useQueryClient()

  const { width } = useWindowDimensions();

  const { isLoading, data: product } = useQuery({
    queryKey: ['product', productIdRef.current],
    queryFn: () => getProductsById(productIdRef.current),
  });

  const mutation = useMutation({
    mutationFn: (data: Product ) => updateCreateProduct({...data, id: productIdRef.current }),
    onSuccess( data: Product) {
      productIdRef.current = data.id // creacion
      queryClient.invalidateQueries({ queryKey: ['products', 'infinite']})
      queryClient.invalidateQueries({ queryKey: ['product', data.id]})
        console.log(data)
    }
  })

  if (!product) {
    return <MainLayout title="Cargando..." />;
  }

  return (
    <Formik
      initialValues={product}
      onSubmit={values => mutation.mutate(values)}
    >
      {({ handleChange, handleSubmit, values, errors, setFieldValue }) => (
        <MainLayout 
          title={values.title} 
          subTitle={`Precio $${values.price}`}
          rightAction={ async() => {
            const photos = await CameraAdapter.getPicturesFromLibrary()
            setFieldValue("images", [...values.images, ...photos])
          }}
          rightActionIcon='images-outline'
        >
          <ScrollView style={{ flex: 1 }}>
            <Layout style={{
              marginVertical: 10,
              justifyContent: "center",
              alignItems: "center"
            }}>
              {values.images.length === 0 ? (
                <Image
                  source={require('../../../assets/no-product-image.png')}
                  style={{ width: width, height: 300, marginHorizontal: 7 }}
                />
              ) : (
                <FlatList
                  data={values.images}
                  keyExtractor={item => item}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <FadeInImage
                      uri={item}
                      style={{ width: width, height: 300, marginHorizontal: 7 }}
                    />
                  )}
                />
              )}
            </Layout>
            {/* Formulario */}
            <Layout style={{ marginHorizontal: 10 }}>
              <Input
                label="Titulo"
                style={{ marginVertical: 5 }}
                value={values.title}
                onChangeText={handleChange('title')}
              />
              <Input
                label="Slug"
                style={{ marginVertical: 5 }}
                value={values.slug}
                onChangeText={handleChange('slug')}
              />
              <Input
                label="Descripcion"
                style={{ marginVertical: 5 }}
                multiline
                numberOfLines={5}
                value={values.description}
                onChangeText={handleChange('description')}
              />
            </Layout>
            {/* Precio e inventario */}
            <Layout
              style={{
                marginHorizontal: 5,
                marginVertical: 5,
                flexDirection: 'row',
                gap: 10,
              }}
            >
              <Input
                label="Precio"
                style={{ flex: 1 }}
                value={values.price.toString()}
                onChangeText={handleChange('price')}
                keyboardType="numeric"
              />
              <Input
                label="Inventario"
                style={{ flex: 1 }}
                value={values?.stock?.toString()}
                onChangeText={handleChange('stock')}
                keyboardType="numeric"
              />
            </Layout>
            {/* Selectores*/}
            <ButtonGroup
              appearance="outline"
              size="small"
              style={{ margin: 2, marginTop: 20, marginHorizontal: 15 }}
            >
              {sizes?.map(size => (
                <Button
                  onPress={() =>
                    setFieldValue(
                      'sizes',
                      values?.sizes?.includes(size)
                        ? values?.sizes?.filter(s => s !== size)
                        : [...(values?.sizes ?? []), size],
                    )
                  }
                  style={{
                    flex: 1,
                    backgroundColor: values?.sizes?.includes(size)
                      ? theme['color-primary-300']
                      : undefined,
                  }}
                  key={size}
                >
                  {size}
                </Button>
              ))}
            </ButtonGroup>
            <ButtonGroup
              appearance="outline"
              size="small"
              style={{ margin: 2, marginTop: 20, marginHorizontal: 15 }}
            >
              {gender.map(gender => (
                <Button
                  onPress={() => setFieldValue('gender', gender)}
                  style={{
                    flex: 1,
                    backgroundColor: values?.gender?.startsWith(gender)
                      ? theme['color-primary-300']
                      : undefined,
                  }}
                  key={gender}
                >
                  {gender}
                </Button>
              ))}
            </ButtonGroup>
            <Button
              disabled={mutation.isPending}
              accessoryLeft={
                <MyIcon iconName="save-outline" color="white" size={20} />
              }
              onPress={() => handleSubmit()}
              style={{ margin: 15 }}
            >
              Guardar
            </Button>
            <Text>{JSON.stringify(values, null, 2)}</Text>
            <Layout style={{ height: 200 }} />
          </ScrollView>
        </MainLayout>
      )}
    </Formik>
  );
};
