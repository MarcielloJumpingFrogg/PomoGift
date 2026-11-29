import { expect, it } from "vitest";
import Settings from "~/components/Settings.vue";
import { mockNuxtImport, renderSuspended } from "@nuxt/test-utils/runtime";

// mockNuxtImport("ref", () => {
//   return () => {
//     return "10";
//   };
// });

it("RenderIt", async () => {
  const renderedPage = await renderSuspended(Settings);
  expect(renderedPage.html()).toMatchInlineSnapshot(
    `
    "<div id="test-wrapper">
      <form><label for="PomodoroMinutes">Pomodoro Duration</label><br><input type="number" id="PomodoroMinutes" data-testid="pomodoroMinutesTestId"><br><label for="Small_break">Small Break Duration: </label><br><input type="number" id="Small_break"><br><label for="Long_break">Long Break Duration: </label><br><input type="number" id="Long_break"></form>
    </div>"
  `,
  );

});
