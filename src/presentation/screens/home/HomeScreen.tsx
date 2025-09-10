import Ionicons from '@react-native-vector-icons/ionicons';
import { Button, Layout, Text } from '@ui-kitten/components';
import { useColorScheme } from 'react-native';
import { useAuthStore } from '../../store/auth/useAuthStore';
import { MyIcon } from '../../components/MyIcon';
import { getProductsByPage } from '../../../actions/products/get-product-by-page';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { MainLayout } from '../../layout/MainLayout';
import { LoadingScreen } from '../loading/LoadingScreen';
import { ProductList } from '../../components/products/ProductList';
import { FAB } from '../../components/ui/FAB';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootSatckParams } from '../../navigation/StackNavigator';

export const HomeScreen = () => {

  const navigation = useNavigation<NavigationProp<RootSatckParams>>()
  const { logout } = useAuthStore();

  // const { isLoading, data: products } = useQuery({
  //   queryKey: ['products', 'infinite'],
  //   staleTime: 1000 * 60 * 60, // 60 minutes
  //   queryFn: () => getProductsByPage(0),
  // });

  const { isLoading, data, fetchNextPage } = useInfiniteQuery({
    queryKey: ['products', 'infinite'],
    staleTime: 1000 * 60 * 60, // 60 minutes
    initialPageParam: 0,
    queryFn: async params => {
      const products = await getProductsByPage(params.pageParam);
      return products;
    },
    getNextPageParam: (lastPage, allPages) => allPages.length,
  });

  return (
    <>
      <MainLayout
        title="TesloShop - Products"
        subTitle="Aplicacion Administrativa"
      >
        {isLoading ? (
          <LoadingScreen />
        ) : (
          <ProductList
            products={data?.pages.flat() ?? []}
            fetchNextPage={fetchNextPage}
          />
        )}
      </MainLayout>
      <FAB
        style={{ position: 'absolute', bottom: 30, right: 20 }}
        iconName="add-outline"
        onPress={() => navigation.navigate( "ProductScreen", { productId: "new"})}
      />
    </>
  );
};
