import type { WebToNativeMessage, NativeToWebMessage } from "@/types/native-bridge"

/**
 * Detects whether the page is running inside a React Native WebView.
 * The RN WebView injects `window.ReactNativeWebView` before any JS executes.
 */
export function isReactNativeWebView(): boolean {
  return typeof window !== "undefined" && !!window.ReactNativeWebView
}

/**
 * Send a typed message to the React Native wrapper.
 * No-ops silently when not running inside a WebView.
 */
export function sendToNative(message: WebToNativeMessage): void {
  if (!isReactNativeWebView()) return
  window.ReactNativeWebView!.postMessage(JSON.stringify(message))
}

/**
 * Subscribe to messages sent from React Native via `window.postMessage`.
 * Returns an unsubscribe function.
 */
export function onNativeMessage(
  handler: (message: NativeToWebMessage) => void
): () => void {
  if (typeof window === "undefined") return () => {}

  const listener = (event: MessageEvent) => {
    // Only handle string messages (from RN postMessage)
    if (typeof event.data !== "string") return
    try {
      const parsed = JSON.parse(event.data) as NativeToWebMessage
      if (parsed && typeof parsed.type === "string") {
        handler(parsed)
      }
    } catch {
      // Ignore non-JSON messages
    }
  }

  window.addEventListener("message", listener)
  return () => window.removeEventListener("message", listener)
}

/**
 * Request Apple Pay via the native bridge.
 * Returns a promise that resolves with a transaction ID or rejects on failure/cancel.
 */
export function requestApplePay(payload: {
  amount: number
  currency: string
  items: Array<{ name: string; price: number; quantity: number }>
}): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!isReactNativeWebView()) {
      reject(new Error("Apple Pay is only available in the mobile app"))
      return
    }

    const unsubscribe = onNativeMessage((msg) => {
      if (msg.type === "APPLE_PAY_SUCCESS") {
        unsubscribe()
        resolve(msg.payload.transactionId)
      } else if (msg.type === "APPLE_PAY_FAILED") {
        unsubscribe()
        reject(new Error(msg.payload.error))
      } else if (msg.type === "APPLE_PAY_CANCELLED") {
        unsubscribe()
        reject(new Error("Apple Pay was cancelled"))
      }
    })

    sendToNative({ type: "REQUEST_APPLE_PAY", payload })
  })
}
