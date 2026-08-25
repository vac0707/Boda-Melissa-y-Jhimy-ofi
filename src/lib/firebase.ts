import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeFirestore, getFirestore } from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase App instance singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

const dbId =
  firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== "(default)"
    ? firebaseConfig.firestoreDatabaseId
    : undefined;

// Use initializeFirestore with auto-detect long polling so that network firewalls,
// proxies, iframe sandboxes, and mobile connections never fail on WebChannel/WebSockets.
function createFirestoreInstance() {
  try {
    if (dbId) {
      return initializeFirestore(app, {
        experimentalAutoDetectLongPolling: true,
      }, dbId);
    }
    return initializeFirestore(app, {
      experimentalAutoDetectLongPolling: true,
    });
  } catch {
    // If already initialized, retrieve existing instance
    return dbId ? getFirestore(app, dbId) : getFirestore(app);
  }
}

export const db = createFirestoreInstance();

export default app;

