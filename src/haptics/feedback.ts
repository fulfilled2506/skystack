import * as Haptics from 'expo-haptics';
import type { PlaceKind } from '../game/types';

export async function feedbackForPlace(kind: PlaceKind, enabled: boolean): Promise<void> {
  if (!enabled) return;
  try {
    if (kind === 'perfect') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (kind === 'placed') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  } catch {
    // Web or devices without a vibrator should not crash the game loop.
  }
}

export async function feedbackSelect(enabled: boolean): Promise<void> {
  if (!enabled) return;
  try {
    await Haptics.selectionAsync();
  } catch {
    // ignore
  }
}
