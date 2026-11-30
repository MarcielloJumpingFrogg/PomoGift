import { expect, it, vi } from "vitest";
import Settings from "~/components/Settings.vue";
import { mount } from "@vue/test-utils";
import { renderSuspended } from "@nuxt/test-utils/runtime";
import { settings } from "~/functions/settings";

vi.mock("../../app/functions/settings", async (importOriginal) => {
  const original = importOriginal();
  return {
    settings: {
      ...original,
      getCurrentUsedTimer: vi.fn(() => {
        return 600;
      }),
      getDefaultPomodoro: vi.fn(() => {
        return 600;
      }),
      getSmallBreak: vi.fn(() => {
        return 60;
      }),
      getLongBreak: vi.fn(() => {
        return 120;
      }),
    },
  };
});

it("RenderIt", async () => {
  console.log(settings);
  const renderedPage = await renderSuspended(Settings);
  expect(renderedPage.html()).toMatchInlineSnapshot(
    `
    "<div id="test-wrapper">
      <form><label for="PomodoroMinutes">Pomodoro Duration</label><br><input type="number" id="PomodoroMinutes" data-testid="pomodoroMinutesTestId" name="PomodoroMinutes"><br><label for="Small_break">Small Break Duration: </label><br><input type="number" id="Small_break"><br><label for="Long_break">Long Break Duration: </label><br><input type="number" id="Long_break"></form>
    </div>"
  `,
  );
});

it("The value of the default pomodoro", async () => {
  const wrapper = mount(Settings);
  const input = wrapper.get("#PomodoroMinutes") as any; // error in typescript: VueNode<Element> does not contain type value. and i cannot extend the VueNode Type
  expect(input.element.value).toBe("25");
});
