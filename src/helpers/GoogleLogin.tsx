import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

// ✅ Configure Google Signin
GoogleSignin.configure({
  webClientId: '28154593194-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com',
  offlineAccess: true,
});

// ✅ Define the function BEFORE using it
async function onGoogleButtonPress() {
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const userInfo = await GoogleSignin.signIn();

    if (!userInfo.idToken) {
      console.log('⚠️ No ID token found — user might have cancelled.');
      return null;
    }

    const googleCredential = auth.GoogleAuthProvider.credential(userInfo.idToken);

    const userCredential = await auth().signInWithCredential(googleCredential);

    console.log('✅ Signed in with Google:', userCredential.user.email);
    return userCredential;
  } catch (error) {
    console.log('❌ Google Sign-In Error:', error);
  }
}