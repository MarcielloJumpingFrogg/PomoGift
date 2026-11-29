import { expect, it, describe } from "vitest";
import PomodoroTimer from "~/components/PomodoroTimer.vue";
import { render } from "@testing-library/vue";

describe("Can mount the PomodoroTimer", () => {
  it("Can mount it:", async () => {
    const pomodoroTimer = render(PomodoroTimer);
    expect(pomodoroTimer.html()).toMatchInlineSnapshot(
      `
			"<div class="c100 p34 center"><svg width="240" height="240" viewBox="0 0 120 120">
			    <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" stroke-width="10"></circle>
			    <circle cx="60" cy="60" r="50" fill="none" stroke="#2563eb" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" transform="rotate(-90 60 60)">
			      <animate attributeName="stroke-dashoffset" to="314.16" from="314.16" dur="1.2" repeatCount="0"></animate>
			    </circle>
			  </svg>
			  <h1>25:00</h1><button>Start</button>
			</div>"
		`,
    );
  });
});
