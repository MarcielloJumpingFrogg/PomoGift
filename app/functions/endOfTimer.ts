import { settings } from "./settings";

export function endOfTimer() {
  const behaviourFinished = settings.getCurrentActivity();
  console.log(behaviourFinished);
}
