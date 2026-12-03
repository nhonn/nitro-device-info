/** A registered listener. Call `remove` to stop receiving events. */
export interface ListenerSubscription {
  remove: () => void
}
