module.exports = {
  apps: [{
    name: 'apex-lite-api',
    cwd: './apps/api',
    script: 'dist/main.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'development',
      PORT: 3000,
      JWT_SECRET: 'Vishwarup312!!',
      POSTGRES_HOST: 'localhost',
      POSTGRES_PORT: 5432,
      POSTGRES_USER: 'apex',
      POSTGRES_PASSWORD: 'ApexSecure2024!',
      POSTGRES_DB: 'apex_lite'
    }
  }]
};
