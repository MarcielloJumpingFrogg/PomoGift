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
        <form><label for="PomodoroMinutes">Pomodoro Duration</label><br><input type="number" id="PomodoroMinutes" data-testid="pomodoroMinutesTestId" name="PomodoroMinutes"><br><label for="Small_break">Small Break Duration: </label><br><input type="number" id="Small_break"><br><label for="Long_break">Long Break Duration: </label><br><input type="number" id="Long_break"></form>
        <div class="c100 p34 center"><svg width="240" height="240" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" stroke-width="10"></circle>
            <circle cx="60" cy="60" r="50" fill="none" stroke="#2563eb" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" transform="rotate(-90 60 60)">
              <animate attributeName="stroke-dashoffset" to="314.16" from="314.16" dur="1.2" repeatCount="0"></animate>
            </circle>
          </svg>
          <h1 data-testid="displayPomodoroMinutes">25:00</h1><button>Start</button>
        </div>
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


