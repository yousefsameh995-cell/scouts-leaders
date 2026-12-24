// بيكتب إعدادات Capacitor: التطبيق بيفتح الموقع المنشور على GitHub Pages، فأي تحديث بيوصل لوحده
const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'yousefsameh995-cell/scouts-leaders').split('/');
const url = process.env.APP_URL || `https://${owner.toLowerCase()}.github.io/${repo}/`;
require('fs').writeFileSync('capacitor.config.json', JSON.stringify({
  appId: 'org.marmina.leaders',
  appName: 'قادة مارمينا',
  webDir: 'site',
  server: { url, androidScheme: 'https' },
  android: { backgroundColor: '#1a1646' }
}, null, 2));
console.log('APP URL:', url);
