import { useLanguageStore } from './language-store';
import { STORY } from './story';

export function useStory() {
  return STORY[useLanguageStore((s) => s.language)];
}
