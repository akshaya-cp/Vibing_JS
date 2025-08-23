let worker;

function startWorker() {
  if (typeof Worker !== "undefined") {
    if (!worker) {
      worker = new Worker("worker.js");
    }

    worker.onmessage = function(event) {
      document.getElementById("counter").innerText = event.data;
    };
  } else {
    alert("Web Workers are not supported in your browser.");
  }
}

function stopWorker() {
  if (worker) {
    worker.terminate();
    worker = undefined;
  }
}