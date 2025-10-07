export const environment = {
  production: true,
  firebase: {
    // Add your production Firebase configuration here
    apiKey: 'your-production-api-key',
    authDomain: 'your-production-project.firebaseapp.com',
    projectId: 'your-production-project-id',
    storageBucket: 'your-production-project.appspot.com',
    messagingSenderId: 'your-production-sender-id',
    appId: 'your-production-app-id'
  },
  api: {
    baseUrl: 'https://your-api-domain.com/api',
    gamesUrl: '/games',
    playersUrl: '/players',
    analyticsUrl: '/analytics'
  },
  features: {
    realTimeUpdates: true,
    recommendations: true,
    advancedCharts: true,
    exportFunctionality: true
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
