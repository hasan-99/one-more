// After an account is deleted the session ends while the player is still on a private page. The
// private layout would send a signed-out visitor to sign-in; this flag tells it to go to the public
// start page instead. It is cleared as soon as a session exists again.
let leavingAfterDeletion = false;

export function markLeavingAfterDeletion(): void {
  leavingAfterDeletion = true;
}

export function clearLeavingAfterDeletion(): void {
  leavingAfterDeletion = false;
}

export function isLeavingAfterDeletion(): boolean {
  return leavingAfterDeletion;
}
