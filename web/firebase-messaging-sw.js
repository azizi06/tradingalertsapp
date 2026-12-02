importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js'
);

importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js'
);

firebase.initializeApp({
apiKey: "AIzaSyAzCdqjQClBp5MdeoQTxmOnkuBi2OSO-4Y",
    authDomain: "tradingalerts-3e0d7.firebaseapp.com",
    projectId: "tradingalerts-3e0d7",
    storageBucket: "tradingalerts-3e0d7.firebasestorage.app",
    messagingSenderId: "637337114062",
    appId: "1:637337114062:web:a80a32a944d6250734879f",
    measurementId: "G-ENG6KWNBN2"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Background message received:', payload);
});

/**
 * <script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAzCdqjQClBp5MdeoQTxmOnkuBi2OSO-4Y",
    authDomain: "tradingalerts-3e0d7.firebaseapp.com",
    projectId: "tradingalerts-3e0d7",
    storageBucket: "tradingalerts-3e0d7.firebasestorage.app",
    messagingSenderId: "637337114062",
    appId: "1:637337114062:web:a80a32a944d6250734879f",
    measurementId: "G-ENG6KWNBN2"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
 */