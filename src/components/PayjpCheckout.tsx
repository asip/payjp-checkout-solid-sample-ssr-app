import { onSettled, createUniqueId } from 'solid-js'

import type { PayjpCheckoutPayload, PayjpCheckoutErrorPayload } from '@/types'

interface PayjpCheckoutResponse {
  // card: any
  // created: number
  id: string
  // livemode: boolean
  // object: string
  // used: boolean
}

interface PayjpCheckoutErrorResponse {
  // code: stringa
  message: string
  // status: number // http (response) status code
  // type: string
}

interface DataProperties {
  key: string
  partial?: string
  text?: string
  submitText?: string
  tokenName?: string
  previousToken?: string
  lang?: string
  namePlaceholder?: string
  tenant?: string
}

declare global {
  interface Window {
    payjpCheckoutOnCreated: ((response: PayjpCheckoutResponse) => void) | null
    payjpCheckoutOnFailed:
      | ((statusCode: number, errorResponse: PayjpCheckoutErrorResponse) => void)
      | null
    // alert: () => void
    PayjpCheckout: unknown | null
  }
}

interface PayjpCheckoutProps {
  className?: string
  data: DataProperties
  onSuccess: (payload: PayjpCheckoutPayload) => void
  onError: (payload: PayjpCheckoutErrorPayload) => void
}

function PayjpCheckout(props: PayjpCheckoutProps) {
  const payjpCheckoutId = createUniqueId()

  const onCreated = (response: PayjpCheckoutResponse) => {
    const payload: PayjpCheckoutPayload = { token: response.id }
    props.onSuccess(payload)
  }

  const onFailed = (statusCode: number, errorResponse: PayjpCheckoutErrorResponse) => {
    const payload: PayjpCheckoutErrorPayload = { statusCode, message: errorResponse.message }
    props.onError(payload)
  }

  onSettled(() => {
    // const windowAlertBackUp = window.alert
    window.payjpCheckoutOnCreated = onCreated
    window.payjpCheckoutOnFailed = onFailed
    /*
    PAY.JP の checkout から呼ばれる window.alert を無効化
    // カード情報が不正のときに window.alert が payjp の checkout から呼ばれるため
    window.alert = () => {}
    */

    //console.log(props)

    const script = document.createElement('script')
    script.src = 'https://checkout.pay.jp/'
    script.classList.add(props.className ?? 'payjp-button')
    script.dataset.onCreated = 'payjpCheckoutOnCreated'
    script.dataset.onFailed = 'payjpCheckoutOnFailed'
    script.dataset.key = props.data.key
    script.dataset.partial = props.data.partial ?? 'false'
    if (props.data.text) script.dataset.text = props.data.text
    if (props.data.submitText) script.dataset.submitText = props.data.submitText
    if (props.data.tokenName) script.dataset.tokenName = props.data.tokenName
    if (props.data.previousToken) script.dataset.previousToken = props.data.previousToken
    if (props.data.lang) script.dataset.lang = props.data.lang
    if (props.data.namePlaceholder) script.dataset.namePlaceholder = props.data.namePlaceholder
    if (props.data.tenant) script.dataset.tenant = props.data.tenant

    const payjpCheckoutElement = document.getElementById(payjpCheckoutId)
    payjpCheckoutElement?.appendChild(script)

    return () => {
      // すでに https://checkout.pay.jp/ の checkout.js が実行済みで、script タグを削除しているだけ
      payjpCheckoutElement?.removeChild(script)
      window.payjpCheckoutOnCreated = null
      window.payjpCheckoutOnFailed = null
      // window.alert = windowAlertBackUp
      window.PayjpCheckout = null
    }
  })

  return <div id={payjpCheckoutId} />
}

export default PayjpCheckout
