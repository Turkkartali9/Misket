import fs from 'node:fs'
import {build} from 'esbuild'
const html=fs.readFileSync('public/index.html','utf8')
const start=html.indexOf('<style>')+7, fonts=html.indexOf('@font-face'),js=html.indexOf('<script>',fonts)+8
if(start<7||fonts<0||js<8)throw Error('HTML şablonu eksik')
const bundle=await build({stdin:{contents:"import {createRoot} from 'react-dom/client';import Home from './src/page';createRoot(document.getElementById('app')).render(<Home/>)",loader:'tsx',resolveDir:process.cwd()},bundle:true,write:false,jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'}})
fs.writeFileSync('public/index.html',html.slice(0,start)+fs.readFileSync('src/globals.css','utf8')+html.slice(fonts,js)+bundle.outputFiles[0].text+'</script></body></html>')


const pages = await build({stdin:{contents:"import {createRoot} from 'react-dom/client';import Home from './src/pages-client';createRoot(document.getElementById('app')).render(<Home/>)",loader:'tsx',resolveDir:process.cwd()},bundle:true,write:false,jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'}})
const api = 'https://misket-oyun-62.publicecho257.chatgpt.site/api'
fs.mkdirSync('docs',{recursive:true})
const shell=html.slice(0,start)+fs.readFileSync('src/globals.css','utf8')+html.slice(fonts,js)
fs.writeFileSync('docs/index.html',shell.replace('window.MISKET_API=""','window.MISKET_API="'+api+'"')+pages.outputFiles[0].text+'</script></body></html>')
