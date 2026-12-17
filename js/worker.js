// Web Worker chạy Python (Pyodide). Chạy trong worker để có thể dừng code bị lặp vô hạn.
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(PYODIDE_URL + "pyodide.js");

let pyodideReady = (async () => {
  const py = await loadPyodide({ indexURL: PYODIDE_URL });
  const harness = await (await fetch("harness.py")).text();
  py.runPython(harness);
  return py;
})();

const loadedPkgs = new Set();

self.onmessage = async (e) => {
  const { id, code, tests, mode, packages } = e.data;
  try {
    const py = await pyodideReady;
    for (const p of packages || []) {
      if (!loadedPkgs.has(p)) {
        self.postMessage({ id, status: "loading", msg: `Đang tải thư viện ${p}...` });
        await py.loadPackage(p);
        loadedPkgs.add(p);
      }
    }
    // stdout của người dùng
    let stdout = [];
    py.setStdout({ batched: (s) => { if (stdout.length < 200) stdout.push(s); } });
    py.globals.set("__code", code);
    py.globals.set("__tests", JSON.stringify(tests));
    py.globals.set("__mode", mode || "exact");
    const out = py.runPython("run_tests(__code, json.loads(__tests), __mode)");
    self.postMessage({ id, status: "done", data: JSON.parse(out), stdout: stdout.join("\n") });
  } catch (err) {
    self.postMessage({ id, status: "error", msg: String(err) });
  }
};

pyodideReady.then(() => self.postMessage({ status: "ready" }))
  .catch((err) => self.postMessage({ status: "fatal", msg: String(err) }));
