"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import type { WebToNativeMessage, NativeToWebMessage } from "@/types/native-bridge"
import { isReactNativeWebView, sendToNative, onNativeMessage } from "@/lib/native-bridge"

type MessageHandler = (message: NativeToWebMessage) => void

/**
 * React hook for communicating with a React Native WebView wrapper.
 *
 * Provides:
 * - `isNative` — whether the page is inside a RN WebView
 * - `send` — send a typed message to RN
 * - `lastMessage` — the most recent message received from RN
 * - `subscribe` — register a handler for specific message types
 * - `biometricAvailable` — whether biometric auth is available on device
 * - `sendAuthReady` — notify native shell that user is authenticated
 * - `sendLogout` — notify native shell that user logged out
 */
export function useNativeBridge() {
  const [isNative, setIsNative] = useState(false)
  const [lastMessage, setLastMessage] = useState<NativeToWebMessage | null>(null)
  const [biometricAvailable, setBiometricAvailable] = useState(false)
  const handlersRef = useRef<Set<MessageHandler>>(new Set())

  useEffect(() => {
    setIsNative(isReactNativeWebView())

    const unsubscribe = onNativeMessage((msg) => {
      setLastMessage(msg)
      handlersRef.current.forEach((handler) => handler(msg))

      if (msg.type === "BIOMETRIC_AVAILABLE") {
        setBiometricAvailable(msg.available)
      }
    })

    if (isReactNativeWebView()) {
      sendToNative({ type: "REQUEST_PUSH_PERMISSION" })
    }

    return unsubscribe
  }, [])

  const send = useCallback((message: WebToNativeMessage) => {
    sendToNative(message)
  }, [])

  const subscribe = useCallback((handler: MessageHandler) => {
    handlersRef.current.add(handler)
    return () => {
      handlersRef.current.delete(handler)
    }
  }, [])

  const sendAuthReady = useCallback(
    (userId: string, email: string, name: string) => {
      sendToNative({ type: "AUTH_READY", userId, email, name })
    },
    []
  )

  const sendLogout = useCallback(() => {
    sendToNative({ type: "USER_LOGGED_OUT" })
  }, [])

  const storeSessionToken = useCallback((token: string) => {
    sendToNative({ type: "STORE_SESSION_TOKEN", token })
  }, [])

  return {
    isNative,
    send,
    lastMessage,
    subscribe,
    biometricAvailable,
    sendAuthReady,
    sendLogout,
    storeSessionToken,
  }
}
