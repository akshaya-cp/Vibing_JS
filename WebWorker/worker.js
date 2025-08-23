let count = 0;

function timedCount() {
  count += 1;
  postMessage(count);  // Send message back to main thread
  setTimeout(timedCount, 1000);  // Call every second
}

timedCount();