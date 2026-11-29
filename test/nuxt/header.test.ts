import { expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import appHeader from "../../app/components/AppHeader.vue"

it('can also mount an app', async () => {
  const component = await mountSuspended(appHeader )
  expect(component.html()).toMatchInlineSnapshot(
		`
    "<a href="/"> Home </a>
    <a href="/pomodoro"> Pomodoro </a>
    <a href="/about-us"> About Us </a>"
  `
	)
})
