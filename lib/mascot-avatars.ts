/** Gender-neutral mascot pool for Blueprint profile images. */
export const MASCOT_AVATARS = [
  "avatar-1.png",
  "avatar-2.png",
  "avatar-3.png",
  "avatar-4.png",
  "avatar-5.png",
  "avatar-6.png",
  "avatar-7.png",
  "avatar-8.png",
  "avatar-9.png",
  "avatar-10.png",
] as const;

export const DEFAULT_MASCOT_AVATAR = MASCOT_AVATARS[0];

export function pickRandomMascotAvatar(): string {
  return MASCOT_AVATARS[Math.floor(Math.random() * MASCOT_AVATARS.length)];
}
