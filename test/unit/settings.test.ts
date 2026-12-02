import { settings } from '../../app/functions/settings';
import { describe, expect, it } from 'vitest';


describe("Check setting's functionality: ", () => {
  it('Set Pomodoro', () => {
    settings.set_defaultPomodoro(10);
    expect(settings.get_defaultPomodoro()).toBe(600);
  });

  it('Set Small break', () => {
    settings.set_smallBreak(5);
    expect(settings.get_smallBreak()).toBe(300);
  });

  it('Set Long break', () => {
    settings.set_longBreak(15);
    expect(settings.get_longBreak()).toBe(900);
  });
});



describe('LocalStorage saves the user\'s settings and loads them');
