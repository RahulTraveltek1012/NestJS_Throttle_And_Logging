import { Throttle } from '@nestjs/throttler';

export const makeCustomThrottler = (ttl: number, limit: number) => 
  Throttle({default: {
  limit: limit,
  ttl: ttl
}})


export const ShortThrottle = () => makeCustomThrottler(5000, 3);

export const MediumThrottle = () => makeCustomThrottler(10000, 5);