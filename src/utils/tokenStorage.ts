import AsyncStorage from "@react-native-async-storage/async-storage";

const ACCESS_TOKEN = "accessNov2025";
const REFRESH_TOKEN = "refreshNov2025";

export const setTokens = async (accessToken: string, refreshToken: string) => {
  await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
  await AsyncStorage.setItem(REFRESH_TOKEN, refreshToken);
};

export const getAccessToken = async () => {
  return await AsyncStorage.getItem(ACCESS_TOKEN);
};

export const getRefreshToken = async () => {
  return await AsyncStorage.getItem(REFRESH_TOKEN);
};

export const clearTokens = async () => {
  await AsyncStorage.removeItem(ACCESS_TOKEN);
  await AsyncStorage.removeItem(REFRESH_TOKEN);
};
