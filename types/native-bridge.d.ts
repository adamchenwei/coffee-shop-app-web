/**
 * Type declarations for React Native WebView bridge communication.
 * When the Next.js site is loaded inside a React Native WebView,
 * `window.ReactNativeWebView` is injected by the native container.
 */

// ---- Messages: Web -> React Native ----

export type WebToNativeMessage =
  | {
    type: "REQUEST_APPLE_PAY"
    payload: {
      amount: number
      currency: string
      items: Array<{ name: string; price: number; quantity: number }>
    }
  }
  | { type: "REQUEST_PUSH_PERMISSION" }
  | { type: "REGISTER_PUSH_TOKEN"; payload: { token: string } }
  | { type: "ORDER_PLACED"; payload: { orderId: string; total: number } }
  | { type: "NAVIGATION"; payload: { screen: string; params?: Record<string, unknown> } }
  | { type: "AUTH_READY"; userId: string; email: string; name: string }
  | { type: "USER_LOGGED_OUT" }
  | { type: "STORE_SESSION_TOKEN"; token: string }
  | { type: "REQUEST_BIOMETRIC_STATUS" }
  | { type: "ENABLE_BIOMETRIC" }
  | { type: "DISABLE_BIOMETRIC" }
  | { type: "INITIATE_CHECKOUT"; orderData: CheckoutData }

// ---- Messages: React Native -> Web ----

export type NativeToWebMessage =
  | { type: "APPLE_PAY_SUCCESS"; payload: { transactionId: string } }
  | { type: "APPLE_PAY_FAILED"; payload: { error: string } }
  | { type: "APPLE_PAY_CANCELLED" }
  | { type: "PUSH_TOKEN"; payload: { token: string; platform: "ios" | "android" } }
  | {
    type: "NOTIFICATION_RECEIVED"
    payload: { title: string; body: string; data?: Record<string, unknown> }
  }
  | { type: "DEEP_LINK"; payload: { url: string } }
  | { type: "BIOMETRIC_AVAILABLE"; available: boolean }
  | { type: "RESUME_SESSION"; token: string }
  | { type: "APP_FOREGROUNDED" }
  | { type: "APP_BACKGROUNDED" }
  | { type: "PAYMENT_SUCCESS"; orderId: string; transactionId: string }
  | { type: "PAYMENT_FAILED"; orderId: string; error: string }

// ---- Shared Types ----

export interface CheckoutData {
  orderId: string
  itemName: string
  total: number
  currency: string
}

// ---- Augment global Window ----

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void
    }
  }
}
