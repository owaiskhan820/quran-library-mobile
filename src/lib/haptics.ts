import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";

// Thin, failure-proof wrappers: haptics are a nicety and must never throw
// (or do anything on the web build).
const native = () => Capacitor.isNativePlatform();

export const hapticLight = () => {
  if (native()) Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
};
export const hapticMedium = () => {
  if (native()) Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
};
export const hapticSelection = () => {
  if (native()) Haptics.selectionStart().then(() => Haptics.selectionEnd()).catch(() => {});
};
export const hapticSuccess = () => {
  if (native()) Haptics.notification({ type: NotificationType.Success }).catch(() => {});
};
export const hapticWarning = () => {
  if (native()) Haptics.notification({ type: NotificationType.Warning }).catch(() => {});
};
