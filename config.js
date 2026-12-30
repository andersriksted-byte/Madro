/* Firebase-oplysninger til Madro. Disse værdier er ikke hemmelige; sikkerheden ligger i firestore.rules. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBR6w0H3aJGDcV2Pfm97t9gw98Calu7itE",
  authDomain: "madro-d166f.firebaseapp.com",
  projectId: "madro-d166f",
  storageBucket: "madro-d166f.firebasestorage.app",
  messagingSenderId: "41867769721",
  appId: "1:41867769721:web:dd39785eac41b4686ce1a8"
};

/* Fraud Defense-nøglen (tidl. reCAPTCHA Enterprise, offentlig) til Firebase App Check, som beskytter AI-læsningen. Tom = ingen App Check. */
window.RECAPTCHA_SITE_KEY = "6LeSDVQuAAAAAGsEcE9aWvvUaDvMsRPirkd4ZmNY";

/* Info til brugerne. Frekvensen styres af udvikleren i Claude-opgaven "Opdater tilbud". */
window.MADRO_INFO = { offers: "søndag og torsdag morgen" };
