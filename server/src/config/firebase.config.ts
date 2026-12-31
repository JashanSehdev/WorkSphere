
import {
    initializeApp,
    getApps,
    cert
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";
import {env_var} from './dotenv.config.js'

const firebaseConfig = {
    projectId: env_var.FIREBASE_PROJECT_ID,
    clientEmail: env_var.FIREBASE_CLIENT_EMAIL,
    privateKey: env_var.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
};

const firebaseApp = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(firebaseConfig)
    });

export const firebase = firebaseApp;
export const firebaseAuth = getAuth(firebaseApp);
