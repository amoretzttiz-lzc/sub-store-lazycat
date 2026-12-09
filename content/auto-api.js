(() => {
  try {
    const runtime = typeof __LZC_INJECT_RUNTIME__ !== "undefined" ? __LZC_INJECT_RUNTIME__ : {};
    if (runtime.executedBefore) return;
    const key = "hostAPI";
    const origin = window.location.origin.replace(/\/$/, "");
    const raw = localStorage.getItem(key);
    let data = { current: "", apis: [] };
    if (raw) {
      try { data = JSON.parse(raw) || data; } catch (_) {}
    }
    const apis = Array.isArray(data.apis) ? data.apis : [];
    const currentItem = apis.find((a) => a && a.name === data.current);
    const needFix = !currentItem || !currentItem.url || currentItem.url.includes("sub.store");
    if (needFix) {
      let existing = apis.find((a) => a && a.url === origin);
      if (!existing) {
        existing = { name: "LazyCat", url: origin };
        apis.unshift(existing);
      }
      localStorage.setItem(key, JSON.stringify({ current: existing.name, apis }));
      localStorage.setItem("backendConfigured", "true");
      localStorage.setItem("magicPathConfigured", "true");
      if (!sessionStorage.getItem("lzcSubStoreAutoReloaded")) {
        sessionStorage.setItem("lzcSubStoreAutoReloaded", "1");
        window.location.reload();
      }
    }
  } catch (_) {}
})();
