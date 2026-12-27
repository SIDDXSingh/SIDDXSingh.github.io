export type JourneyStep = {
  id: string;
  title: string;
  description: string;
  methods?: string[];
};

export const journeySteps: JourneyStep[] = [
  {
    id: 'merchant',
    title: 'Merchant checkout',
    description: 'Customer pays with a card at an online merchant or in-app checkout.',
  },
  {
    id: '3ds',
    title: '3-D Secure',
    description: 'Payment is routed through EMV 3DS. Directory server and ACS evaluate the transaction.',
  },
  {
    id: 'acs',
    title: 'Wibmo ACS',
    description:
      'Issuer ACS decides frictionless success or challenge. ACS owns the existing protocol engine; new methods plug into this lifecycle.',
  },
  {
    id: 'methods',
    title: 'Challenge method',
    description: 'Depending on issuer, card, and channel, the customer may authenticate via:',
    methods: ['SMS OTP', 'FlashPay biometric', 'WebAuthn passkey', 'ICICI iMobile push', 'HDFC Kavach in-app'],
  },
  {
    id: 'result',
    title: 'Result & fallback',
    description:
      'Authentication succeeds or fails. OTP remains the fallback when a preferred method is unavailable, times out, or is declined.',
  },
];