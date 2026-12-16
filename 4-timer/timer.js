const arg = process.argv.slice(2);

function timer(times) {
  let timer = 0;
  for (const time of times) {
    switch (true) {
      case time.endsWith('h'):
        timer += parseInt(time) * 60 * 60 * 1000;
        break;
      case time.endsWith('m'):
        timer += parseInt(time) * 60 * 1000;
        break;
      case time.endsWith('s'):
        timer += parseInt(time) * 1000;
        break;
    }
  }

  setTimeout(() => {
    console.log('Тамер закончился!');
  }, timer);
}

timer(arg);
