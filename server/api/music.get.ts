import fs from 'fs'

export default defineEventHandler((event) => {
	return fs.createReadStream('./public/ignoreGit/Lofi/High At The Planetarium/Harris Heller - Path Less Traveled.wav')
})
