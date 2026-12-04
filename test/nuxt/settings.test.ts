import { expect, it, vi } from "vitest";
import Settings from "~/components/Settings.vue";
import { mount } from "@vue/test-utils";
import { renderSuspended } from "@nuxt/test-utils/runtime";
import { settings } from "~/functions/settings";

// vi.mock(import("../../app/functions/settings"), async (importOriginal) => {
//   const original = (await importOriginal()) as any;
//   const sett = new original.Settings();
//   return {
//     ...original,
//     settings: sett,
//   };
// });

it("RenderIt", async () => {
  const renderedPage = await renderSuspended(Settings);
  expect(renderedPage.html()).toMatchInlineSnapshot(
    `
    "<div id="test-wrapper">
      <form><label for="PomodoroMinutes">Pomodoro Duration</label><br><input type="number" id="PomodoroMinutes" data-testid="pomodoroMinutesTestId" name="PomodoroMinutes"><br><label for="Small_break">Small Break Duration: </label><br><input type="number" id="Small_break"><br><label for="Long_break">Long Break Duration: </label><br><input type="number" id="Long_break"></form><button>dev</button>
    </div>"
  `,
  );
});


it("The default value of the pomodoro", () => {
  const wrapper1 = mount(Settings);
  const input1 = wrapper1.get("#PomodoroMinutes") as any; // error in typescript: VueNode<Element> does not contain type value. and i cannot extend the VueNode Type
  expect(input1.element.value).toBe("25");
});

it("Change the pomodoro timer", async () => {
  settings.set_defaultPomodoro(10);
  const wrapper = mount(Settings);
  const input = wrapper.get("#PomodoroMinutes") as any; // error in typescript: VueNode<Element> does not contain type value. and i cannot extend the VueNode Type
  expect(input.element.value).toBe("10");
});
