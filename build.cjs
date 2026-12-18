const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')

process.chdir(__dirname)
const read = file => fs.readFileSync(file, 'utf8')
const inline = file => fs.readFileSync(file, 'base64')
const modules = ['core', 'print', 'platform', 'shop', 'train', 'street', 'motion', 'details', 'post', 'audio', 'roam']
const script = esbuild.buildSync({
  stdin: { contents: modules.map(name => read('src/' + name + '.js')).join('\n'), resolveDir: __dirname },
  platform: 'browser', write: false, target: 'es2020', format: 'iife', bundle: true, minify: true,
  nodePaths: (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean)
}).outputFiles[0].text
const channels = ['summer', 'express', 'local', 'chime']
const audio = Object.fromEntries(channels.map(key => [key, inline('assets/audio/' + key + '.mp3')]))
const page = read('src/view.html')
  .replace('__SKY__', () => inline('assets/clouds.png'))
  .replace('__AUDIO__', () => JSON.stringify(audio))
  .replace('__SOURCE__', () => script.replace(/<\/script/gi, '<\\/script'))
  .replace('__LICENSE__', () => read('licenses/THREE-LICENSE.txt') + '\n' + read('licenses/RAPIER-LICENSE.txt'))
fs.writeFileSync('index.html', page)
console.log('index.html', Buffer.byteLength(page), 'bytes')
