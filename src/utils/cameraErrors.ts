export function isBenignCameraError(message: string): boolean {
  const normalized = message.toLowerCase();

  return (
    normalized.includes('torch') ||
    normalized.includes('operationcanceled') ||
    normalized.includes('camera is not active') ||
    normalized.includes('cameracontrol')
  );
}
