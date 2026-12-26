const { execFileSync } = require('node:child_process');
function deploySha(cwd = __dirname) {
  try {
    const sha = execFileSync('git', ['rev-parse', '--verify', 'HEAD^{commit}'], {
      cwd, encoding: 'utf8', timeout: 3000
    }).trim();
    return /^[0-9a-f]{40}$/.test(sha) ? sha : undefined;
  } catch {
    return undefined;
  }
}
const release = deploySha();

module.exports = { apps:[{
  name:'gemtalk', cwd:__dirname, script:'server.js',
  env:{
    PORT:process.env.PORT || '62153',
    AGY_MODEL:process.env.AGY_MODEL || 'gemini-3.8-flash-low',
    ...(release ? { DEPLOY_SHA: release } : {})
  },
  time:true, max_memory_restart:'350M', kill_timeout:5000
}] };
