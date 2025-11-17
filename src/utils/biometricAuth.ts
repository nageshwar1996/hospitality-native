import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

export const authenticateUser = async () => {
  try {
    const { success } = await rnBiometrics.simplePrompt({
      promptMessage: 'Authenticate to continue',
      cancelButtonText: 'Cancel',
    });

    return success === true;
  } catch (error) {
    console.log("Biometric error:", error);
    return false;
  }
};

export const isBiometricAvailable = async () => {
  try {
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();
    return { available, biometryType };
  } catch (error) {
    return { available: false, biometryType: null };
  }
};
