import { expect, it, describe } from "vitest";
import PomodoroTimer from "~/components/PomodoroTimer.vue";
import { fireEvent, render, screen } from "@testing-library/vue";
import Pomodoro from "~/pages/pomodoro.vue";

describe("Can mount the PomodoroTimer", () => {
  it("Can mount it:", async () => {
    const pomodoroTimer = render(PomodoroTimer);
    expect(pomodoroTimer.html()).toMatchInlineSnapshot(
      `
      "<div class="c100 p34 center"><svg width="240" height="240" viewBox="0 0 120 120">
          <g>
            <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" stroke-width="10"></circle>
            <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(0, 0, 0)" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" transform="rotate(-90 60 60)"></circle>
          </g>
          <foreignObject width="100%" height="100%" dominant-baseline="middle" text-anchor="middle">
            <div class="flex justify-center items-center h-full w-full flex-col">
              <h1 data-testid="displayPomodoroMinutes" style="font-size: 30px;">25:00</h1>
            </div>
          </foreignObject>
        </svg><button>Start</button></div>"
    `,
    );
  });
});

// describe("Can edit the pomodoroTimer: ", () => {
//   it("The value of the default pomodoro", async () => {
// 		const pomodoroTimer = render(Pomodoro)
// 		const duration = screen.getByLabelText('Pomodoro Duration')
// 		console.log(duration.value)
//
// 		await fireEvent.update(duration, '10')
// 		expect(screen.getByTestId("displayPomodoroMinutes").value).toBe(10)
//   });
// });
