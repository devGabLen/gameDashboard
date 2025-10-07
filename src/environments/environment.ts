export const environment = {
  production: false,
  firebase: {
    // Add your Firebase configuration here when ready
    apiKey: 'your-api-key',
    authDomain: 'your-project.firebaseapp.com',
    projectId: 'your-project-id',
    storageBucket: 'your-project.appspot.com',
    messagingSenderId: 'your-sender-id',
    appId: 'your-app-id'
  },
  api: {
    baseUrl: 'http://localhost3000/api',
    gamesUrl: '/games',
    playersUrl: '/players',
    analyticsUrl: '/analytics'
  },
  features: {
    realTimeUpdates: true,
    recommendations: true,
    advancedCharts: true,
    exportFunctionality: false
  },
  chart: {
    updateInterval: 30000,
    maxDataPoints: 100,
    animationDuration: 1000
  },
  ui: {
    defaultTheme: 'light',
    autoRefreshInterval: 30,
    showDebugInfo: false
  }
};
