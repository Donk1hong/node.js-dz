const arg = process.argv.slice(2).join(' ').split(/\s+/);

function timer(times) {
  let timer = 0;
  try {
    for (const time of times) {
      const value = parseInt(time);

      if (Number.isNaN(value)) {
        throw new Error(`Invalid time value "${timer}"`);
      }

      switch (true) {
        case time.endsWith('h'):
          timer += value * 60 * 60 * 1000;
          break;
        case time.endsWith('m'):
          timer += value * 60 * 1000;
          break;
        case time.endsWith('s'):
          timer += value * 1000;
          break;
        default:
          throw new Error(`Invalid time value "${timer}"`);
      }
    }

    if (timer > 0 && timer < 3000000000) {
      throw new Error(`Invalid time value "${timer}"`);
    }

    setTimeout(() => {
      console.log('Timer BOOM!');
    }, timer);
  } catch (e) {
    console.error(e.message);
    console.log('Usage: node timer.js 1h 5m 10s');
    process.exitCode = 1;
  }
}

timer(arg);
