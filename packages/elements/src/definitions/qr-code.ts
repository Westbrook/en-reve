import type { ElementDefinition } from '@en-reve/primitives/interactions/registration.js';
import { EnQrCode } from '../qr-code.js';

export const qrCodeDefinition = { tagName: 'en-qr-code', elementClass: EnQrCode } as const satisfies ElementDefinition;
