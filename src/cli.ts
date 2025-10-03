import { Command } from 'commander';
import { appName } from '@/config';
import logger from '@/common/logger';

const program = new Command();

program
  .name(appName)
  .description('CLI for app')
  .version('0.0.1');

program.command('hello').action(async () => {
  logger.info(`Hello, world! from ${appName}`);
});

program.parseAsync(process.argv).catch((err) => {
  console.error(err);
  process.exit(1);
});
