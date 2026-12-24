"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PdfCraftPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, /* unused */ 0, 0, /* impossible */ 0]);
var fdeb = new u8([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, /* unused */ 0, 0]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var zh = function(d, b, z) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), sc, su, fn, es + efl + b2(d, b + 32), off];
};
var z64hs = function(d, b, l, z, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (z && nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
    if (z < 2)
      err(13);
  }
  return [sc, su, off, 0];
};
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (!e || data.length - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  if (!c)
    return {};
  var o = b4(data, e + 16);
  var z = b4(data, e - 20) == 117853008;
  if (z) {
    var ze = b4(data, e - 12);
    z = b4(data, ze) == 101075792;
    if (z) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2)
        files[fn] = slc(data, b, b + sc);
      else if (c_2 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}

// main.ts
var VIEW_TYPE = "pdfcraft-view";
var REPO_API = "https://api.github.com/repos/storytold/pdfcraft/releases/latest";
var PRELOAD_DELAY = 2e4;
var DEFAULTS = {
  takeOver: true,
  saveMode: "overwrite",
  backupOnSave: true,
  activeVersion: "",
  renderer: "auto",
  preload: true,
  forwardHotkeys: true,
  hotkeyMode: "common",
  smoothResize: true,
  enableOnMobile: false,
  linkViewer: "native",
  autoSave: true,
  checkUpdates: true,
  lastUpdateCheck: 0
};
var sleep = (ms) => new Promise((r) => window.setTimeout(r, ms));
function cmpVersion(a, b) {
  const pa = a.split(/[.\-]/).map((x2) => parseInt(x2, 10) || 0);
  const pb = b.split(/[.\-]/).map((x2) => parseInt(x2, 10) || 0);
  for (let i2 = 0; i2 < Math.max(pa.length, pb.length); i2++) {
    const d = (pa[i2] || 0) - (pb[i2] || 0);
    if (d) return d;
  }
  return 0;
}
function makeHook(renderer, startupUrl = null) {
  return `<script>
(function () {
  // When a modal (quick switcher, command palette...) closes, Obsidian returns focus to the element that had it,
  // here the PdfCraft canvas. It checks that element with helpers Obsidian adds only to its own window's nodes,
  // so without these the close throws and the chosen item is never opened.
  if (!("doc" in Node.prototype)) {
    Object.defineProperty(Node.prototype, "doc", { configurable: true, get: function () { return this.ownerDocument || document; } });
  }
  if (!("win" in Node.prototype)) {
    Object.defineProperty(Node.prototype, "win", { configurable: true, get: function () { return this.doc.defaultView || window; } });
  }
  if (typeof Node.prototype.instanceOf !== "function") {
    Object.defineProperty(Node.prototype, "instanceOf", { configurable: true, writable: true, value: function (type) {
      if (this instanceof type) return true;
      var own = type && (this.ownerDocument && this.ownerDocument.defaultView || window)[type.name];
      return !!(own && this instanceof own);
    } });
  }
  if (typeof Element.prototype.hasClass !== "function") {
    Object.defineProperty(Element.prototype, "hasClass", { configurable: true, writable: true, value: function (cls) {
      return this.classList.contains(cls);
    } });
  }
  if (${JSON.stringify(renderer)} === "webgl") {
    try { delete Navigator.prototype.gpu; } catch (e) {}
    try { Object.defineProperty(navigator, "gpu", { get: function () { return undefined; }, configurable: true }); } catch (e) {}
  }
  // PdfCraft's web host bridge looks for ?host=parent. This local blob page has
  // no query string, so expose that one parameter while leaving the rest alone.
  var paramsGet = URLSearchParams.prototype.get;
  URLSearchParams.prototype.get = function (key) {
    if (key === "host") return "parent";
    if (key === "file" && ${JSON.stringify(startupUrl)}) return ${JSON.stringify(startupUrl)};
    return paramsGet.call(this, key);
  };
  // Supply the prepared bytes immediately on first startup, and read the latest
  // vault contents if moving an Obsidian pane reloads this page.
  var startupUrl = ${JSON.stringify(startupUrl)};
  // A blob: page has no folder, so relative URLs (OCR models, 0.21.0+) can't resolve; the plugin reads them instead.
  var originalFetch = window.fetch.bind(window);
  window.fetch = function (input, options) {
    var frame = window.frameElement;
    if (startupUrl && input === startupUrl && frame?.__pdfcraftReadStartup) {
      return frame.__pdfcraftReadStartup().then(function (bytes) {
        return new Response(bytes, { headers: { "Content-Type": "application/pdf" } });
      });
    }
    var url = typeof input === "string" ? input : input && input.url;
    var model = typeof url === "string" && /^(?:\\.\\/)?models\\/([\\w.-]+)$/.exec(url);
    if (model && frame?.__pdfcraftReadModel) {
      return frame.__pdfcraftReadModel(model[1]).then(function (bytes) {
        return new Response(bytes, { headers: { "Content-Type": "application/octet-stream" } });
      });
    }
    return originalFetch(input, options);
  };
  // The OCR worker is named by a relative URL in a <meta> tag; start the plugin's blob copy of it instead.
  var NativeWorker = window.Worker;
  if (NativeWorker) {
    window.Worker = function (url, options) {
      var ocr = window.frameElement?.__pdfcraftOcrWorker;
      var name = String(url);
      if (ocr && name.slice(-ocr.name.length - 1) === "/" + ocr.name) url = ocr.url;
      return new NativeWorker(url, options);
    };
    window.Worker.prototype = NativeWorker.prototype;
  }
  // Same-document bridge (data-host="page"): the app fires non-bubbling events on its canvas. A capturing listener
  // on the window still sees them; send them to the plugin as the same messages the ?host=parent bridge posts.
  ["ready", "save", "dirty", "failed"].forEach(function (kind) {
    window.addEventListener("pdfcraft:" + kind, function (event) {
      if (!event.target || event.target.id !== "pdfcraft") return;
      window.parent.postMessage(Object.assign({}, event.detail || {}, { type: "pdfcraft:" + kind }), location.origin);
    }, true);
  });
  window.__pdfcraftRequestSave = function () {
    var canvas = document.getElementById("pdfcraft");
    if (!canvas) return false;
    var mac = /Mac|iPhone|iPad/.test(navigator.platform);
    var options = { key: "s", code: "KeyS", ctrlKey: !mac, metaKey: mac, bubbles: true, cancelable: true };
    canvas.dispatchEvent(new KeyboardEvent("keydown", options));
    canvas.dispatchEvent(new KeyboardEvent("keyup", options));
    return true;
  };
  var lastActivity = 0;
  function reportActivity(event) {
    if (!event.isTrusted) return;
    var now = Date.now();
    if (now - lastActivity < 750) return;
    lastActivity = now;
    window.parent.postMessage({ __pdfcraft: "activity" }, "*");
  }
  window.addEventListener("keydown", reportActivity, true);
  window.addEventListener("pointerup", reportActivity, true);
  window.addEventListener("input", reportActivity, true);
  var blobs = new Map();
  var origCreate = URL.createObjectURL.bind(URL);
  var origRevoke = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = function (obj) {
    var u = origCreate(obj);
    try {
      if (obj instanceof Blob) {
        blobs.set(u, obj);
        // Keep only the newest few, so unrevoked blob URLs (images, fonts...) can't pile up in memory.
        if (blobs.size > 32) blobs.delete(blobs.keys().next().value);
      }
    } catch (e) {}
    return u;
  };
  URL.revokeObjectURL = function (url) {
    blobs.delete(url);
    return origRevoke(url);
  };
  window.addEventListener("keydown", function (e) {
    try {
      var f = window.parent && window.parent.__pdfcraftForwardKey;
      if (f && f(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
    } catch (err) {}
  }, true);
  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    try {
      if (this.hasAttribute("download") && /^blob:/.test(this.href)) {
        var b = blobs.get(this.href);
        if (b) {
          var url = this.href;
          window.parent.postMessage({ __pdfcraft: "save", name: this.download || "document.pdf", blob: b }, "*");
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 0);
          return;
        }
      }
    } catch (e) { console.warn("PdfCraft hook:", e); }
    return origClick.apply(this, arguments);
  };
})();
<\/script>`;
}
var _PdfCraftPlugin = class _PdfCraftPlugin extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULTS };
    this.settingsLoaded = false;
    this.settingsUnreadable = false;
    this.settingsReady = null;
    this.buildCache = /* @__PURE__ */ new Map();
    this.tookOver = false;
    this.nativeActions = /* @__PURE__ */ new Map();
    this.preloadTimer = null;
    this.preloadIdle = null;
    this.versionCache = null;
    this.disposed = false;
    this.pendingLinkIntent = null;
    /** Called from inside the PdfCraft page on every key press. Returns true if Obsidian handled it. */
    this.forwardKey = (e) => {
      const mode = this.settings.hotkeyMode;
      if (mode === "pdfcraft" || e.isComposing) return false;
      if (e.getModifierState && e.getModifierState("AltGraph")) return false;
      if (["Control", "Shift", "Alt", "Meta", "AltGraph"].includes(e.key)) return false;
      const isFKey = /^F\d{1,2}$/.test(e.key);
      if (!(e.ctrlKey || e.metaKey || e.altKey) && !isFKey) return false;
      if (mode === "common" && (e.ctrlKey || e.metaKey) && !e.altKey && _PdfCraftPlugin.RESERVED.has(e.key.toLowerCase())) return false;
      const ev = new KeyboardEvent("keydown", {
        key: e.key,
        code: e.code,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        shiftKey: e.shiftKey,
        repeat: e.repeat,
        bubbles: true,
        cancelable: true,
        composed: true
      });
      // Send it to the window that holds the PdfCraft tab, so popout windows get their own hotkeys.
      let doc = document;
      try {
        doc = e.view?.parent?.document || document;
      } catch (_) {
      }
      doc.body.dispatchEvent(ev);
      return mode === "obsidian" ? true : ev.defaultPrevented;
    };
    this.lastNativePage = /* @__PURE__ */ new Map();
    this.keyWindows = /* @__PURE__ */ new Set();
  }
  /** The PdfCraft page asks its parent window for this function, so every Obsidian window needs it. */
  exposeForwardKey(win) {
    if (!win) return;
    win.__pdfcraftForwardKey = this.forwardKey;
    this.keyWindows.add(win);
  }
  /* ---------------------------- lifecycle ---------------------------- */
  async onload() {
    // Obsidian starts plugins one after another, so waiting for the disk here would delay every plugin after this one.
    this.settingsReady = this.loadSettings();
    this.exposeForwardKey(window);
    this.registerEvent(this.app.workspace.on("window-open", (_workspaceWindow, win) => this.exposeForwardKey(win)));
    this.registerEvent(this.app.workspace.on("window-close", (_workspaceWindow, win) => this.keyWindows.delete(win)));
    this.registerView(VIEW_TYPE, (leaf) => new PdfCraftView(leaf, this));
    this.addCommand({
      id: "open-current-pdf",
      name: "Open current PDF in PdfCraft",
      checkCallback: (checking) => {
        if (!this.enabledHere) return false;
        const f = this.app.workspace.getActiveFile();
        if (!f || f.extension.toLowerCase() !== "pdf") return false;
        if (!checking) void this.openInPdfCraft(f);
        return true;
      }
    });
    this.addCommand({
      id: "switch-current-pdf-viewer",
      name: "Switch current PDF viewer",
      checkCallback: (checking) => {
        const leaf = this.app.workspace.activeLeaf;
        const type = leaf?.view?.getViewType();
        if ((type !== "pdf" && type !== VIEW_TYPE) || !this.pdfFileInLeaf(leaf) || type === "pdf" && !this.enabledHere) return false;
        if (!checking) void this.switchLeafViewer(leaf);
        return true;
      }
    });
    this.addCommand({
      id: "open-current-pdf-with-default-app",
      name: "Open current PDF with default app",
      checkCallback: (checking) => {
        if (!import_obsidian.Platform.isDesktopApp) return false;
        const leaf = this.app.workspace.activeLeaf;
        if (!this.pdfFileInLeaf(leaf)) return false;
        if (!checking) void this.openInDefaultApp(leaf);
        return true;
      }
    });
    this.addCommand({
      id: "download-latest",
      name: "Download latest PdfCraft web build",
      callback: () => void this.downloadLatest()
    });
    this.addSettingTab(new PdfCraftSettingTab(this.app, this));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.refreshNativeActions()));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.refreshNativeActions()));
    this.registerEvent(this.app.workspace.on("file-open", (file) => this.onFileOpen(file)));
    this.registerDomEvent(this.app.workspace.containerEl, "click", (event) => this.onPdfLinkClick(event), true);
    this.app.workspace.onLayoutReady(async () => {
      if (!this.settingsLoaded) await this.settingsReady;
      if (this.disposed) return;
      if (this.settings.takeOver && this.enabledHere) this.applyTakeover(true);
      this.refreshNativeActions();
      if (!this.enabledHere) return;
      const versions = await this.listVersions();
      if (this.disposed) return;
      if (versions.length && this.settings.preload && this.enabledHere) {
        const preload = async () => {
          this.preloadTimer = null;
          this.preloadIdle = null;
          if (this.disposed || !this.settings.preload) return;
          const v = await this.resolveVersion();
          if (v && !this.disposed) this.getBuild(v).catch(() => {
          });
        };
        // The engine is over 100 MB. Let Obsidian and the other plugins settle first. Opening a PDF earlier loads it right away.
        this.preloadTimer = window.setTimeout(() => {
          this.preloadTimer = null;
          if (window.requestIdleCallback) {
            this.preloadIdle = window.requestIdleCallback(() => void preload().catch(() => {}), { timeout: 1e4 });
          } else {
            void preload().catch(() => {});
          }
        }, PRELOAD_DELAY);
      }
      if (!versions.length) {
        new import_obsidian.Notice(
          "PdfCraft Viewer: no PdfCraft build found. Run the command \u201CDownload latest PdfCraft web build\u201D.",
          1e4
        );
      } else if (this.settings.checkUpdates) {
        // Wait a little, so the check never competes with opening the vault.
        const updateTimer = window.setTimeout(() => void this.checkForUpdate().catch(() => {}), 15e3);
        this.register(() => window.clearTimeout(updateTimer));
      }
    });
  }
  onunload() {
    this.disposed = true;
    if (this.preloadTimer !== null) window.clearTimeout(this.preloadTimer);
    if (this.preloadIdle !== null) window.cancelIdleCallback?.(this.preloadIdle);
    this.versionCache = null;
    for (const buttons of this.nativeActions.values()) buttons.forEach((button) => button.remove());
    this.nativeActions.clear();
    for (const win of this.keyWindows) {
      try {
        delete win.__pdfcraftForwardKey;
      } catch (_) {
      }
    }
    this.keyWindows.clear();
    if (this.tookOver) this.applyTakeover(false);
    this.releaseBuilds();
  }
  async loadSettings() {
    let saved = null;
    try {
      saved = await this.readRetrying(() => this.loadData());
    } catch (error) {
      // Run on defaults, but never write them over settings that could not be read.
      this.settingsUnreadable = true;
      console.error("PdfCraft Viewer: could not read settings", error);
      new import_obsidian.Notice("PdfCraft Viewer: couldn't read its settings, so it is using the defaults for now. Reload Obsidian to try again.", 1e4);
    }
    Object.assign(this.settings, DEFAULTS, saved);
    if (!saved || saved.hotkeyMode === void 0) {
      this.settings.hotkeyMode = saved && saved.forwardHotkeys === false ? "pdfcraft" : "common";
    }
    this.settingsLoaded = true;
  }
  async saveSettings() {
    this.versionCache = null;
    await this.writeSettings();
  }
  async writeSettings() {
    if (!this.settingsLoaded) await this.settingsReady;
    if (!this.settingsUnreadable) await this.saveData(this.settings);
  }
  refreshAutoSaveSettings() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      const view = leaf.view;
      if (!(view instanceof PdfCraftView)) continue;
      if (this.settings.autoSave && this.settings.saveMode === "overwrite") view.scheduleAutoSave();
      else view.clearAutoSaveTimers();
    }
  }
  /** Reloads open PdfCraft tabs whose version or renderer no longer matches the settings. */
  async reloadOutdatedViews() {
    const version = await this.resolveVersion();
    const renderer = this.settings.renderer;
    const views = this.app.workspace.getLeavesOfType(VIEW_TYPE).map((leaf) => leaf.view).filter((view) => view instanceof PdfCraftView);
    await Promise.all(views.map(async (view) => {
      if (view.loadedVersion === version && view.loadedRenderer === renderer) return;
      try {
        await view.reloadPdf();
      } catch (error) {
        console.error("PdfCraft Viewer: could not reload a PDF tab", error);
      }
    }));
  }
  get enabledHere() {
    return !import_obsidian.Platform.isMobile || this.settings.enableOnMobile;
  }
  async updateMobileAvailability() {
    if (!import_obsidian.Platform.isMobile) return;
    if (this.enabledHere) {
      if (this.settings.takeOver) this.applyTakeover(true);
      this.refreshNativeActions();
      return;
    }
    if (this.tookOver) this.applyTakeover(false);
    this.refreshNativeActions();
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      const file = this.pdfFileInLeaf(leaf);
      if (file) await this.switchLeafViewer(leaf);
    }
  }
  /* ----------------------- native viewer takeover ----------------------- */
  applyTakeover(on) {
    const vr = this.app.viewRegistry;
    try {
      if (!vr || !vr.registerExtensions) throw new Error("viewRegistry unavailable");
      try {
        vr.unregisterExtensions(["pdf"]);
      } catch (_) {
      }
      vr.registerExtensions(["pdf"], on ? VIEW_TYPE : "pdf");
      this.tookOver = on;
    } catch (e) {
      console.error("PdfCraft Viewer: could not change PDF handler", e);
      if (on) {
        try {
          this.registerExtensions(["pdf"], VIEW_TYPE);
          this.tookOver = true;
          return;
        } catch (_) {
        }
      }
      new import_obsidian.Notice(
        on ? "PdfCraft Viewer: couldn't replace the built-in PDF viewer. Use the command \u201COpen current PDF in PdfCraft\u201D instead." : "PdfCraft Viewer: couldn't restore the built-in PDF viewer. Restart Obsidian to fix it.",
        1e4
      );
    }
  }
  async openInPdfCraft(file) {
    if (!this.enabledHere) return;
    const leaf = this.app.workspace.getLeaf(false);
    if (leaf.view?.getViewType() === VIEW_TYPE && leaf.view.file?.path === file.path) {
      leaf.view.focusApp?.();
      return;
    }
    await leaf.setViewState({ type: VIEW_TYPE, state: { file: file.path }, active: true });
    this.trimViewerHistory(leaf, file.path);
  }
  /** Switching a PDF between PdfCraft and Obsidian's viewer is not real navigation, so it must not add a Back step.
   *  Remove the history entries that only show this same PDF in one of the two viewers. */
  trimViewerHistory(leaf, path) {
    const check = (vs) => !!vs && (vs.type === "pdf" || vs.type === VIEW_TYPE) && !!vs.state && vs.state.file === path;
    const isSame = (entry) => check(entry?.state) || check(entry);
    const run = () => {
      try {
        const history = leaf?.history;
        if (!history) return;
        if (Array.isArray(history.backHistory)) {
          while (history.backHistory.length && isSame(history.backHistory[history.backHistory.length - 1])) {
            history.backHistory.pop();
          }
        }
        if (Array.isArray(history.forwardHistory)) {
          history.forwardHistory = history.forwardHistory.filter((entry) => !isSame(entry));
        }
        if (typeof leaf.updateHeader === "function") leaf.updateHeader();
      } catch (error) {
        console.warn("PdfCraft Viewer: could not tidy the Back history", error);
      }
    };
    run();
    window.setTimeout(run, 60);
  }
  /** Page the Obsidian viewer is showing (uses Obsidian's internal viewer object, so it is best-effort). */
  nativePageOf(leaf) {
    try {
      const view = leaf?.view;
      if (view?.getViewType?.() !== "pdf") return null;
      const n = view.viewer?.child?.pdfViewer?.pdfViewer?.currentPageNumber;
      return Number.isInteger(n) && n > 0 ? n : null;
    } catch (_) {
      return null;
    }
  }
  pdfFileInLeaf(leaf) {
    let file = leaf?.view?.file;
    if (!(file instanceof import_obsidian.TFile)) {
      const path = leaf?.getViewState()?.state?.file;
      if (typeof path === "string") file = this.app.vault.getAbstractFileByPath(path);
    }
    return file instanceof import_obsidian.TFile && file.extension.toLowerCase() === "pdf" ? file : null;
  }
  async switchLeafViewer(leaf) {
    const file = this.pdfFileInLeaf(leaf);
    const type = leaf?.view?.getViewType();
    if (!file || type !== "pdf" && type !== VIEW_TYPE || type === "pdf" && !this.enabledHere) return;
    try {
      if (type === "pdf") {
        const page = this.nativePageOf(leaf);
        if (page) this.lastNativePage.set(file.path, page);
      }
      const goingNative = type !== "pdf";
      const remembered = goingNative ? this.lastNativePage.get(file.path) : void 0;
      await leaf.setViewState(
        {
          type: goingNative ? "pdf" : VIEW_TYPE,
          state: { file: file.path },
          active: true
        },
        remembered ? { subpath: "#page=" + remembered } : void 0
      );
      this.trimViewerHistory(leaf, file.path);
      this.refreshNativeActions();
    } catch (error) {
      console.error("PdfCraft Viewer: could not switch PDF viewer", error);
      new import_obsidian.Notice("Could not switch PDF viewer. Try reopening the PDF.");
    }
  }
  async openInDefaultApp(leaf) {
    if (!import_obsidian.Platform.isDesktopApp) return;
    const file = this.pdfFileInLeaf(leaf);
    if (!file) return;
    const view = leaf.view;
    if (view instanceof PdfCraftView && view.dirty) {
      if (!this.settings.autoSave || this.settings.saveMode !== "overwrite") {
        new import_obsidian.Notice("Save your PdfCraft changes before opening this PDF in an external app.");
        return;
      }
      if (!await view.flushAutoSaveBeforeClose()) return;
    }
    const adapter = this.app.vault.adapter;
    if (!(adapter instanceof import_obsidian.FileSystemAdapter)) {
      new import_obsidian.Notice("Opening in the default app is available only for local vaults.");
      return;
    }
    try {
      // Electron's shell opens the file with the system's default app on Windows, macOS and Linux.
      const shell = require("electron")?.shell;
      if (typeof shell?.openPath !== "function") throw new Error("Electron shell unavailable");
      const problem = await shell.openPath(adapter.getFullPath(file.path));
      if (problem) throw new Error(problem);
    } catch (error) {
      console.error("PdfCraft Viewer: could not open PDF in default app", error);
      new import_obsidian.Notice("Could not open the PDF in the default app.");
    }
  }
  refreshNativeActions() {
    if (this.disposed) return;
    const views = new Set(this.enabledHere ? this.app.workspace.getLeavesOfType("pdf").map((leaf) => leaf.view) : []);
    for (const [view, buttons] of this.nativeActions) {
      if (!views.has(view) || buttons.some((button) => !button.isConnected)) {
        buttons.forEach((button) => button.remove());
        this.nativeActions.delete(view);
      }
    }
    for (const view of views) {
      if (this.nativeActions.has(view) || typeof view?.addAction !== "function" || !this.pdfFileInLeaf(view.leaf)) continue;
      try {
        const button = view.addAction("refresh-cw", "Open in PdfCraft", () => void this.switchLeafViewer(view.leaf));
        if (!button) continue;
        button.setAttribute("aria-label", "Open in PdfCraft");
        const buttons = [button];
        if (import_obsidian.Platform.isDesktopApp) {
          const defaultApp = view.addAction("file-output", "Open with default PDF app", () => void this.openInDefaultApp(view.leaf));
          if (defaultApp) {
            defaultApp.setAttribute("aria-label", "Open with default PDF app");
            buttons.push(defaultApp);
          }
        }
        this.nativeActions.set(view, buttons);
      } catch (error) {
        console.warn("PdfCraft Viewer: could not add PDF switch button", error);
      }
    }
  }
  pdfLeaves() {
    return [...this.app.workspace.getLeavesOfType("pdf"), ...this.app.workspace.getLeavesOfType(VIEW_TYPE)];
  }
  onPdfLinkClick(event) {
    if (event.defaultPrevented || event.button !== 0) return;
    const element = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
    if (element?.closest?.("button, input, textarea, select")) return;
    const link = element?.closest?.(".internal-link[data-href], a.internal-link");
    const linktext = link?.getAttribute("data-href") || link?.getAttribute("href");
    let file = null;
    if (linktext) {
      if (/^[a-z]+:\/\//i.test(linktext)) return;
      const linkpath = linktext.split("#", 1)[0];
      const sourcePath = this.app.workspace.getActiveFile()?.path || "";
      file = this.app.metadataCache.getFirstLinkpathDest(linkpath, sourcePath);
      if (!file && linkpath.includes("%")) {
        try {
          file = this.app.metadataCache.getFirstLinkpathDest(decodeURIComponent(linkpath), sourcePath);
        } catch (_) {
        }
      }
      if (!(file instanceof import_obsidian.TFile) || file.extension.toLowerCase() !== "pdf") return;
    } else if (!element?.closest?.(".cm-hmd-internal-link, .cm-link, .cm-url, .internal-link")) {
      return;
    }
    this.pendingLinkIntent = {
      path: file?.path || null,
      targetType: this.settings.linkViewer === "pdfcraft" && this.enabledHere ? VIEW_TYPE : "pdf",
      existingLeaves: new Set(this.pdfLeaves()),
      time: Date.now(),
      maxAge: file ? 3e3 : 1e3
    };
  }
  pendingNativeLinkFor(file) {
    const intent = this.pendingLinkIntent;
    return intent && (!intent.path || intent.path === file.path) && intent.targetType === "pdf" && Date.now() - intent.time < intent.maxAge;
  }
  onFileOpen(file) {
    window.setTimeout(() => this.refreshNativeActions(), 0);
    const intent = this.pendingLinkIntent;
    if (!intent || Date.now() - intent.time >= intent.maxAge) return;
    if (!file || file.extension.toLowerCase() !== "pdf") {
      if (!intent.path) this.pendingLinkIntent = null;
      return;
    }
    if (intent.path && file.path !== intent.path) return;
    intent.path = file.path;
    this.pendingLinkIntent = null;
    window.setTimeout(() => void this.applyLinkViewer(intent), 0);
  }
  async applyLinkViewer(intent) {
    if (this.disposed) return;
    const candidates = this.pdfLeaves().filter((leaf) => this.pdfFileInLeaf(leaf)?.path === intent.path);
    const leaf = candidates.find((candidate) => !intent.existingLeaves.has(candidate)) ||
      (candidates.includes(this.app.workspace.activeLeaf) ? this.app.workspace.activeLeaf : null) || candidates[0];
    if (!leaf || leaf.view.getViewType() === intent.targetType) return;
    if (intent.targetType === VIEW_TYPE && !this.enabledHere) return;
    try {
      await leaf.setViewState({ type: intent.targetType, state: { file: intent.path }, active: true });
      this.trimViewerHistory(leaf, intent.path);
      this.refreshNativeActions();
    } catch (error) {
      console.error("PdfCraft Viewer: could not use the selected PDF link viewer", error);
      new import_obsidian.Notice("Could not open the PDF link in the selected viewer.");
    }
  }
  /* ------------------------------ builds ------------------------------ */
  get webRoot() {
    return (0, import_obsidian.normalizePath)(`${this.manifest.dir}/pdfcraft-web`);
  }
  async listVersions() {
    if (this.versionCache && Date.now() - this.versionCache.time < 2000) return this.versionCache.promise;
    const cached = { time: Date.now(), promise: this.scanVersions() };
    this.versionCache = cached;
    cached.promise.catch(() => {
      if (this.versionCache === cached) this.versionCache = null;
    });
    return cached.promise;
  }
  async scanVersions() {
    const ad = this.app.vault.adapter;
    if (!await ad.exists(this.webRoot)) return [];
    const listing = await ad.list(this.webRoot);
    const entries = await Promise.all(listing.folders.map(async (folder) =>
      await ad.exists((0, import_obsidian.normalizePath)(`${folder}/index.html`)) ? folder.split("/").pop() : null));
    const out = entries.filter((name) => name !== null);
    return out.sort(cmpVersion).reverse();
  }
  async resolveVersion() {
    const versions = await this.listVersions();
    if (!versions.length) return null;
    if (this.settings.activeVersion && versions.includes(this.settings.activeVersion)) {
      return this.settings.activeVersion;
    }
    return versions[0];
  }
  releaseBuilds() {
    for (const p of this.buildCache.values()) p.then((b) => b.urls.forEach((u) => URL.revokeObjectURL(u))).catch(() => {
    });
    this.buildCache.clear();
  }
  /** Builds a self-contained iframe page from the files of one PdfCraft web build. */
  getBuild(version) {
    let p = this.buildCache.get(version);
    if (!p) {
      p = this.loadBuild(version);
      this.buildCache.set(version, p);
      p.catch(() => this.buildCache.delete(version));
    }
    return p;
  }
  /** Cloud-synced vaults (Google Drive, OneDrive...) can time out reading a file that is still syncing. Retry those reads. */
  async readRetrying(read) {
    for (let attempt = 1; ; attempt++) {
      try {
        return await read();
      } catch (error) {
        if (attempt >= 4 || !["ETIMEDOUT", "EBUSY", "EAGAIN"].includes(error?.code)) throw error;
        await sleep(1500 * attempt);
      }
    }
  }
  get syncSafeAdapter() {
    const ad = this.app.vault.adapter;
    return {
      read: (path) => this.readRetrying(() => ad.read(path)),
      readBinary: (path) => this.readRetrying(() => ad.readBinary(path))
    };
  }
  async loadBuild(version) {
    const ad = this.syncSafeAdapter;
    const base = (0, import_obsidian.normalizePath)(`${this.webRoot}/${version}`);
    let html = await ad.read(`${base}/index.html`);
    const jsName = (html.match(/['"]\.\/([^'"]+\.js)['"]/) || [])[1];
    const wasmName = (html.match(/['"]\.\/([^'"]+\.wasm)['"]/) || [])[1];
    if (!jsName || !wasmName) throw new Error("Unrecognised PdfCraft index.html layout (can't find .js/.wasm).");
    const [jsBytes, wasmBytes] = await Promise.all([
      ad.readBinary(`${base}/${jsName}`),
      ad.readBinary(`${base}/${wasmName}`)
    ]);
    // Newer builds import small helper modules by relative path (./snippets/...). A blob: script cannot resolve
    // relative paths, so load each helper as its own blob and point the import at it.
    let jsSource = new TextDecoder().decode(jsBytes);
    const snippetPaths = [...new Set([...jsSource.matchAll(/["'](\.\/snippets\/[^"']+\.js)["']/g)].map((m) => m[1]))];
    const snippetData = await Promise.all(snippetPaths.map((rel) => ad.readBinary((0, import_obsidian.normalizePath)(`${base}/${rel.slice(2)}`))));
    const snippetUrlOf = new Map(snippetPaths.map((rel, i2) => [rel, URL.createObjectURL(new Blob([snippetData[i2]], { type: "text/javascript" }))]));
    const snippetUrls = [...snippetUrlOf.values()];
    // Only the import statements change. The same text is also the key of the WebAssembly import table and must stay.
    if (snippetPaths.length) {
      jsSource = jsSource.replace(/(from\s*)(["'])(\.\/snippets\/[^"']+\.js)\2/g, (m, pre, q, path) => snippetUrlOf.has(path) ? pre + q + snippetUrlOf.get(path) + q : m);
    }
    const jsUrl = URL.createObjectURL(new Blob([snippetPaths.length ? jsSource : jsBytes], { type: "text/javascript" }));
    const wasmUrl = URL.createObjectURL(new Blob([wasmBytes], { type: "application/wasm" }));
    html = html.replace(/<link[^>]+rel=["'](?:modulepreload|preload)["'][^>]*>/g, "");
    html = html.split(`./${jsName}`).join(jsUrl).split(`./${wasmName}`).join(wasmUrl);
    // Compile once per installed build. Each iframe still gets its own instance and memory.
    // An unsupported loader or a failed compile keeps the original URL-based loader.
    let sharedLoader = false;
    html = html.replace(/module_or_path\s*:\s*(["'])(blob:[^"']+)\1/g,
      (_match, _quote, url) => {
        sharedLoader = true;
        return "module_or_path: (await window.frameElement?.__pdfcraftModule) || " + JSON.stringify(url);
      });
    const modulePromise = sharedLoader ? WebAssembly.compile(wasmBytes).then((compiled) => {
      // Once the loader has a module, its raw WASM blob is no longer needed.
      if (sharedLoader) URL.revokeObjectURL(wasmUrl);
      return compiled;
    }).catch(() => null) : Promise.resolve(null);
    html = html.replace(/<head>/i, "<head><!--PDFCRAFT_HOOK-->");
    // Builds using craft-web-host (0.19.0+) turn on ?host=parent only when the real address carries it, and a
    // blob: page can't. They also offer a same-document bridge on the canvas, which the hook passes on to the plugin.
    // Older builds ignore the attribute and keep using the ?host=parent the hook supplies.
    html = html.replace(/<canvas\b(?=[^>]*\bid=["']pdfcraft["'])(?![^>]*\bdata-host=)/i, '<canvas data-host="page"');
    // 0.21.0+ runs OCR in a module worker named by a <meta> tag. Without it PdfCraft still opens PDFs, so a failure here only costs OCR.
    let ocrWorker = null;
    const ocrLoader = (html.match(/<meta[^>]*name=["']pdfcraft-ocr-worker["'][^>]*content=["']\.\/([^"'/]+\.js)["']/i) || [])[1];
    if (ocrLoader) {
      try {
        ocrWorker = await this.loadOcrWorker(base, ocrLoader);
      } catch (error) {
        console.warn("PdfCraft Viewer: OCR worker unavailable", error);
      }
    }
    return { template: html, urls: [jsUrl, wasmUrl, ...snippetUrls, ...ocrWorker?.urls || []], modulePromise,
      ocrWorker: ocrWorker && { name: ocrLoader, url: ocrWorker.url },
      directOpen: cmpVersion(version, "0.10.1") >= 0 };
  }
  /** The OCR worker loads its script and WASM by relative paths, which a blob: worker can't resolve, so each file
   *  becomes its own blob and the references point at those. Returns the loader's blob URL. */
  async loadOcrWorker(base, loaderName) {
    const ad = this.syncSafeAdapter;
    const loader = await ad.read(`${base}/${loaderName}`);
    const scriptName = (loader.match(/from\s*["']\.\/([^"'/]+\.js)["']/) || [])[1];
    if (!scriptName) throw new Error("Unrecognised OCR worker loader.");
    let script = await ad.read(`${base}/${scriptName}`);
    const wasmName = (script.match(/new URL\(\s*["']([^"'/]+\.wasm)["']\s*,\s*import\.meta\.url\s*\)/) || [])[1];
    if (!wasmName) throw new Error("Unrecognised OCR worker script.");
    const wasmUrl = URL.createObjectURL(new Blob([await ad.readBinary(`${base}/${wasmName}`)], { type: "application/wasm" }));
    script = script.replace(/new URL\(\s*["'][^"'/]+\.wasm["']\s*,\s*import\.meta\.url\s*\)/g, `new URL(${JSON.stringify(wasmUrl)})`);
    const scriptUrl = URL.createObjectURL(new Blob([script], { type: "text/javascript" }));
    const loaderUrl = URL.createObjectURL(new Blob([loader.split(`./${scriptName}`).join(scriptUrl)], { type: "text/javascript" }));
    return { url: loaderUrl, urls: [loaderUrl, scriptUrl, wasmUrl] };
  }
  /* ------------------------------ updates ------------------------------ */
  async ensureDir(path) {
    const ad = this.app.vault.adapter;
    const parts = (0, import_obsidian.normalizePath)(path).split("/");
    let cur = "";
    for (const p of parts) {
      cur = cur ? `${cur}/${p}` : p;
      if (!await ad.exists(cur)) await ad.mkdir(cur);
    }
  }
  /** Asks GitHub for the newest release that has a web build. */
  async fetchLatestRelease() {
    const rel = await (0, import_obsidian.requestUrl)({
      url: REPO_API,
      headers: { Accept: "application/vnd.github+json" }
    });
    const tag = String(rel.json?.tag_name || "");
    if (!tag) throw new Error("GitHub did not return a release.");
    const asset = (rel.json.assets || []).find((a) => /^pdfcraft-web-.*\.zip$/.test(a.name));
    if (!asset) throw new Error("No web build found in release " + tag);
    return { version: tag.replace(/^v/, ""), asset };
  }
  /** At most once a day: tell the user when GitHub has a PdfCraft build newer than every installed one. */
  async checkForUpdate() {
    if (!this.settings.checkUpdates || Date.now() - (this.settings.lastUpdateCheck || 0) < 864e5) return;
    this.settings.lastUpdateCheck = Date.now();
    await this.writeSettings();
    const installed = await this.listVersions();
    if (!installed.length) return;
    let latest;
    try {
      latest = (await this.fetchLatestRelease()).version;
    } catch (error) {
      console.warn("PdfCraft Viewer: update check failed", error);
      return;
    }
    if (this.disposed || installed.includes(latest) || cmpVersion(latest, installed[0]) <= 0) return;
    const message = createFragment((frag) => {
      frag.appendText(`PdfCraft ${latest} is available (newest installed: ${installed[0]}). `);
      frag.createEl("a", { text: "Download it", href: "#" }).addEventListener("click", (event) => {
        event.preventDefault();
        notice.hide();
        void this.downloadLatest();
      });
    });
    const notice = new import_obsidian.Notice(message, 15e3);
  }
  /** Downloads the newest release into its own folder. Does NOT switch to it. */
  async downloadLatest() {
    try {
      const currentVersion = await this.resolveVersion();
      new import_obsidian.Notice("PdfCraft: checking GitHub for the latest release\u2026");
      const { version, asset } = await this.fetchLatestRelease();
      if ((await this.listVersions()).includes(version)) {
        new import_obsidian.Notice(`PdfCraft ${version} is already installed.`);
        return version;
      }
      new import_obsidian.Notice(`PdfCraft: downloading ${version} (about 15 MB)\u2026`);
      const zip = await (0, import_obsidian.requestUrl)({ url: asset.browser_download_url });
      const files = unzipSync(new Uint8Array(zip.arrayBuffer));
      const names = Object.keys(files).filter((n) => !n.endsWith("/"));
      if (!names.length) throw new Error("The downloaded web build is empty.");
      const top = names[0].split("/")[0] + "/";
      const stripTop = names.every((n) => n.startsWith(top));
      const dest = (0, import_obsidian.normalizePath)(`${this.webRoot}/${version}`);
      // A folder only counts as an installed version once its index.html exists, so write that last.
      // Then a download that fails halfway is never picked as the newest version.
      const isIndex = (n) => (stripTop ? n.slice(top.length) : n) === "index.html";
      names.sort((a, b) => isIndex(a) - isIndex(b));
      for (const n of names) {
        const rel2 = stripTop ? n.slice(top.length) : n;
        if (!rel2 || rel2.includes("..")) continue;
        const full = (0, import_obsidian.normalizePath)(`${dest}/${rel2}`);
        await this.ensureDir(full.split("/").slice(0, -1).join("/"));
        const data = files[n];
        await this.app.vault.adapter.writeBinary(
          full,
          data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
        );
      }
      this.versionCache = null;
      if (!this.settings.activeVersion && currentVersion) {
        this.settings.activeVersion = currentVersion;
        await this.saveSettings();
      }
      new import_obsidian.Notice(
        `PdfCraft ${version} downloaded. ${currentVersion ? "Your selected version is unchanged; choose the new one in settings when ready." : "It is ready to use."}`,
        12e3
      );
      return version;
    } catch (e) {
      console.error(e);
      new import_obsidian.Notice("PdfCraft download failed: " + (e?.message || e), 1e4);
      return null;
    }
  }
  /* ------------------------------ saving ------------------------------ */
  async backup(file) {
    const dir = this.backupDir;
    await this.ensureDir(dir);
    const data = await this.app.vault.readBinary(file);
    await this.app.vault.adapter.writeBinary(`${dir}/${Date.now()}-${file.name}`, data);
    const list = (await this.app.vault.adapter.list(dir)).files.sort();
    for (const old of list.slice(0, Math.max(0, list.length - 10))) {
      try {
        await this.app.vault.adapter.remove(old);
      } catch (error) {
        console.warn("PdfCraft: could not prune an old backup", error);
      }
    }
  }
  get backupDir() {
    return (0, import_obsidian.normalizePath)(`${this.manifest.dir}/backups`);
  }
  async backupInfo() {
    const ad = this.app.vault.adapter;
    if (!await ad.exists(this.backupDir)) return { count: 0, bytes: 0 };
    const files = (await ad.list(this.backupDir)).files;
    let bytes = 0;
    for (const f of files) {
      try {
        bytes += (await ad.stat(f))?.size || 0;
      } catch (_) {
      }
    }
    return { count: files.length, bytes };
  }
  async deleteAllBackups() {
    const ad = this.app.vault.adapter;
    if (!await ad.exists(this.backupDir)) return 0;
    let removed = 0;
    for (const f of (await ad.list(this.backupDir)).files) {
      try {
        await ad.remove(f);
        removed++;
      } catch (e) {
        console.warn("PdfCraft: could not delete backup", f, e);
      }
    }
    return removed;
  }
  async deleteVersion(version) {
    if (!version || /[\\/]|\.\./.test(version)) throw new Error("Invalid version name.");
    const dir = (0, import_obsidian.normalizePath)(`${this.webRoot}/${version}`);
    const cached = this.buildCache.get(version);
    this.buildCache.delete(version);
    if (cached) cached.then((b) => b.urls.forEach((u) => URL.revokeObjectURL(u))).catch(() => {
    });
    await this.app.vault.adapter.rmdir(dir, true);
    this.versionCache = null;
    if (this.settings.activeVersion === version) {
      this.settings.activeVersion = "";
      await this.saveSettings();
    }
    // Tabs still running the deleted version would break on their next reload (moving a pane), so move them now.
    await this.reloadOutdatedViews();
  }
  freePath(folder, name) {
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : "";
    let n = 0;
    let path = (0, import_obsidian.normalizePath)(`${folder}/${name}`);
    while (this.app.vault.getAbstractFileByPath(path)) {
      n++;
      path = (0, import_obsidian.normalizePath)(`${folder}/${stem} (${n})${ext}`);
    }
    return path;
  }
  /** Called when PdfCraft "downloads" a file. Writes it into the vault. */
  async handleSave(opened, name, blob, forceCopy = false) {
    const data = await blob.arrayBuffer();
    const folder = opened.parent?.path ?? "";
    const safeName = String(name || "document.pdf").split(/[\\/]/).pop().replace(/[\x00-\x1f]/g, "").trim();
    const downloadName = safeName && safeName !== "." && safeName !== ".." ? safeName : "document.pdf";
    const sameFile = downloadName.toLowerCase() === opened.name.toLowerCase();
    if (sameFile && this.settings.saveMode === "overwrite" && !forceCopy) {
      if (this.settings.backupOnSave) {
        try {
          await this.backup(opened);
        } catch (error) {
          throw new Error("Backup failed, so the original PDF was not overwritten.", { cause: error });
        }
      }
      await this.app.vault.modifyBinary(opened, data);
      new import_obsidian.Notice(`Saved ${opened.name}`);
      return;
    }
    const target = sameFile ? this.freePath(folder, opened.basename + " (edited)." + opened.extension) : this.freePath(folder, downloadName);
    await this.app.vault.createBinary(target, data);
    new import_obsidian.Notice(`Saved as ${target}`);
  }
};
/* ------------------- Obsidian hotkeys inside PdfCraft ------------------- */
// Keys PdfCraft keeps for itself (find, copy, paste, undo, zoom...). Everything else
// with Ctrl/Cmd/Alt, and F-keys, is offered to Obsidian first.
_PdfCraftPlugin.RESERVED = /* @__PURE__ */ new Set(["f", "g", "k", "z", "y", "a", "c", "v", "x", "s", "=", "+", "-", "_", "0"]);
var PdfCraftPlugin = _PdfCraftPlugin;
var PdfCraftView = class extends import_obsidian.FileView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.iframe = null;
    this.pageUrl = null;
    this.startupOpen = false;
    this.startupFailed = null;
    this.msgHandler = null;
    this.messageWindow = null;
    this.loadGeneration = 0;
    this.reloadToken = 0;
    this.frameDocument = null;
    this.loadRequest = null;
    this.loadedFileKey = null;
    this.initialDropDone = false;
    this.autoSaveTimer = null;
    this.autoSaveWatchdog = null;
    this.autoSaveSupportTimer = null;
    this.autoSavePromise = null;
    this.autoSaveResolve = null;
    this.hostReady = false;
    this.dirty = false;
    this.autoSavePending = false;
    this.autoSaveUnavailable = false;
    this.navigation = true;
    this.allowNoFile = false;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return this.file ? this.file.basename : "PdfCraft";
  }
  getIcon() {
    return "file-text";
  }
  canAcceptExtension(ext) {
    return ext.toLowerCase() === "pdf";
  }
  async onOpen() {
    await super.onOpen();
    const switchButton = this.addAction("refresh-cw", "Open in Obsidian PDF viewer", () => void this.plugin.switchLeafViewer(this.leaf));
    switchButton?.setAttribute("aria-label", "Open in Obsidian PDF viewer");
    if (import_obsidian.Platform.isDesktopApp) {
      const defaultApp = this.addAction("file-output", "Open with default PDF app", () => void this.plugin.openInDefaultApp(this.leaf));
      defaultApp?.setAttribute("aria-label", "Open with default PDF app");
    }
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf === this.leaf) this.focusApp();
      })
    );
  }
  focusApp() {
    try {
      const w = this.iframe?.contentWindow;
      if (this.iframe?.ownerDocument.activeElement === this.iframe && w?.document.activeElement?.id === "pdfcraft") return;
      w?.focus();
      w?.document.getElementById("pdfcraft")?.focus();
    } catch (_) {
    }
  }
  async onLoadFile(file) {
    if (!this.plugin.settingsLoaded) await this.plugin.settingsReady;
    const key = this.fileLoadKey(file);
    if (this.plugin.enabledHere && !this.plugin.pendingNativeLinkFor(file)) {
      if (this.loadRequest?.key === key) return this.loadRequest.promise;
      if (this.loadedFileKey === key && this.iframe && this.initialDropDone && (!this.startupOpen || this.hostReady)) {
        this.focusApp();
        return;
      }
    }
    const promise = this.startPdfCraftFile(file);
    const request = { key, promise };
    this.loadRequest = request;
    try {
      await promise;
    } finally {
      if (this.loadRequest === request) this.loadRequest = null;
    }
  }
  /** Restarts PdfCraft on the same PDF, so a new version or renderer applies. Unsaved changes are saved first, or the tab is left alone. */
  async reloadPdf() {
    const file = this.file;
    if (!file || !this.iframe && this.loadedVersion === void 0) return;
    if (this.dirty) {
      const canSave = this.plugin.settings.autoSave && this.plugin.settings.saveMode === "overwrite" && this.hostReady;
      if (!canSave || !await this.flushAutoSaveBeforeClose()) {
        new import_obsidian.Notice(`PdfCraft: ${file.name} has unsaved changes, so it was not reloaded. Save it, then reopen it to apply the change.`, 1e4);
        return;
      }
    }
    await this.startPdfCraftFile(file);
  }
  fileLoadKey(file) {
    return JSON.stringify([file.path, file.stat?.mtime, file.stat?.size, this.plugin.settings.renderer, this.plugin.settings.activeVersion]);
  }
  async startPdfCraftFile(file) {
    this.teardown();
    this.initialDropDone = false;
    const loadGeneration = this.loadGeneration;
    this.contentEl.empty();
    this.contentEl.addClass("pdfcraft-host");
    if (!this.plugin.enabledHere || this.plugin.pendingNativeLinkFor(file)) {
      await this.leaf.setViewState({ type: "pdf", state: { file: file.path }, active: true });
      this.plugin.trimViewerHistory(this.leaf, file.path);
      return;
    }
    const version = await this.plugin.resolveVersion();
    if (loadGeneration !== this.loadGeneration) return;
    this.loadedVersion = version;
    this.loadedRenderer = this.plugin.settings.renderer;
    if (!version) {
      this.contentEl.createDiv({
        cls: "pdfcraft-msg",
        text: "No PdfCraft build is installed. Run the command \u201CDownload latest PdfCraft web build\u201D, then reopen this PDF."
      });
      return;
    }
    const status = this.contentEl.createDiv({ cls: "pdfcraft-msg", text: "Opening " + file.name + "\u2026" });
    const iframe = this.contentEl.createEl("iframe", { cls: "pdfcraft-frame" });
    iframe.setAttr("allow", "fullscreen; clipboard-read; clipboard-write");
    this.iframe = iframe;
    iframe.style.visibility = "hidden";
    this.attachResizeFreeze(iframe);
    iframe.addEventListener("load", () => {
      if (loadGeneration !== this.loadGeneration || this.iframe !== iframe) return;
      const frameDocument = iframe.contentDocument;
      if (!frameDocument || frameDocument === this.frameDocument) return;
      this.frameDocument = frameDocument;
      if (!this.initialDropDone) return;
      void this.recoverAfterReload(iframe, file, loadGeneration);
    });
    try {
      this.msgHandler = (e) => {
        if (e.source !== iframe.contentWindow) return;
        const d = e.data;
        if (!d || loadGeneration !== this.loadGeneration) return;
        if (d.type === "pdfcraft:ready") {
          this.hostReady = true;
        } else if (d.type === "pdfcraft:failed") {
          this.startupFailed = String(d.error || "PdfCraft could not start.");
        } else if (d.type === "pdfcraft:dirty") {
          this.dirty = d.dirty === true;
          if (this.dirty) this.scheduleAutoSave();
          else this.clearAutoSaveSchedule();
        } else if (d.type === "pdfcraft:save" && (d.bytes instanceof iframe.ownerDocument.defaultView.ArrayBuffer || ArrayBuffer.isView(d.bytes))) {
          const bytes = d.bytes instanceof iframe.ownerDocument.defaultView.ArrayBuffer ? d.bytes : d.bytes.buffer.slice(d.bytes.byteOffset, d.bytes.byteOffset + d.bytes.byteLength);
          void this.saveFromFrame(file, d.name, new Blob([bytes], { type: "application/pdf" }), d.saveAs === true);
        } else if (d.__pdfcraft === "activity") {
          if (this.dirty) this.scheduleAutoSave();
        } else if (d.__pdfcraft === "save" && d.blob instanceof iframe.ownerDocument.defaultView.Blob) {
          void this.saveFromFrame(file, d.name, d.blob, false);
        }
      };
      this.messageWindow = iframe.ownerDocument.defaultView;
      this.messageWindow.addEventListener("message", this.msgHandler);
      const [build, bytes] = await Promise.all([
        this.plugin.getBuild(version), this.plugin.readRetrying(() => this.app.vault.readBinary(file))
      ]);
      if (loadGeneration !== this.loadGeneration) return;
      // The private URL preserves the exact filename for PdfCraft's startup loader.
      // The hook supplies local bytes through fetch; no network request or file drop.
      this.startupOpen = build.directOpen && !file.name.includes("?");
      const startupUrl = this.startupOpen ? "pdfcraft-vault://document/" + file.name : null;
      iframe.__pdfcraftModule = build.modulePromise;
      if (build.ocrWorker) {
        iframe.__pdfcraftOcrWorker = build.ocrWorker;
        const modelsDir = (0, import_obsidian.normalizePath)(`${this.plugin.webRoot}/${version}/models`);
        // Read only when OCR asks for a model (about 12 MB), and only plain file names from the models folder.
        iframe.__pdfcraftReadModel = (name) => /^[\w.-]+$/.test(name) && !name.startsWith(".") ?
          this.plugin.syncSafeAdapter.readBinary(`${modelsDir}/${name}`) : Promise.reject(new Error("Invalid model name."));
      }
      if (this.startupOpen) {
        let prepared = bytes;
        iframe.__pdfcraftReadStartup = async () => {
          if (prepared) {
            const first = prepared;
            prepared = null;
            return first;
          }
          return this.plugin.readRetrying(() => this.app.vault.readBinary(file));
        };
      }
      const page = build.template.replace("<!--PDFCRAFT_HOOK-->", makeHook(this.plugin.settings.renderer, startupUrl));
      this.pageUrl = URL.createObjectURL(new Blob([page], { type: "text/html" }));
      iframe.src = this.pageUrl;
      if (loadGeneration !== this.loadGeneration) return;
      const ready = await this.waitReady(iframe, 25e3, () => loadGeneration === this.loadGeneration);
      if (loadGeneration !== this.loadGeneration) return;
      if (!ready) {
        iframe.style.visibility = "";
        status.setText("PdfCraft took too long to start. Try reopening the PDF or switching the renderer to WebGL2 in the plugin settings.");
        new import_obsidian.Notice("PdfCraft took too long to start. Try reopening the PDF or switching Renderer to WebGL2 in the plugin settings.", 1e4);
        return;
      }
      if (!this.startupOpen) this.dropFile(iframe, file.name, bytes);
      this.initialDropDone = true;
      this.loadedFileKey = this.fileLoadKey(file);
      this.autoSaveSupportTimer = window.setTimeout(() => {
        this.autoSaveSupportTimer = null;
        if (this.plugin.settings.autoSave && !this.hostReady) {
          new import_obsidian.Notice("This PdfCraft web build did not enable the host bridge, so automatic saving is unavailable. Use its Save button.", 1e4);
        }
      }, 5e3);
      status.setText("Opening " + file.name + "\u2026");
      this.revealWhenOpened(iframe, status, loadGeneration);
      this.focusApp();
    } catch (e) {
      if (loadGeneration !== this.loadGeneration) return;
      console.error(e);
      status.setText("Could not start PdfCraft: " + (e?.message || e) + (e?.code === "ETIMEDOUT" ? ". The vault’s files may still be syncing (for example with Google Drive). Wait a moment, then reopen this PDF." : ""));
    }
  }
  async onUnloadFile(_file) {
    await this.flushAutoSaveBeforeClose();
    this.teardown();
  }
  async onClose() {
    await this.flushAutoSaveBeforeClose();
    this.teardown();
  }
  async saveFromFrame(file, name, blob, saveAs) {
    const automatic = this.autoSavePending;
    const generation = this.loadGeneration;
    try {
      if (automatic && (name !== file.name || saveAs)) throw new Error("Automatic save was stopped because PdfCraft switched to a different document.");
      await this.plugin.handleSave(file, name, blob, saveAs);
      if (generation === this.loadGeneration && this.initialDropDone) this.loadedFileKey = this.fileLoadKey(file);
      if (automatic) this.finishAutoSave(true);
      if (this.dirty) this.scheduleAutoSave();
    } catch (error) {
      console.error("PdfCraft: could not save", error);
      this.autoSaveUnavailable = automatic;
      if (automatic) this.finishAutoSave(false);
      new import_obsidian.Notice("PdfCraft: could not save: " + (error?.message || error), 1e4);
    }
  }
  finishAutoSave(saved) {
    if (this.autoSaveWatchdog !== null) window.clearTimeout(this.autoSaveWatchdog);
    this.autoSaveWatchdog = null;
    this.autoSavePending = false;
    this.autoSaveResolve?.(saved);
    this.autoSaveResolve = null;
    this.autoSavePromise = null;
  }
  scheduleAutoSave() {
    if (!this.plugin.settings.autoSave || this.plugin.settings.saveMode !== "overwrite" || !this.hostReady || !this.dirty || this.autoSavePending || this.autoSaveUnavailable) return;
    this.clearAutoSaveSchedule();
    this.autoSaveTimer = window.setTimeout(() => {
      this.autoSaveTimer = null;
      void this.beginAutoSave();
    }, 1e4);
  }
  beginAutoSave() {
    if (this.autoSavePending) return this.autoSavePromise;
    if (!this.plugin.settings.autoSave || this.plugin.settings.saveMode !== "overwrite" || !this.hostReady || !this.dirty || this.autoSaveUnavailable) return Promise.resolve(false);
    this.autoSavePending = true;
    this.autoSavePromise = new Promise((resolve) => { this.autoSaveResolve = resolve; });
    try {
      if (!this.iframe?.contentWindow?.__pdfcraftRequestSave?.()) throw new Error("Save shortcut unavailable");
    } catch (error) {
      this.autoSaveUnavailable = true;
      this.finishAutoSave(false);
      console.warn("PdfCraft: automatic save unavailable", error);
      new import_obsidian.Notice("PdfCraft automatic save could not start. Use PdfCraft's Save button for this PDF.", 1e4);
      return Promise.resolve(false);
    }
    this.autoSaveWatchdog = window.setTimeout(() => {
      if (!this.autoSavePending) return;
      this.autoSaveUnavailable = true;
      this.finishAutoSave(false);
      new import_obsidian.Notice("PdfCraft did not respond to automatic save. Use its Save button for this PDF.", 1e4);
    }, 3e4);
    return this.autoSavePromise;
  }
  async flushAutoSaveBeforeClose() {
    if (!this.dirty) return true;
    if (!this.plugin.settings.autoSave || this.plugin.settings.saveMode !== "overwrite") {
      new import_obsidian.Notice(`PdfCraft: unsaved changes in ${this.file?.name || "this PDF"} were not saved, because automatic saving is off. Use PdfCraft's Save button before leaving a PDF.`, 1e4);
      return false;
    }
    if (!this.hostReady) {
      new import_obsidian.Notice("PdfCraft still has unsaved changes; this web build did not expose automatic saving. Use PdfCraft's Save button before closing.", 1e4);
      return false;
    }
    this.clearAutoSaveSchedule();
    const saved = await Promise.race([this.beginAutoSave(), sleep(5e3).then(() => false)]);
    if (!saved) new import_obsidian.Notice("PdfCraft still has unsaved changes. Use its Save button before leaving this PDF.", 1e4);
    return saved;
  }
  clearAutoSaveSchedule() {
    if (this.autoSaveTimer !== null) window.clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = null;
  }
  clearAutoSaveTimers() {
    this.clearAutoSaveSchedule();
    if (this.autoSavePending) this.finishAutoSave(false);
    if (this.autoSaveWatchdog !== null) window.clearTimeout(this.autoSaveWatchdog);
    this.autoSaveWatchdog = null;
    if (this.autoSaveSupportTimer !== null) window.clearTimeout(this.autoSaveSupportTimer);
    this.autoSaveSupportTimer = null;
  }
  teardown() {
    this.loadGeneration++;
    this.loadRequest = null;
    this.loadedFileKey = null;
    this.frameDocument = null;
    this.cancelReadyWait?.();
    this.initialDropDone = false;
    this.detachResizeFreeze();
    this.clearAutoSaveTimers();
    this.hostReady = false;
    this.startupFailed = null;
    this.startupOpen = false;
    this.dirty = false;
    this.autoSaveUnavailable = false;
    if (this.msgHandler) this.messageWindow?.removeEventListener("message", this.msgHandler);
    this.msgHandler = null;
    this.messageWindow = null;
    if (this.iframe) {
      delete this.iframe.__pdfcraftReadStartup;
      delete this.iframe.__pdfcraftModule;
      delete this.iframe.__pdfcraftOcrWorker;
      delete this.iframe.__pdfcraftReadModel;
      this.iframe.src = "about:blank";
      this.iframe.remove();
      this.iframe = null;
    }
    if (this.pageUrl) {
      URL.revokeObjectURL(this.pageUrl);
      this.pageUrl = null;
    }
  }
  /** Dragging a pane divider makes PdfCraft rebuild its drawing surface on every frame, which is what causes the lag.
   *  So when a divider is grabbed, the frame is pinned at its current size (and ignores the mouse). When the divider is
   *  released the old picture is stretched smoothly to the new size, then PdfCraft gets the final size once.
   *  This only reacts to the mouse on a divider, never to size changes by itself, so it cannot start a resize loop. */
  attachResizeFreeze(iframe) {
    this.detachResizeFreeze();
    const host = this.contentEl;
    const win = host.ownerDocument.defaultView || window;
    let frozen = false;
    let animating = false;
    let settled = { w: 0, h: 0 };
    let animTimer = 0;
    let maxTimer = 0;
    let upTimer = 0;
    const smooth = () => this.plugin.settings.smoothResize !== false;
    const clearFrame = () => {
      const st = iframe.style;
      st.position = "";
      st.top = "";
      st.left = "";
      st.width = "";
      st.height = "";
      st.transform = "";
      st.transition = "";
      st.transformOrigin = "";
      st.pointerEvents = "";
    };
    const finish = () => {
      window.clearTimeout(animTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(upTimer);
      animating = false;
      frozen = false;
      unwatchRelease();
      clearFrame();
    };
    const reduceMotion = () => win.matchMedia && win.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const snap = () => {
      if (!frozen || animating) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h || Math.abs(w - settled.w) < 3 && Math.abs(h - settled.h) < 3 || reduceMotion()) return finish();
      animating = true;
      const st = iframe.style;
      st.transformOrigin = "0 0";
      st.transition = "transform 170ms cubic-bezier(0.2, 0.8, 0.2, 1)";
      void iframe.offsetWidth; // make the browser notice the starting state before animating
      st.transform = "scale(" + w / settled.w + ", " + h / settled.h + ")";
      animTimer = window.setTimeout(finish, 200);
    };
    const freeze = () => {
      if (frozen) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      settled = { w, h };
      frozen = true;
      const st = iframe.style;
      st.position = "absolute";
      st.top = "0";
      st.left = "0";
      st.width = w + "px";
      st.height = h + "px";
      st.pointerEvents = "none"; // lets the mouse-release reach Obsidian even over the frame
      maxTimer = window.setTimeout(snap, 8e3); // safety net: never stay frozen
      watchRelease();
    };
    const onDown = (e) => {
      const target = e && e.target;
      if (smooth() && !frozen && target && target.closest && target.closest(".workspace-leaf-resize-handle")) freeze();
    };
    const onUp = () => {
      if (frozen && !animating) {
        window.clearTimeout(upTimer);
        upTimer = window.setTimeout(snap, 50);
      }
    };
    const onMove = (e) => {
      if (frozen && !animating && e.buttons === 0) onUp(); // the mouse-up was missed
    };
    // Release and move listeners exist only while a divider is held, so ordinary mouse moves cost nothing.
    function watchRelease() {
      win.addEventListener("pointerup", onUp, true);
      win.addEventListener("pointercancel", onUp, true);
      win.addEventListener("pointermove", onMove, true);
    }
    function unwatchRelease() {
      win.removeEventListener("pointerup", onUp, true);
      win.removeEventListener("pointercancel", onUp, true);
      win.removeEventListener("pointermove", onMove, true);
    }
    win.addEventListener("pointerdown", onDown, true);
    this.resizeFreeze = {
      cleanup: () => {
        window.clearTimeout(animTimer);
        window.clearTimeout(maxTimer);
        window.clearTimeout(upTimer);
        win.removeEventListener("pointerdown", onDown, true);
        unwatchRelease();
        clearFrame();
      }
    };
  }
  detachResizeFreeze() {
    if (!this.resizeFreeze) return;
    this.resizeFreeze.cleanup();
    this.resizeFreeze = null;
  }
  /** Reveal on the next browser paint, without an arbitrary file-size-based delay. */
  revealWhenOpened(iframe, status, generation) {
    const win = iframe.ownerDocument.defaultView;
    win.requestAnimationFrame(() => {
      if (generation !== this.loadGeneration || this.iframe !== iframe) return;
      iframe.style.visibility = "";
      status?.remove();
    });
  }
  /** Obsidian moves a tab's DOM when you split/rearrange panes. Browsers reload an iframe that gets moved,
   *  so PdfCraft restarts empty. Wait for it to come back and hand the PDF over again. */
  async recoverAfterReload(iframe, file, generation) {
    const token = ++this.reloadToken;
    iframe.style.visibility = "hidden";
    const status = this.contentEl.createDiv({ cls: "pdfcraft-msg", text: "Reopening " + file.name + "\u2026" });
    const hadUnsaved = this.dirty;
    this.hostReady = false;
    this.startupFailed = null;
    this.dirty = false;
    this.clearAutoSaveSchedule();
    if (this.autoSavePending) this.finishAutoSave(false);
    const isCurrent = () => generation === this.loadGeneration && token === this.reloadToken && this.iframe === iframe;
    try {
      const ready = await this.waitReady(iframe, 25e3, isCurrent);
      if (!ready || !isCurrent()) {
        if (isCurrent()) iframe.style.visibility = "";
        status.remove();
        return;
      }
      const bytes = this.startupOpen ? null : await this.plugin.readRetrying(() => this.app.vault.readBinary(file));
      if (!isCurrent()) {
        status.remove();
        return;
      }
      if (bytes) this.dropFile(iframe, file.name, bytes);
      this.revealWhenOpened(iframe, status, generation);
      this.focusApp();
      if (hadUnsaved) {
        new import_obsidian.Notice("PdfCraft reloaded after the layout change. Edits made in the last few seconds before it were not saved.", 1e4);
      }
    } catch (e) {
      console.error("PdfCraft: could not restore the PDF after reload", e);
      if (isCurrent()) iframe.style.visibility = "";
      status.remove();
    }
  }
  /** Modern builds signal readiness; older builds retain canvas detection and file-drop compatibility. */
  async waitReady(iframe, timeoutMs = 25e3, isCurrent = () => true) {
    if (this.startupOpen) {
      if (!isCurrent()) return false;
      if (this.startupFailed) throw new Error(this.startupFailed);
      if (this.hostReady) return true;
      this.cancelReadyWait?.();
      const messageWindow = iframe.ownerDocument.defaultView;
      return new Promise((resolve, reject) => {
        let timer, canvasTimer, canvasReadyAt = null, finished = false;
        const cancel = () => finish(false);
        const finish = (ready, error) => {
          if (finished) return;
          finished = true;
          window.clearTimeout(timer);
          window.clearTimeout(canvasTimer);
          messageWindow.removeEventListener("message", onMessage);
          if (this.cancelReadyWait === cancel) this.cancelReadyWait = null;
          if (error) reject(error);
          else resolve(ready && isCurrent());
        };
        const onMessage = (event) => {
          if (event.source !== iframe.contentWindow) return;
          if (!isCurrent()) return finish(false);
          if (event.data?.type === "pdfcraft:ready") finish(true);
          else if (event.data?.type === "pdfcraft:failed") finish(false, new Error(String(event.data.error || "PdfCraft could not start.")));
        };
        this.cancelReadyWait = cancel;
        messageWindow.addEventListener("message", onMessage);
        // Opening a PDF must not depend on the optional host-saving bridge.
        // Keep the original canvas-ready check as a fallback for Electron hosts
        // that do not deliver the bridge's readiness message.
        const checkCanvas = () => {
          if (!isCurrent()) return finish(false);
          try {
            const canvas = iframe.contentWindow?.document.getElementById("pdfcraft");
            if (canvas && (canvas.width !== 300 || canvas.height !== 150)) {
              if (canvasReadyAt === null) canvasReadyAt = Date.now();
              if (Date.now() - canvasReadyAt >= 400) return finish(true);
            } else canvasReadyAt = null;
          } catch (_) {}
          canvasTimer = window.setTimeout(checkCanvas, 100);
        };
        checkCanvas();
        timer = window.setTimeout(() => finish(false), timeoutMs);
      });
    }
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (!isCurrent()) return false;
      if (this.startupFailed) throw new Error(this.startupFailed);
      if (this.hostReady) return true;
      try {
        const c = iframe.contentWindow?.document.getElementById("pdfcraft");
        if (c && (c.width !== 300 || c.height !== 150)) {
          // Canvas resizing can precede app construction. Bridge-capable builds
          // must finish constructing their app before we reveal or send anything.
          await sleep(400);
          return isCurrent();
        }
      } catch (_) {
      }
      await sleep(100);
    }
    return false;
  }
  dropFile(iframe, name, bytes) {
    const win = iframe.contentWindow;
    const canvas = win.document.getElementById("pdfcraft");
    const file = new win.File([bytes], name, { type: "application/pdf" });
    const dt = new win.DataTransfer();
    dt.items.add(file);
    const fire = (type) => canvas.dispatchEvent(new win.DragEvent(type, { dataTransfer: dt, bubbles: true, cancelable: true }));
    fire("dragenter");
    fire("dragover");
    fire("drop");
  }
};
var ConfirmModal = class extends import_obsidian.Modal {
  constructor(app, title, message, buttonText, onConfirm) {
    super(app);
    this.titleText = title;
    this.message = message;
    this.buttonText = buttonText;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    this.titleEl.setText(this.titleText);
    this.contentEl.createEl("p", { text: this.message });
    new import_obsidian.Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton((b) => b.setButtonText(this.buttonText).setWarning().onClick(async () => {
      this.close();
      await this.onConfirm();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var PdfCraftSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  async display() {
    const { containerEl } = this;
    containerEl.empty();
    const s = this.plugin.settings;
    const defaultSetting = new import_obsidian.Setting(containerEl).setName("Default viewer when opening a PDF").setDesc("Choose which viewer opens PDFs from the file list. PdfCraft is the default. Existing PDF tabs keep their current viewer; use the switch button in a PDF tab to change one tab.");
    defaultSetting.addButton((button) => {
      button.setButtonText("PdfCraft");
      if (s.takeOver) button.setCta();
      button.onClick(async () => {
        if (s.takeOver) return;
        s.takeOver = true;
        await this.plugin.saveSettings();
        if (this.plugin.enabledHere) this.plugin.applyTakeover(true);
        void this.display();
      });
    });
    defaultSetting.addButton((button) => {
      button.setButtonText("Obsidian");
      if (!s.takeOver) button.setCta();
      button.onClick(async () => {
        if (!s.takeOver) return;
        s.takeOver = false;
        await this.plugin.saveSettings();
        if (this.plugin.enabledHere) this.plugin.applyTakeover(false);
        void this.display();
      });
    });
    const linkSetting = new import_obsidian.Setting(containerEl).setName("Default viewer when clicking a PDF link").setDesc("Choose which viewer opens PDF links in notes. Obsidian's native viewer is the default. The mobile setting below takes precedence when PdfCraft is disabled there.");
    linkSetting.addButton((button) => {
      button.setButtonText("Obsidian");
      if (s.linkViewer !== "pdfcraft") button.setCta();
      button.onClick(async () => {
        if (s.linkViewer === "native") return;
        s.linkViewer = "native";
        await this.plugin.saveSettings();
        void this.display();
      });
    });
    linkSetting.addButton((button) => {
      button.setButtonText("PdfCraft");
      if (s.linkViewer === "pdfcraft") button.setCta();
      button.onClick(async () => {
        if (s.linkViewer === "pdfcraft") return;
        s.linkViewer = "pdfcraft";
        await this.plugin.saveSettings();
        void this.display();
      });
    });
    new import_obsidian.Setting(containerEl).setName("Enable PdfCraft on mobile").setDesc("Off by default. When off, PDFs on mobile use Obsidian's native viewer. Turn on to use the selected default viewer or switch individual PDF tabs to PdfCraft. Mobile support is still experimental.").addToggle(
      (toggle) => toggle.setValue(s.enableOnMobile).onChange(async (value) => {
        s.enableOnMobile = value;
        await this.plugin.saveSettings();
        await this.plugin.updateMobileAvailability();
      })
    );
    const versions = await this.plugin.listVersions();
    new import_obsidian.Setting(containerEl).setName("PdfCraft version in use").setDesc("Old versions are kept, so you can switch back if a new one misbehaves. Open PDF tabs reload to use the new version (a tab with unsaved changes it can't save is left as it is).").addDropdown((d) => {
      d.addOption("", versions.length ? `Newest installed (${versions[0]})` : "None installed");
      versions.forEach((v) => d.addOption(v, v));
      d.setValue(s.activeVersion).onChange(async (v) => {
        s.activeVersion = v;
        await this.plugin.saveSettings();
        await this.plugin.reloadOutdatedViews();
      });
    });
    new import_obsidian.Setting(containerEl).setName("Get a newer PdfCraft").setDesc("Downloads the latest web build from GitHub next to the old ones. It is not activated until you pick it above. You can also unzip a web build by hand into the plugin's pdfcraft-web folder, in its own sub-folder.").addButton(
      (b) => b.setButtonText("Download latest").onClick(async () => {
        await this.plugin.downloadLatest();
        this.display();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Check for PdfCraft updates").setDesc("Once a day at startup, asks GitHub whether a newer PdfCraft web build exists and shows a notice if so. Nothing is downloaded until you choose to.").addToggle(
      (t) => t.setValue(s.checkUpdates).onChange(async (v) => {
        s.checkUpdates = v;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Renderer").setDesc("If PdfCraft feels laggy, try \u201CWebGL2\u201D: it stops PdfCraft from using WebGPU, which can be slow or software-emulated on some computers. Open PDF tabs reload to use it.").addDropdown(
      (d) => d.addOption("auto", "Automatic (default)").addOption("webgl", "WebGL2").setValue(s.renderer).onChange(async (v) => {
        s.renderer = v;
        await this.plugin.saveSettings();
        await this.plugin.reloadOutdatedViews();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Preload PdfCraft at startup").setDesc("Loads and compiles the PdfCraft engine about 20 seconds after startup, so it doesn't slow Obsidian down. Later PDF tabs reuse the compiled engine. Uses additional memory.").addToggle(
      (t) => t.setValue(s.preload).onChange(async (v) => {
        s.preload = v;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Keyboard shortcuts inside PdfCraft").setDesc(
      "Which shortcuts work while PdfCraft has focus. \u2022 Common editing keys: Obsidian hotkeys (reload, command palette, switch tab\u2026) work, but PdfCraft keeps find, copy, paste, undo, save and zoom. \u2022 PdfCraft only: every shortcut goes to PdfCraft, none to Obsidian. \u2022 Obsidian only: all Ctrl/Cmd/Alt shortcuts and F-keys go to Obsidian and PdfCraft's own shortcuts (including copy and paste) are off. Typing and the mouse still work."
    ).addDropdown(
      (d) => d.addOption("common", "PdfCraft keeps common editing keys").addOption("pdfcraft", "PdfCraft shortcuts only").addOption("obsidian", "Obsidian shortcuts only").setValue(s.hotkeyMode).onChange(async (v) => {
        s.hotkeyMode = v;
        s.forwardHotkeys = v !== "pdfcraft";
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Smooth resizing").setDesc(
      "While you drag a pane divider, PdfCraft keeps its old size and snaps to the new size when you let go. Turn this off to let PdfCraft resize live (laggier), for example to check whether a visual glitch comes from this feature."
    ).addToggle(
      (t) => t.setValue(s.smoothResize !== false).onChange(async (v) => {
        s.smoothResize = v;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("When saving").setDesc("Overwrite the original PDF, or always create a separate \u201C(edited)\u201D copy next to it.").addDropdown(
      (d) => d.addOption("overwrite", "Overwrite original").addOption("copy", "Save as new copy").setValue(s.saveMode).onChange(async (v) => {
        s.saveMode = v;
        await this.plugin.saveSettings();
        this.plugin.refreshAutoSaveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Save changes automatically").setDesc("On by default. When PdfCraft reports unsaved changes, save to the open vault PDF after 10 seconds without input. Requires Overwrite original above and a PdfCraft web build with the host bridge (0.6.0 or newer). Backups still apply.").addToggle(
      (toggle) => toggle.setValue(s.autoSave).onChange(async (value) => {
        s.autoSave = value;
        await this.plugin.saveSettings();
        this.plugin.refreshAutoSaveSettings();
      })
    );
    new import_obsidian.Setting(containerEl).setName("Keep a backup before overwriting").setDesc("Stores the last 10 originals in the plugin's backups folder (PdfCraft is still alpha software).").addToggle(
      (t) => t.setValue(s.backupOnSave).onChange(async (v) => {
        s.backupOnSave = v;
        await this.plugin.saveSettings();
      })
    );
    const info = await this.plugin.backupInfo();
    const mb = (info.bytes / 1048576).toFixed(1);
    new import_obsidian.Setting(containerEl).setName("Delete all backups").setDesc(info.count ? `${info.count} backup file(s), about ${mb} MB. This cannot be undone.` : "No backups stored.").addButton((b) => {
      b.setButtonText("Delete all backups").setWarning().setDisabled(!info.count).onClick(() => {
        new ConfirmModal(this.app, "Delete all backups?", `This permanently deletes ${info.count} backup PDF(s) (${mb} MB) from the plugin's backups folder. Your PDFs in the vault are not touched.`, "Delete", async () => {
          const n = await this.plugin.deleteAllBackups();
          new import_obsidian.Notice(`Deleted ${n} backup(s).`);
          void this.display();
        }).open();
      });
    });
    let chosen = versions[0] || "";
    const delSetting = new import_obsidian.Setting(containerEl).setName("Delete an installed PdfCraft version").setDesc(versions.length ? "Permanently removes that version's folder from the plugin. Open PDF tabs using it reload with the version selected above." : "No versions installed.");
    delSetting.addDropdown((d) => {
      versions.forEach((v) => d.addOption(v, v));
      if (chosen) d.setValue(chosen);
      d.onChange((v) => {
        chosen = v;
      });
    });
    delSetting.addButton((b) => {
      b.setButtonText("Delete version").setWarning().setDisabled(!versions.length).onClick(() => {
        if (!chosen) return;
        const only = versions.length === 1;
        const msg = `This permanently deletes PdfCraft ${chosen} from the plugin folder.` + (only ? " It is the only version installed, so PDFs will not open in PdfCraft until you download one again." : "") + (s.activeVersion === chosen ? " It is your selected version; the plugin will fall back to the newest remaining one." : "");
        new ConfirmModal(this.app, `Delete PdfCraft ${chosen}?`, msg, "Delete", async () => {
          try {
            await this.plugin.deleteVersion(chosen);
            new import_obsidian.Notice(`Deleted PdfCraft ${chosen}.`);
          } catch (e) {
            console.error(e);
            new import_obsidian.Notice("Could not delete: " + (e?.message || e), 1e4);
          }
          void this.display();
        }).open();
      });
    });
  }
};
