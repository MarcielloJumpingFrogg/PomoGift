class Music {
	#muted: boolean;
	#volume: number
	#track: string
	#playing: boolean
	constructor() {
		this.#muted = true
		this.#volume = 30
		this.#track = ''
		this.#playing = false
	}


	get_muted() {
		return this.#muted
	}
	toggle_muted() {
		this.#muted = !this.#muted
	}

	get_playing() {
		return this.#playing
	}

	_toggle_playing() {
		this.#playing = !this.#playing
	}

	get_volume():number {
		return this.#volume
	}

	_set_volume(newVolume: number) {
		if(newVolume > 99) {
			throw new Error('volume too high')
		}
		this.#volume = newVolume
	}

	get_track() {
		return this.#track
	}

	_set_track(newTrack: string) {
		this.#track = newTrack
	}

}


const _shutUp = new Music()
