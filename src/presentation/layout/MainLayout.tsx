import { useNavigation } from '@react-navigation/native';
import {
  Divider,
  Layout,
  TopNavigation,
  TopNavigationAction,
} from '@ui-kitten/components';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MyIcon } from '../components/MyIcon';

interface Props {
  title: string;
  subTitle?: string;

  rightAction?: () => void;
  rightActionIcon?: string;
  children?: React.ReactNode;
}

export const MainLayout = ({
  title,
  subTitle,
  rightAction,
  rightActionIcon,
  children,
}: Props) => {
  const { top } = useSafeAreaInsets();

  const { canGoBack, goBack } = useNavigation();

  const rederBackAction = () => (
    <TopNavigationAction
      icon={<MyIcon iconName="arrow-back-outline" />}
      onPress={goBack}
    />
  );

  const RenderRightAction = () => {
    if (rightAction === undefined || rightActionIcon === undefined) return null;
    return (
      <TopNavigationAction
        onPress={rightAction}
        icon={<MyIcon iconName={rightActionIcon} />}
      />
    );
  };

  return (
    <Layout style={{ paddingTop: top }}>
      <TopNavigation
        title={title.length > 10 ? `${title.slice(0, 30)}...` : title}
        subtitle={subTitle}
        alignment="center"
        accessoryLeft={canGoBack() ? rederBackAction : undefined}
        accessoryRight={ () => <RenderRightAction/> }
      />
      <Divider />
      <Layout style={{ height: '100%' }}>{children}</Layout>
    </Layout>
  );
};
