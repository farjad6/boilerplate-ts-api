import winston, { Logger } from 'winston';
import { appName } from '@/config';

const { combine, timestamp, printf, json, colorize, errors, splat } = winston.format;

// In production, we want a standard JSON logger but in dev we want a pretty console logger
const useFormat = combine(
  winston.format((info) => {
    let level = info.level.toUpperCase();
    if (level === 'VERBOSE') {
      level = 'DEBUG';
    }

    info['severity'] = level;
    delete (info as { [key: string]: unknown }).level;
    return info;
  })(),
  json(),
);

let format: winston.Logform.Format;
if (process.env.NODE_ENV === 'production') {
  format = combine(errors({ stack: true, cause: true }), timestamp(), splat(), useFormat);
} else {
  format = combine(
    errors({ stack: true, cause: true }),
    colorize(),
    timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
    splat(),
    printf((info: winston.Logform.TransformableInfo) => {
      const { timestamp, level, message, stack, ...meta } = info;

      let metaString = '';
      if (meta) {
        if (meta instanceof Error) {
          // If meta is an error, format it appropriately
          metaString = `\n${meta.stack}`;
        } else if (typeof meta === 'object') {
          // If meta is an object, pretty print it
          metaString = `\n${JSON.stringify(meta, null, 2)}`;
        } else {
          // Otherwise, just include the meta as is
          metaString = `\n${String(meta)}`;
        }
      }

      return `[${timestamp}] ${level}: ${message} ${stack ? stack : ''} ${metaString}`;
    }),
  );
}
const transports: winston.transport[] = [
  new winston.transports.Console({
    format,
  }),
];

const logger = winston.createLogger({
  levels: winston.config.syslog.levels,
  level: process.env.LOG_LEVEL || 'info',
  defaultMeta: { service: appName },
  transports: transports,
  exceptionHandlers: transports,
  rejectionHandlers: transports,
});

export default logger;

// To be used when mocking the logger to quiet down logging during tests
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mockLogger(_message: any): Logger {
  return {} as Logger;
}
