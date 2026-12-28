/* The "looking for an alternance" notice. */
import { emailLink, meta } from '../../content';
import { alternanceText } from '../../resume/render';
import { say } from '../../ui/dialog';

/** The same notice hangs in the street and at 42. */
export function notice(): void {
  say('NOTICE', [{ title: meta.focus, text: alternanceText(), link: emailLink() }]);
}
