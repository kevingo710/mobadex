import type {NavigatorScreenParams} from '@react-navigation/native';

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  HeroDetail: {heroId: number};
};

export type TabParamList = {
  Home: undefined;
  Explore: undefined;
  Superstar: undefined;
  Settings: undefined;
};
