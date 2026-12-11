import { describe, expect, it } from "vitest";
import { mountSuspended, renderSuspended } from "@nuxt/test-utils/runtime";
import App from "~/app.vue";
import { fireEvent, screen } from "@testing-library/vue";

describe("Mounting App in suspended mode", () => {
  it("Mounting App on Home Page", async () => {
    const app = await mountSuspended(App);
    expect(app.html()).toMatchInlineSnapshot(
      `
		"<div><a href="/"> Home </a><a href="/pomodoro"> Pomodoro </a><a href="/about-us"> About Us </a>
		  <h1>Hello, World!</h1>
		  <footer></footer>
		</div>"
	`,
    );
  });

  it("Mounting App on Pomodoro", async () => {
    const app = await mountSuspended(App, { route: "/pomodoro" });
    expect(app.html()).toMatchInlineSnapshot(
      `
      "<div><a href="/"> Home </a><a href="/pomodoro"> Pomodoro </a><a href="/about-us"> About Us </a>
        <h1>Pomodoro</h1>
        <form><label for="PomodoroMinutes">Pomodoro Duration</label><br><input type="number" id="PomodoroMinutes" data-testid="pomodoroMinutesTestId" name="PomodoroMinutes"><br><label for="Small_break">Small Break Duration: </label><br><input type="number" id="Small_break"><br><label for="Long_break">Long Break Duration: </label><br><input type="number" id="Long_break"></form><button>dev</button>
        <div class="c100 p34 center"><svg width="240" height="240" viewBox="0 0 120 120">
            <g>
              <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" stroke-width="10"></circle>
              <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(0, 0, 0)" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" transform="rotate(-90 60 60)"></circle>
            </g>
            <foreignObject width="100%" height="100%" dominant-baseline="middle" text-anchor="middle">
              <div class="flex justify-center items-center h-full w-full flex-col">
                <h1 data-testid="displayPomodoroMinutes" style="font-size: 30px;">25:00</h1>
              </div>
            </foreignObject>
          </svg><button>Start</button></div>
        <div><audio controls="">
            <source src="/ignoreGit/Lofi/High At The Planetarium/Harris Heller - Path Less Traveled.wav" type="audio/wav">
          </audio></div>
        <footer></footer>
      </div>"
    `,
    );
  });

  it("Mounting App on About Us", async () => {
    const app = await mountSuspended(App, { route: "/about-us" });
    expect(app.html()).toMatchInlineSnapshot(`
      "<div><a href="/"> Home </a><a href="/pomodoro"> Pomodoro </a><a href="/about-us"> About Us </a>
        <p>Temp text about us</p>
        <footer></footer>
      </div>"
    `);
  });
});


