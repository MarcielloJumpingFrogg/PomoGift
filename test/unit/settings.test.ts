import { settings } from "../../app/functions/settings"
import {describe, expect, it} from "vitest"

describe("Check setting's functionality: ", () => {
	it("Set minutes and convert to seconds :", () => {
		settings.setDefaultPomodoro(10)
		expect(settings.getDefaultPomodoro()).toBe(600)
	})
})
