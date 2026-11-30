import { Title } from '@solidjs/meta'
import { clientOnly } from '@solidjs/web'

import type { PayjpCheckoutErrorPayload, PayjpCheckoutPayload } from '@/types'

const PayjpCheckoutClient = clientOnly(() => import('../components/PayjpCheckout'))

export default function Home() {
  const key = import.meta.env.VITE_PAYJP_PUBLIC_KEY

  const payjpCheckoutProps = {
    data: { key, text: 'クレジットカードで支払う', partial: 'true' },
    onSuccess,
    onError,
  }

  function onSuccess(payload: PayjpCheckoutPayload) {
    //console.log(payload)
    console.log(payload.token)
  }

  function onError(payload: PayjpCheckoutErrorPayload) {
    console.log(payload.message)
  }

  return (
    <main>
      <Title>Home - Solid App</Title>
      <PayjpCheckoutClient {...payjpCheckoutProps} fallback={<p>Loading...</p>} />
    </main>
  )
}
