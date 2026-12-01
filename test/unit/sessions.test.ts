import { describe, expect, it, vi } from 'vitest';
import { session } from '../../app/functions/sessions';
import type {timerBehaviour, possible_timers} from '../../app/types/sessions'

// let sessionCurrentBehaviour:possible_timers = 'pomodoro'
// let sessionPomodoroBehaviour: pomodoroBehaviour = 'stop'
// vi.doMock('../../app/functions/settings', () => {
//   return {
//     settings: {
// 			getCurrentBehaviours: sessionCurrentBehaviour;
// 			pomodoroBehaviour: sessionPomodoroBehaviour
// 		},
//   };
// });

describe('Session with all PomodoroBehaviours', () => {
  it('Session with Pomodoro:stop', () => {
		session.set_pomodoroBehaviour('stop')
	
		session.nextSession()
  });
});
