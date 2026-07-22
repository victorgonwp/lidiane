const { execSync } = require('child_process');
const path = require('path');

const repoPath = 'C:\\tmp\\OneDrive\\Victor\\Meus Negócios\\Micro-Autoridade\\@lidiane\\lidiane-repo';
const git = 'git';

function run(cmd) {
  console.log('> ' + cmd);
  const result = execSync(cmd, {
    cwd: repoPath,
    stdio: 'inherit',
    shell: true
  });
}

try {
  run(`${git} add .`);
  run(`${git} commit -m "Atualiza landing page: carrossel de resultados e corrige caminhos das imagens"`);
  run(`${git} push origin main`);
  console.log('Deploy enviado com sucesso para o GitHub.');
} catch (err) {
  console.error('Erro durante o deploy:', err.message);
  process.exit(1);
}
