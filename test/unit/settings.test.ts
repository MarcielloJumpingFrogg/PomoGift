import { settings } from '../../app/functions/settings';
import { describe, expect, it } from 'vitest';

const second = 1000

describe("Check setting's functionality: ", () => {
  it('Set Pomodoro', () => {
    settings.setDefaultPomodoro(10);
    expect(settings.getDefaultPomodoro()).toBe(600);
  });

  it('Set Small break', () => {
    settings.setSmallBreak(5);
    expect(settings.getSmallBreak()).toBe(300);
  });

  it('Set Long break', () => {
    settings.setLongBreak(15);
    expect(settings.getLongBreak()).toBe(900);
  });
});



describe('LocalStorage saves the user\'s settings and loads them');
