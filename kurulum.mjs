import { spawnSync } from 'node:child_process'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import { randomBytes } from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const [major,minor]=process.versions.node.split('.').map(Number)
if(major<22||major===22&&minor<13){
 console.error("Güncel Node.js LTS sürümünü kur. https://nodejs.org/");process.exit(1)
}
function run(args){
 const r=spawnSync(process.platform==='win32'?'npx.cmd':'npx',['--yes','wrangler@4.92.0',...args],{
  stdio:'inherit',shell:process.platform==='win32',env:{...process.env,WRANGLER_SEND_METRICS:'false',WRANGLER_LOG_PATH:'.wrangler/logs/session.log'}
 })
 if(r.error||r.status!==0){console.error('İşlem tamamlanamadı. Yukarıdaki mesajı kontrol et.');process.exit(1)}
}
const mode=process.argv[2]
if(mode==='yerel'){
 console.log('Sunucu hazır olduğunda http://127.0.0.1:8796 adresini aç. Durdurmak için Ctrl+C.')
 run(['dev','--local','--ip','127.0.0.1','--port','8796','--inspector-port','0'])
}else if(mode==='kontrol'){
 run(['deploy','--dry-run'])
}else if(mode==='yayin'){
 console.log('Misket • Ücretsiz hesap kurulumu\nBu adım siteyi herkese açık bir workers.dev adresinde yayınlar.')
 console.log('Yalnızca yeni, ücretsiz bir Cloudflare hesabı kullan. Ödeme veya yükseltme ekranı çıkarsa dur.')
 console.log('Bu araç hesabının planını otomatik okuyamaz. Planı panelden sen doğrulamalısın.')
 const rl=createInterface({input:process.stdin,output:process.stdout})
 const answer=await rl.question('Workers planın Free ise ve yayınlamak istiyorsan UCRETSIZ yazıp Enter tuşuna bas. ')
 rl.close()
 if(answer.trim()!=='UCRETSIZ'){console.log('Yayın iptal edildi.');process.exit(0)}
 if(process.env.CLOUDFLARE_API_TOKEN||process.env.CLOUDFLARE_API_KEY||process.env.CLOUDFLARE_ACCOUNT_ID){console.error('Kayıtlı Cloudflare ortam değişkenleri bulundu. Yanlış hesaba yayın yapmamak için duruldu.');process.exit(1)}
 run(['login'])
 const file='wrangler.toml'
 let config=fs.readFileSync(file,'utf8')
 if(config.startsWith('name = "misket-oyun"')){
   config=config.replace('name = "misket-oyun"','name = "misket-oyun-'+randomBytes(4).toString('hex')+'"')
   fs.writeFileSync(file,config)
 }
 run(['deploy'])
 console.log('Yayın tamamlandı. Yukarıdaki workers.dev bağlantısını paylaş. Güncellemeler için bu klasörü sakla.')
}else console.log('node kurulum.mjs yerel | kontrol | yayin')
