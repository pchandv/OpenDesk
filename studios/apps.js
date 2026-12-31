var Ac = { exports: {} }, Cu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qo;
function X1() {
  if (Qo) return Cu;
  Qo = 1;
  var s = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function h(c, g, E) {
    var _ = null;
    if (E !== void 0 && (_ = "" + E), g.key !== void 0 && (_ = "" + g.key), "key" in g) {
      E = {};
      for (var C in g)
        C !== "key" && (E[C] = g[C]);
    } else E = g;
    return g = E.ref, {
      $$typeof: s,
      type: c,
      key: _,
      ref: g !== void 0 ? g : null,
      props: E
    };
  }
  return Cu.Fragment = r, Cu.jsx = h, Cu.jsxs = h, Cu;
}
var Zo;
function Q1() {
  return Zo || (Zo = 1, Ac.exports = X1()), Ac.exports;
}
var H = Q1(), Tc = { exports: {} }, ll = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vo;
function Z1() {
  if (Vo) return ll;
  Vo = 1;
  var s = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), h = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), E = Symbol.for("react.consumer"), _ = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), O = Symbol.for("react.activity"), B = Symbol.iterator;
  function G(v) {
    return v === null || typeof v != "object" ? null : (v = B && v[B] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var j = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Q = Object.assign, F = {};
  function I(v, x, Y) {
    this.props = v, this.context = x, this.refs = F, this.updater = Y || j;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(v, x) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, x, "setState");
  }, I.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function ml() {
  }
  ml.prototype = I.prototype;
  function ul(v, x, Y) {
    this.props = v, this.context = x, this.refs = F, this.updater = Y || j;
  }
  var il = ul.prototype = new ml();
  il.constructor = ul, Q(il, I.prototype), il.isPureReactComponent = !0;
  var vl = Array.isArray;
  function fl() {
  }
  var Z = { H: null, A: null, T: null, S: null }, w = Object.prototype.hasOwnProperty;
  function $(v, x, Y) {
    var X = Y.ref;
    return {
      $$typeof: s,
      type: v,
      key: x,
      ref: X !== void 0 ? X : null,
      props: Y
    };
  }
  function Al(v, x) {
    return $(v.type, x, v.props);
  }
  function Yl(v) {
    return typeof v == "object" && v !== null && v.$$typeof === s;
  }
  function yl(v) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(Y) {
      return x[Y];
    });
  }
  var Jl = /\/+/g;
  function Cl(v, x) {
    return typeof v == "object" && v !== null && v.key != null ? yl("" + v.key) : x.toString(36);
  }
  function Ol(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(fl, fl) : (v.status = "pending", v.then(
          function(x) {
            v.status === "pending" && (v.status = "fulfilled", v.value = x);
          },
          function(x) {
            v.status === "pending" && (v.status = "rejected", v.reason = x);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function d(v, x, Y, X, K) {
    var P = typeof v;
    (P === "undefined" || P === "boolean") && (v = null);
    var dl = !1;
    if (v === null) dl = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          dl = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case s:
            case r:
              dl = !0;
              break;
            case p:
              return dl = v._init, d(
                dl(v._payload),
                x,
                Y,
                X,
                K
              );
          }
      }
    if (dl)
      return K = K(v), dl = X === "" ? "." + Cl(v, 0) : X, vl(K) ? (Y = "", dl != null && (Y = dl.replace(Jl, "$&/") + "/"), d(K, x, Y, "", function(na) {
        return na;
      })) : K != null && (Yl(K) && (K = Al(
        K,
        Y + (K.key == null || v && v.key === K.key ? "" : ("" + K.key).replace(
          Jl,
          "$&/"
        ) + "/") + dl
      )), x.push(K)), 1;
    dl = 0;
    var Vl = X === "" ? "." : X + ":";
    if (vl(v))
      for (var Rl = 0; Rl < v.length; Rl++)
        X = v[Rl], P = Vl + Cl(X, Rl), dl += d(
          X,
          x,
          Y,
          P,
          K
        );
    else if (Rl = G(v), typeof Rl == "function")
      for (v = Rl.call(v), Rl = 0; !(X = v.next()).done; )
        X = X.value, P = Vl + Cl(X, Rl++), dl += d(
          X,
          x,
          Y,
          P,
          K
        );
    else if (P === "object") {
      if (typeof v.then == "function")
        return d(
          Ol(v),
          x,
          Y,
          X,
          K
        );
      throw x = String(v), Error(
        "Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return dl;
  }
  function D(v, x, Y) {
    if (v == null) return v;
    var X = [], K = 0;
    return d(v, X, "", "", function(P) {
      return x.call(Y, P, K++);
    }), X;
  }
  function q(v) {
    if (v._status === -1) {
      var x = v._result;
      x = x(), x.then(
        function(Y) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = Y);
        },
        function(Y) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = Y);
        }
      ), v._status === -1 && (v._status = 0, v._result = x);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var J = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var x = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(x)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  }, nl = {
    map: D,
    forEach: function(v, x, Y) {
      D(
        v,
        function() {
          x.apply(this, arguments);
        },
        Y
      );
    },
    count: function(v) {
      var x = 0;
      return D(v, function() {
        x++;
      }), x;
    },
    toArray: function(v) {
      return D(v, function(x) {
        return x;
      }) || [];
    },
    only: function(v) {
      if (!Yl(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return ll.Activity = O, ll.Children = nl, ll.Component = I, ll.Fragment = h, ll.Profiler = g, ll.PureComponent = ul, ll.StrictMode = c, ll.Suspense = A, ll.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z, ll.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return Z.H.useMemoCache(v);
    }
  }, ll.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, ll.cacheSignal = function() {
    return null;
  }, ll.cloneElement = function(v, x, Y) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var X = Q({}, v.props), K = v.key;
    if (x != null)
      for (P in x.key !== void 0 && (K = "" + x.key), x)
        !w.call(x, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && x.ref === void 0 || (X[P] = x[P]);
    var P = arguments.length - 2;
    if (P === 1) X.children = Y;
    else if (1 < P) {
      for (var dl = Array(P), Vl = 0; Vl < P; Vl++)
        dl[Vl] = arguments[Vl + 2];
      X.children = dl;
    }
    return $(v.type, K, X);
  }, ll.createContext = function(v) {
    return v = {
      $$typeof: _,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: E,
      _context: v
    }, v;
  }, ll.createElement = function(v, x, Y) {
    var X, K = {}, P = null;
    if (x != null)
      for (X in x.key !== void 0 && (P = "" + x.key), x)
        w.call(x, X) && X !== "key" && X !== "__self" && X !== "__source" && (K[X] = x[X]);
    var dl = arguments.length - 2;
    if (dl === 1) K.children = Y;
    else if (1 < dl) {
      for (var Vl = Array(dl), Rl = 0; Rl < dl; Rl++)
        Vl[Rl] = arguments[Rl + 2];
      K.children = Vl;
    }
    if (v && v.defaultProps)
      for (X in dl = v.defaultProps, dl)
        K[X] === void 0 && (K[X] = dl[X]);
    return $(v, P, K);
  }, ll.createRef = function() {
    return { current: null };
  }, ll.forwardRef = function(v) {
    return { $$typeof: C, render: v };
  }, ll.isValidElement = Yl, ll.lazy = function(v) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: v },
      _init: q
    };
  }, ll.memo = function(v, x) {
    return {
      $$typeof: S,
      type: v,
      compare: x === void 0 ? null : x
    };
  }, ll.startTransition = function(v) {
    var x = Z.T, Y = {};
    Z.T = Y;
    try {
      var X = v(), K = Z.S;
      K !== null && K(Y, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(fl, J);
    } catch (P) {
      J(P);
    } finally {
      x !== null && Y.types !== null && (x.types = Y.types), Z.T = x;
    }
  }, ll.unstable_useCacheRefresh = function() {
    return Z.H.useCacheRefresh();
  }, ll.use = function(v) {
    return Z.H.use(v);
  }, ll.useActionState = function(v, x, Y) {
    return Z.H.useActionState(v, x, Y);
  }, ll.useCallback = function(v, x) {
    return Z.H.useCallback(v, x);
  }, ll.useContext = function(v) {
    return Z.H.useContext(v);
  }, ll.useDebugValue = function() {
  }, ll.useDeferredValue = function(v, x) {
    return Z.H.useDeferredValue(v, x);
  }, ll.useEffect = function(v, x) {
    return Z.H.useEffect(v, x);
  }, ll.useEffectEvent = function(v) {
    return Z.H.useEffectEvent(v);
  }, ll.useId = function() {
    return Z.H.useId();
  }, ll.useImperativeHandle = function(v, x, Y) {
    return Z.H.useImperativeHandle(v, x, Y);
  }, ll.useInsertionEffect = function(v, x) {
    return Z.H.useInsertionEffect(v, x);
  }, ll.useLayoutEffect = function(v, x) {
    return Z.H.useLayoutEffect(v, x);
  }, ll.useMemo = function(v, x) {
    return Z.H.useMemo(v, x);
  }, ll.useOptimistic = function(v, x) {
    return Z.H.useOptimistic(v, x);
  }, ll.useReducer = function(v, x, Y) {
    return Z.H.useReducer(v, x, Y);
  }, ll.useRef = function(v) {
    return Z.H.useRef(v);
  }, ll.useState = function(v) {
    return Z.H.useState(v);
  }, ll.useSyncExternalStore = function(v, x, Y) {
    return Z.H.useSyncExternalStore(
      v,
      x,
      Y
    );
  }, ll.useTransition = function() {
    return Z.H.useTransition();
  }, ll.version = "19.2.4", ll;
}
var Lo;
function Hc() {
  return Lo || (Lo = 1, Tc.exports = Z1()), Tc.exports;
}
var tl = Hc(), pc = { exports: {} }, Nu = {}, Mc = { exports: {} }, _c = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ko;
function V1() {
  return Ko || (Ko = 1, (function(s) {
    function r(d, D) {
      var q = d.length;
      d.push(D);
      l: for (; 0 < q; ) {
        var J = q - 1 >>> 1, nl = d[J];
        if (0 < g(nl, D))
          d[J] = D, d[q] = nl, q = J;
        else break l;
      }
    }
    function h(d) {
      return d.length === 0 ? null : d[0];
    }
    function c(d) {
      if (d.length === 0) return null;
      var D = d[0], q = d.pop();
      if (q !== D) {
        d[0] = q;
        l: for (var J = 0, nl = d.length, v = nl >>> 1; J < v; ) {
          var x = 2 * (J + 1) - 1, Y = d[x], X = x + 1, K = d[X];
          if (0 > g(Y, q))
            X < nl && 0 > g(K, Y) ? (d[J] = K, d[X] = q, J = X) : (d[J] = Y, d[x] = q, J = x);
          else if (X < nl && 0 > g(K, q))
            d[J] = K, d[X] = q, J = X;
          else break l;
        }
      }
      return D;
    }
    function g(d, D) {
      var q = d.sortIndex - D.sortIndex;
      return q !== 0 ? q : d.id - D.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var E = performance;
      s.unstable_now = function() {
        return E.now();
      };
    } else {
      var _ = Date, C = _.now();
      s.unstable_now = function() {
        return _.now() - C;
      };
    }
    var A = [], S = [], p = 1, O = null, B = 3, G = !1, j = !1, Q = !1, F = !1, I = typeof setTimeout == "function" ? setTimeout : null, ml = typeof clearTimeout == "function" ? clearTimeout : null, ul = typeof setImmediate < "u" ? setImmediate : null;
    function il(d) {
      for (var D = h(S); D !== null; ) {
        if (D.callback === null) c(S);
        else if (D.startTime <= d)
          c(S), D.sortIndex = D.expirationTime, r(A, D);
        else break;
        D = h(S);
      }
    }
    function vl(d) {
      if (Q = !1, il(d), !j)
        if (h(A) !== null)
          j = !0, fl || (fl = !0, yl());
        else {
          var D = h(S);
          D !== null && Ol(vl, D.startTime - d);
        }
    }
    var fl = !1, Z = -1, w = 5, $ = -1;
    function Al() {
      return F ? !0 : !(s.unstable_now() - $ < w);
    }
    function Yl() {
      if (F = !1, fl) {
        var d = s.unstable_now();
        $ = d;
        var D = !0;
        try {
          l: {
            j = !1, Q && (Q = !1, ml(Z), Z = -1), G = !0;
            var q = B;
            try {
              t: {
                for (il(d), O = h(A); O !== null && !(O.expirationTime > d && Al()); ) {
                  var J = O.callback;
                  if (typeof J == "function") {
                    O.callback = null, B = O.priorityLevel;
                    var nl = J(
                      O.expirationTime <= d
                    );
                    if (d = s.unstable_now(), typeof nl == "function") {
                      O.callback = nl, il(d), D = !0;
                      break t;
                    }
                    O === h(A) && c(A), il(d);
                  } else c(A);
                  O = h(A);
                }
                if (O !== null) D = !0;
                else {
                  var v = h(S);
                  v !== null && Ol(
                    vl,
                    v.startTime - d
                  ), D = !1;
                }
              }
              break l;
            } finally {
              O = null, B = q, G = !1;
            }
            D = void 0;
          }
        } finally {
          D ? yl() : fl = !1;
        }
      }
    }
    var yl;
    if (typeof ul == "function")
      yl = function() {
        ul(Yl);
      };
    else if (typeof MessageChannel < "u") {
      var Jl = new MessageChannel(), Cl = Jl.port2;
      Jl.port1.onmessage = Yl, yl = function() {
        Cl.postMessage(null);
      };
    } else
      yl = function() {
        I(Yl, 0);
      };
    function Ol(d, D) {
      Z = I(function() {
        d(s.unstable_now());
      }, D);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(d) {
      d.callback = null;
    }, s.unstable_forceFrameRate = function(d) {
      0 > d || 125 < d ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : w = 0 < d ? Math.floor(1e3 / d) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, s.unstable_next = function(d) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = B;
      }
      var q = B;
      B = D;
      try {
        return d();
      } finally {
        B = q;
      }
    }, s.unstable_requestPaint = function() {
      F = !0;
    }, s.unstable_runWithPriority = function(d, D) {
      switch (d) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          d = 3;
      }
      var q = B;
      B = d;
      try {
        return D();
      } finally {
        B = q;
      }
    }, s.unstable_scheduleCallback = function(d, D, q) {
      var J = s.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? J + q : J) : q = J, d) {
        case 1:
          var nl = -1;
          break;
        case 2:
          nl = 250;
          break;
        case 5:
          nl = 1073741823;
          break;
        case 4:
          nl = 1e4;
          break;
        default:
          nl = 5e3;
      }
      return nl = q + nl, d = {
        id: p++,
        callback: D,
        priorityLevel: d,
        startTime: q,
        expirationTime: nl,
        sortIndex: -1
      }, q > J ? (d.sortIndex = q, r(S, d), h(A) === null && d === h(S) && (Q ? (ml(Z), Z = -1) : Q = !0, Ol(vl, q - J))) : (d.sortIndex = nl, r(A, d), j || G || (j = !0, fl || (fl = !0, yl()))), d;
    }, s.unstable_shouldYield = Al, s.unstable_wrapCallback = function(d) {
      var D = B;
      return function() {
        var q = B;
        B = D;
        try {
          return d.apply(this, arguments);
        } finally {
          B = q;
        }
      };
    };
  })(_c)), _c;
}
var wo;
function L1() {
  return wo || (wo = 1, Mc.exports = V1()), Mc.exports;
}
var Oc = { exports: {} }, lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jo;
function K1() {
  if (Jo) return lt;
  Jo = 1;
  var s = Hc();
  function r(A) {
    var S = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var p = 2; p < arguments.length; p++)
        S += "&args[]=" + encodeURIComponent(arguments[p]);
    }
    return "Minified React error #" + A + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h() {
  }
  var c = {
    d: {
      f: h,
      r: function() {
        throw Error(r(522));
      },
      D: h,
      C: h,
      L: h,
      m: h,
      X: h,
      S: h,
      M: h
    },
    p: 0,
    findDOMNode: null
  }, g = Symbol.for("react.portal");
  function E(A, S, p) {
    var O = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: g,
      key: O == null ? null : "" + O,
      children: A,
      containerInfo: S,
      implementation: p
    };
  }
  var _ = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function C(A, S) {
    if (A === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, lt.createPortal = function(A, S) {
    var p = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(r(299));
    return E(A, S, null, p);
  }, lt.flushSync = function(A) {
    var S = _.T, p = c.p;
    try {
      if (_.T = null, c.p = 2, A) return A();
    } finally {
      _.T = S, c.p = p, c.d.f();
    }
  }, lt.preconnect = function(A, S) {
    typeof A == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, c.d.C(A, S));
  }, lt.prefetchDNS = function(A) {
    typeof A == "string" && c.d.D(A);
  }, lt.preinit = function(A, S) {
    if (typeof A == "string" && S && typeof S.as == "string") {
      var p = S.as, O = C(p, S.crossOrigin), B = typeof S.integrity == "string" ? S.integrity : void 0, G = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      p === "style" ? c.d.S(
        A,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: O,
          integrity: B,
          fetchPriority: G
        }
      ) : p === "script" && c.d.X(A, {
        crossOrigin: O,
        integrity: B,
        fetchPriority: G,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, lt.preinitModule = function(A, S) {
    if (typeof A == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var p = C(
            S.as,
            S.crossOrigin
          );
          c.d.M(A, {
            crossOrigin: p,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0
          });
        }
      } else S == null && c.d.M(A);
  }, lt.preload = function(A, S) {
    if (typeof A == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var p = S.as, O = C(p, S.crossOrigin);
      c.d.L(A, p, {
        crossOrigin: O,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, lt.preloadModule = function(A, S) {
    if (typeof A == "string")
      if (S) {
        var p = C(S.as, S.crossOrigin);
        c.d.m(A, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: p,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0
        });
      } else c.d.m(A);
  }, lt.requestFormReset = function(A) {
    c.d.r(A);
  }, lt.unstable_batchedUpdates = function(A, S) {
    return A(S);
  }, lt.useFormState = function(A, S, p) {
    return _.H.useFormState(A, S, p);
  }, lt.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, lt.version = "19.2.4", lt;
}
var Wo;
function w1() {
  if (Wo) return Oc.exports;
  Wo = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (r) {
        console.error(r);
      }
  }
  return s(), Oc.exports = K1(), Oc.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $o;
function J1() {
  if ($o) return Nu;
  $o = 1;
  var s = L1(), r = Hc(), h = w1();
  function c(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function g(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function E(l) {
    var t = l, a = l;
    if (l.alternate) for (; t.return; ) t = t.return;
    else {
      l = t;
      do
        t = l, (t.flags & 4098) !== 0 && (a = t.return), l = t.return;
      while (l);
    }
    return t.tag === 3 ? a : null;
  }
  function _(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function C(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function A(l) {
    if (E(l) !== l)
      throw Error(c(188));
  }
  function S(l) {
    var t = l.alternate;
    if (!t) {
      if (t = E(l), t === null) throw Error(c(188));
      return t !== l ? null : l;
    }
    for (var a = l, e = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (e = u.return, e !== null) {
          a = e;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === a) return A(u), l;
          if (n === e) return A(u), t;
          n = n.sibling;
        }
        throw Error(c(188));
      }
      if (a.return !== e.return) a = u, e = n;
      else {
        for (var i = !1, f = u.child; f; ) {
          if (f === a) {
            i = !0, a = u, e = n;
            break;
          }
          if (f === e) {
            i = !0, e = u, a = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === a) {
              i = !0, a = n, e = u;
              break;
            }
            if (f === e) {
              i = !0, e = n, a = u;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(c(189));
        }
      }
      if (a.alternate !== e) throw Error(c(190));
    }
    if (a.tag !== 3) throw Error(c(188));
    return a.stateNode.current === a ? l : t;
  }
  function p(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = p(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  var O = Object.assign, B = Symbol.for("react.element"), G = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), Q = Symbol.for("react.fragment"), F = Symbol.for("react.strict_mode"), I = Symbol.for("react.profiler"), ml = Symbol.for("react.consumer"), ul = Symbol.for("react.context"), il = Symbol.for("react.forward_ref"), vl = Symbol.for("react.suspense"), fl = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), $ = Symbol.for("react.activity"), Al = Symbol.for("react.memo_cache_sentinel"), Yl = Symbol.iterator;
  function yl(l) {
    return l === null || typeof l != "object" ? null : (l = Yl && l[Yl] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var Jl = Symbol.for("react.client.reference");
  function Cl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Jl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Q:
        return "Fragment";
      case I:
        return "Profiler";
      case F:
        return "StrictMode";
      case vl:
        return "Suspense";
      case fl:
        return "SuspenseList";
      case $:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case j:
          return "Portal";
        case ul:
          return l.displayName || "Context";
        case ml:
          return (l._context.displayName || "Context") + ".Consumer";
        case il:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Z:
          return t = l.displayName || null, t !== null ? t : Cl(l.type) || "Memo";
        case w:
          t = l._payload, l = l._init;
          try {
            return Cl(l(t));
          } catch {
          }
      }
    return null;
  }
  var Ol = Array.isArray, d = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, q = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, J = [], nl = -1;
  function v(l) {
    return { current: l };
  }
  function x(l) {
    0 > nl || (l.current = J[nl], J[nl] = null, nl--);
  }
  function Y(l, t) {
    nl++, J[nl] = l.current, l.current = t;
  }
  var X = v(null), K = v(null), P = v(null), dl = v(null);
  function Vl(l, t) {
    switch (Y(P, t), Y(K, l), Y(X, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? so(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = so(t), l = ro(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    x(X), Y(X, l);
  }
  function Rl() {
    x(X), x(K), x(P);
  }
  function na(l) {
    l.memoizedState !== null && Y(dl, l);
    var t = X.current, a = ro(t, l.type);
    t !== a && (Y(K, l), Y(X, a));
  }
  function Na(l) {
    K.current === l && (x(X), x(K)), dl.current === l && (x(dl), Ou._currentValue = q);
  }
  var Ia, Pa;
  function Ct(l) {
    if (Ia === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ia = t && t[1] || "", Pa = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ia + l + Pa;
  }
  var ui = !1;
  function ni(l, t) {
    if (!l || ui) return "";
    ui = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var R = function() {
                throw Error();
              };
              if (Object.defineProperty(R.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(R, []);
                } catch (M) {
                  var T = M;
                }
                Reflect.construct(l, [], R);
              } else {
                try {
                  R.call();
                } catch (M) {
                  T = M;
                }
                l.call(R.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (M) {
                T = M;
              }
              (R = l()) && typeof R.catch == "function" && R.catch(function() {
              });
            }
          } catch (M) {
            if (M && T && typeof M.stack == "string")
              return [M.stack, T.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var o = i.split(`
`), z = f.split(`
`);
        for (u = e = 0; e < o.length && !o[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; u < z.length && !z[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (e === o.length || u === z.length)
          for (e = o.length - 1, u = z.length - 1; 1 <= e && 0 <= u && o[e] !== z[u]; )
            u--;
        for (; 1 <= e && 0 <= u; e--, u--)
          if (o[e] !== z[u]) {
            if (e !== 1 || u !== 1)
              do
                if (e--, u--, 0 > u || o[e] !== z[u]) {
                  var U = `
` + o[e].replace(" at new ", " at ");
                  return l.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", l.displayName)), U;
                }
              while (1 <= e && 0 <= u);
            break;
          }
      }
    } finally {
      ui = !1, Error.prepareStackTrace = a;
    }
    return (a = l ? l.displayName || l.name : "") ? Ct(a) : "";
  }
  function gv(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ct(l.type);
      case 16:
        return Ct("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ct("Suspense Fallback") : Ct("Suspense");
      case 19:
        return Ct("SuspenseList");
      case 0:
      case 15:
        return ni(l.type, !1);
      case 11:
        return ni(l.type.render, !1);
      case 1:
        return ni(l.type, !0);
      case 31:
        return Ct("Activity");
      default:
        return "";
    }
  }
  function Xc(l) {
    try {
      var t = "", a = null;
      do
        t += gv(l, a), a = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var ii = Object.prototype.hasOwnProperty, fi = s.unstable_scheduleCallback, ci = s.unstable_cancelCallback, Sv = s.unstable_shouldYield, bv = s.unstable_requestPaint, rt = s.unstable_now, zv = s.unstable_getCurrentPriorityLevel, Qc = s.unstable_ImmediatePriority, Zc = s.unstable_UserBlockingPriority, qu = s.unstable_NormalPriority, Ev = s.unstable_LowPriority, Vc = s.unstable_IdlePriority, Av = s.log, Tv = s.unstable_setDisableYieldValue, Ge = null, ot = null;
  function ia(l) {
    if (typeof Av == "function" && Tv(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(Ge, l);
      } catch {
      }
  }
  var vt = Math.clz32 ? Math.clz32 : _v, pv = Math.log, Mv = Math.LN2;
  function _v(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (pv(l) / Mv | 0) | 0;
  }
  var Yu = 256, Gu = 262144, Xu = 4194304;
  function Ra(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function Qu(l, t, a) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = e & 134217727;
    return f !== 0 ? (e = f & ~n, e !== 0 ? u = Ra(e) : (i &= f, i !== 0 ? u = Ra(i) : a || (a = f & ~l, a !== 0 && (u = Ra(a))))) : (f = e & ~n, f !== 0 ? u = Ra(f) : i !== 0 ? u = Ra(i) : a || (a = e & ~l, a !== 0 && (u = Ra(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function Xe(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Ov(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Lc() {
    var l = Xu;
    return Xu <<= 1, (Xu & 62914560) === 0 && (Xu = 4194304), l;
  }
  function si(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function Qe(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Dv(l, t, a, e, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
    var f = l.entanglements, o = l.expirationTimes, z = l.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var U = 31 - vt(a), R = 1 << U;
      f[U] = 0, o[U] = -1;
      var T = z[U];
      if (T !== null)
        for (z[U] = null, U = 0; U < T.length; U++) {
          var M = T[U];
          M !== null && (M.lane &= -536870913);
        }
      a &= ~R;
    }
    e !== 0 && Kc(l, e, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Kc(l, t, a) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - vt(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | a & 261930;
  }
  function wc(l, t) {
    var a = l.entangledLanes |= t;
    for (l = l.entanglements; a; ) {
      var e = 31 - vt(a), u = 1 << e;
      u & t | l[e] & t && (l[e] |= t), a &= ~u;
    }
  }
  function Jc(l, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : ri(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function ri(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function oi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Wc() {
    var l = D.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ho(l.type));
  }
  function $c(l, t) {
    var a = D.p;
    try {
      return D.p = l, t();
    } finally {
      D.p = a;
    }
  }
  var fa = Math.random().toString(36).slice(2), Wl = "__reactFiber$" + fa, et = "__reactProps$" + fa, le = "__reactContainer$" + fa, vi = "__reactEvents$" + fa, Uv = "__reactListeners$" + fa, xv = "__reactHandles$" + fa, Fc = "__reactResources$" + fa, Ze = "__reactMarker$" + fa;
  function hi(l) {
    delete l[Wl], delete l[et], delete l[vi], delete l[Uv], delete l[xv];
  }
  function te(l) {
    var t = l[Wl];
    if (t) return t;
    for (var a = l.parentNode; a; ) {
      if (t = a[le] || a[Wl]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (l = So(l); l !== null; ) {
            if (a = l[Wl]) return a;
            l = So(l);
          }
        return t;
      }
      l = a, a = l.parentNode;
    }
    return null;
  }
  function ae(l) {
    if (l = l[Wl] || l[le]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Ve(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(c(33));
  }
  function ee(l) {
    var t = l[Fc];
    return t || (t = l[Fc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Kl(l) {
    l[Ze] = !0;
  }
  var kc = /* @__PURE__ */ new Set(), Ic = {};
  function Ha(l, t) {
    ue(l, t), ue(l + "Capture", t);
  }
  function ue(l, t) {
    for (Ic[l] = t, l = 0; l < t.length; l++)
      kc.add(t[l]);
  }
  var Cv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pc = {}, ls = {};
  function Nv(l) {
    return ii.call(ls, l) ? !0 : ii.call(Pc, l) ? !1 : Cv.test(l) ? ls[l] = !0 : (Pc[l] = !0, !1);
  }
  function Zu(l, t, a) {
    if (Nv(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var e = t.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + a);
      }
  }
  function Vu(l, t, a) {
    if (a === null) l.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, "" + a);
    }
  }
  function Xt(l, t, a, e) {
    if (e === null) l.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, "" + e);
    }
  }
  function Et(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ts(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Rv(l, t, a) {
    var e = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
      var u = e.get, n = e.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          a = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: e.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(i) {
          a = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function mi(l) {
    if (!l._valueTracker) {
      var t = ts(l) ? "checked" : "value";
      l._valueTracker = Rv(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function as(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), e = "";
    return l && (e = ts(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== a ? (t.setValue(l), !0) : !1;
  }
  function Lu(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var Hv = /[\n"\\]/g;
  function At(l) {
    return l.replace(
      Hv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function di(l, t, a, e, u, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Et(t)) : l.value !== "" + Et(t) && (l.value = "" + Et(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? yi(l, i, Et(t)) : a != null ? yi(l, i, Et(a)) : e != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + Et(f) : l.removeAttribute("name");
  }
  function es(l, t, a, e, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        mi(l);
        return;
      }
      a = a != null ? "" + Et(a) : "", t = t != null ? "" + Et(t) : a, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? u, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = f ? l.checked : !!e, l.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), mi(l);
  }
  function yi(l, t, a) {
    t === "number" && Lu(l.ownerDocument) === l || l.defaultValue === "" + a || (l.defaultValue = "" + a);
  }
  function ne(l, t, a, e) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < l.length; a++)
        u = t.hasOwnProperty("$" + l[a].value), l[a].selected !== u && (l[a].selected = u), u && e && (l[a].defaultSelected = !0);
    } else {
      for (a = "" + Et(a), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === a) {
          l[u].selected = !0, e && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function us(l, t, a) {
    if (t != null && (t = "" + Et(t), t !== l.value && (l.value = t), a == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + Et(a) : "";
  }
  function ns(l, t, a, e) {
    if (t == null) {
      if (e != null) {
        if (a != null) throw Error(c(92));
        if (Ol(e)) {
          if (1 < e.length) throw Error(c(93));
          e = e[0];
        }
        a = e;
      }
      a == null && (a = ""), t = a;
    }
    a = Et(t), l.defaultValue = a, e = l.textContent, e === a && e !== "" && e !== null && (l.value = e), mi(l);
  }
  function ie(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var jv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function is(l, t, a) {
    var e = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, a) : typeof a != "number" || a === 0 || jv.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px";
  }
  function fs(l, t, a) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (l = l.style, a != null) {
      for (var e in a)
        !a.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "");
      for (var u in t)
        e = t[u], t.hasOwnProperty(u) && a[u] !== e && is(l, u, e);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && is(l, n, t[n]);
  }
  function gi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Bv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), qv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ku(l) {
    return qv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Qt() {
  }
  var Si = null;
  function bi(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var fe = null, ce = null;
  function cs(l) {
    var t = ae(l);
    if (t && (l = t.stateNode)) {
      var a = l[et] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (di(
            l,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = l; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + At(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var e = a[t];
              if (e !== l && e.form === l.form) {
                var u = e[et] || null;
                if (!u) throw Error(c(90));
                di(
                  e,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              e = a[t], e.form === l.form && as(e);
          }
          break l;
        case "textarea":
          us(l, a.value, a.defaultValue);
          break l;
        case "select":
          t = a.value, t != null && ne(l, !!a.multiple, t, !1);
      }
    }
  }
  var zi = !1;
  function ss(l, t, a) {
    if (zi) return l(t, a);
    zi = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (zi = !1, (fe !== null || ce !== null) && (Rn(), fe && (t = fe, l = ce, ce = fe = null, cs(t), l)))
        for (t = 0; t < l.length; t++) cs(l[t]);
    }
  }
  function Le(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var e = a[et] || null;
    if (e === null) return null;
    a = e[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (a && typeof a != "function")
      throw Error(
        c(231, t, typeof a)
      );
    return a;
  }
  var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ei = !1;
  if (Zt)
    try {
      var Ke = {};
      Object.defineProperty(Ke, "passive", {
        get: function() {
          Ei = !0;
        }
      }), window.addEventListener("test", Ke, Ke), window.removeEventListener("test", Ke, Ke);
    } catch {
      Ei = !1;
    }
  var ca = null, Ai = null, wu = null;
  function rs() {
    if (wu) return wu;
    var l, t = Ai, a = t.length, e, u = "value" in ca ? ca.value : ca.textContent, n = u.length;
    for (l = 0; l < a && t[l] === u[l]; l++) ;
    var i = a - l;
    for (e = 1; e <= i && t[a - e] === u[n - e]; e++) ;
    return wu = u.slice(l, 1 < e ? 1 - e : void 0);
  }
  function Ju(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Wu() {
    return !0;
  }
  function os() {
    return !1;
  }
  function ut(l) {
    function t(a, e, u, n, i) {
      this._reactName = a, this._targetInst = u, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (a = l[f], this[f] = a ? a(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Wu : os, this.isPropagationStopped = os, this;
    }
    return O(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Wu);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Wu);
      },
      persist: function() {
      },
      isPersistent: Wu
    }), t;
  }
  var ja = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, $u = ut(ja), we = O({}, ja, { view: 0, detail: 0 }), Yv = ut(we), Ti, pi, Je, Fu = O({}, we, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: _i,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Je && (Je && l.type === "mousemove" ? (Ti = l.screenX - Je.screenX, pi = l.screenY - Je.screenY) : pi = Ti = 0, Je = l), Ti);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : pi;
    }
  }), vs = ut(Fu), Gv = O({}, Fu, { dataTransfer: 0 }), Xv = ut(Gv), Qv = O({}, we, { relatedTarget: 0 }), Mi = ut(Qv), Zv = O({}, ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vv = ut(Zv), Lv = O({}, ja, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Kv = ut(Lv), wv = O({}, ja, { data: 0 }), hs = ut(wv), Jv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Wv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, $v = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Fv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = $v[l]) ? !!t[l] : !1;
  }
  function _i() {
    return Fv;
  }
  var kv = O({}, we, {
    key: function(l) {
      if (l.key) {
        var t = Jv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Ju(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Wv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _i,
    charCode: function(l) {
      return l.type === "keypress" ? Ju(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Ju(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Iv = ut(kv), Pv = O({}, Fu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), ms = ut(Pv), lh = O({}, we, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _i
  }), th = ut(lh), ah = O({}, ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), eh = ut(ah), uh = O({}, Fu, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), nh = ut(uh), ih = O({}, ja, {
    newState: 0,
    oldState: 0
  }), fh = ut(ih), ch = [9, 13, 27, 32], Oi = Zt && "CompositionEvent" in window, We = null;
  Zt && "documentMode" in document && (We = document.documentMode);
  var sh = Zt && "TextEvent" in window && !We, ds = Zt && (!Oi || We && 8 < We && 11 >= We), ys = " ", gs = !1;
  function Ss(l, t) {
    switch (l) {
      case "keyup":
        return ch.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bs(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var se = !1;
  function rh(l, t) {
    switch (l) {
      case "compositionend":
        return bs(t);
      case "keypress":
        return t.which !== 32 ? null : (gs = !0, ys);
      case "textInput":
        return l = t.data, l === ys && gs ? null : l;
      default:
        return null;
    }
  }
  function oh(l, t) {
    if (se)
      return l === "compositionend" || !Oi && Ss(l, t) ? (l = rs(), wu = Ai = ca = null, se = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ds && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vh = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function zs(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!vh[l.type] : t === "textarea";
  }
  function Es(l, t, a, e) {
    fe ? ce ? ce.push(e) : ce = [e] : fe = e, t = Xn(t, "onChange"), 0 < t.length && (a = new $u(
      "onChange",
      "change",
      null,
      a,
      e
    ), l.push({ event: a, listeners: t }));
  }
  var $e = null, Fe = null;
  function hh(l) {
    eo(l, 0);
  }
  function ku(l) {
    var t = Ve(l);
    if (as(t)) return l;
  }
  function As(l, t) {
    if (l === "change") return t;
  }
  var Ts = !1;
  if (Zt) {
    var Di;
    if (Zt) {
      var Ui = "oninput" in document;
      if (!Ui) {
        var ps = document.createElement("div");
        ps.setAttribute("oninput", "return;"), Ui = typeof ps.oninput == "function";
      }
      Di = Ui;
    } else Di = !1;
    Ts = Di && (!document.documentMode || 9 < document.documentMode);
  }
  function Ms() {
    $e && ($e.detachEvent("onpropertychange", _s), Fe = $e = null);
  }
  function _s(l) {
    if (l.propertyName === "value" && ku(Fe)) {
      var t = [];
      Es(
        t,
        Fe,
        l,
        bi(l)
      ), ss(hh, t);
    }
  }
  function mh(l, t, a) {
    l === "focusin" ? (Ms(), $e = t, Fe = a, $e.attachEvent("onpropertychange", _s)) : l === "focusout" && Ms();
  }
  function dh(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return ku(Fe);
  }
  function yh(l, t) {
    if (l === "click") return ku(t);
  }
  function gh(l, t) {
    if (l === "input" || l === "change")
      return ku(t);
  }
  function Sh(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : Sh;
  function ke(l, t) {
    if (ht(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(l), e = Object.keys(t);
    if (a.length !== e.length) return !1;
    for (e = 0; e < a.length; e++) {
      var u = a[e];
      if (!ii.call(t, u) || !ht(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Os(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Ds(l, t) {
    var a = Os(l);
    l = 0;
    for (var e; a; ) {
      if (a.nodeType === 3) {
        if (e = l + a.textContent.length, l <= t && e >= t)
          return { node: a, offset: t - l };
        l = e;
      }
      l: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break l;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Os(a);
    }
  }
  function Us(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Us(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xs(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Lu(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = Lu(l.document);
    }
    return t;
  }
  function xi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var bh = Zt && "documentMode" in document && 11 >= document.documentMode, re = null, Ci = null, Ie = null, Ni = !1;
  function Cs(l, t, a) {
    var e = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ni || re == null || re !== Lu(e) || (e = re, "selectionStart" in e && xi(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Ie && ke(Ie, e) || (Ie = e, e = Xn(Ci, "onSelect"), 0 < e.length && (t = new $u(
      "onSelect",
      "select",
      null,
      t,
      a
    ), l.push({ event: t, listeners: e }), t.target = re)));
  }
  function Ba(l, t) {
    var a = {};
    return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a;
  }
  var oe = {
    animationend: Ba("Animation", "AnimationEnd"),
    animationiteration: Ba("Animation", "AnimationIteration"),
    animationstart: Ba("Animation", "AnimationStart"),
    transitionrun: Ba("Transition", "TransitionRun"),
    transitionstart: Ba("Transition", "TransitionStart"),
    transitioncancel: Ba("Transition", "TransitionCancel"),
    transitionend: Ba("Transition", "TransitionEnd")
  }, Ri = {}, Ns = {};
  Zt && (Ns = document.createElement("div").style, "AnimationEvent" in window || (delete oe.animationend.animation, delete oe.animationiteration.animation, delete oe.animationstart.animation), "TransitionEvent" in window || delete oe.transitionend.transition);
  function qa(l) {
    if (Ri[l]) return Ri[l];
    if (!oe[l]) return l;
    var t = oe[l], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Ns)
        return Ri[l] = t[a];
    return l;
  }
  var Rs = qa("animationend"), Hs = qa("animationiteration"), js = qa("animationstart"), zh = qa("transitionrun"), Eh = qa("transitionstart"), Ah = qa("transitioncancel"), Bs = qa("transitionend"), qs = /* @__PURE__ */ new Map(), Hi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Hi.push("scrollEnd");
  function Nt(l, t) {
    qs.set(l, t), Ha(t, [l]);
  }
  var Iu = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Tt = [], ve = 0, ji = 0;
  function Pu() {
    for (var l = ve, t = ji = ve = 0; t < l; ) {
      var a = Tt[t];
      Tt[t++] = null;
      var e = Tt[t];
      Tt[t++] = null;
      var u = Tt[t];
      Tt[t++] = null;
      var n = Tt[t];
      if (Tt[t++] = null, e !== null && u !== null) {
        var i = e.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), e.pending = u;
      }
      n !== 0 && Ys(a, u, n);
    }
  }
  function ln(l, t, a, e) {
    Tt[ve++] = l, Tt[ve++] = t, Tt[ve++] = a, Tt[ve++] = e, ji |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function Bi(l, t, a, e) {
    return ln(l, t, a, e), tn(l);
  }
  function Ya(l, t) {
    return ln(l, null, null, t), tn(l);
  }
  function Ys(l, t, a) {
    l.lanes |= a;
    var e = l.alternate;
    e !== null && (e.lanes |= a);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= a, e = n.alternate, e !== null && (e.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - vt(a), l = n.hiddenUpdates, e = l[u], e === null ? l[u] = [t] : e.push(t), t.lane = a | 536870912), n) : null;
  }
  function tn(l) {
    if (50 < zu)
      throw zu = 0, wf = null, Error(c(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var he = {};
  function Th(l, t, a, e) {
    this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mt(l, t, a, e) {
    return new Th(l, t, a, e);
  }
  function qi(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function Vt(l, t) {
    var a = l.alternate;
    return a === null ? (a = mt(
      l.tag,
      t,
      l.key,
      l.mode
    ), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 65011712, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a;
  }
  function Gs(l, t) {
    l.flags &= 65011714;
    var a = l.alternate;
    return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function an(l, t, a, e, u, n) {
    var i = 0;
    if (e = l, typeof l == "function") qi(l) && (i = 1);
    else if (typeof l == "string")
      i = D1(
        l,
        a,
        X.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (l) {
        case $:
          return l = mt(31, a, t, u), l.elementType = $, l.lanes = n, l;
        case Q:
          return Ga(a.children, u, n, t);
        case F:
          i = 8, u |= 24;
          break;
        case I:
          return l = mt(12, a, t, u | 2), l.elementType = I, l.lanes = n, l;
        case vl:
          return l = mt(13, a, t, u), l.elementType = vl, l.lanes = n, l;
        case fl:
          return l = mt(19, a, t, u), l.elementType = fl, l.lanes = n, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ul:
                i = 10;
                break l;
              case ml:
                i = 9;
                break l;
              case il:
                i = 11;
                break l;
              case Z:
                i = 14;
                break l;
              case w:
                i = 16, e = null;
                break l;
            }
          i = 29, a = Error(
            c(130, l === null ? "null" : typeof l, "")
          ), e = null;
      }
    return t = mt(i, a, t, u), t.elementType = l, t.type = e, t.lanes = n, t;
  }
  function Ga(l, t, a, e) {
    return l = mt(7, l, e, t), l.lanes = a, l;
  }
  function Yi(l, t, a) {
    return l = mt(6, l, null, t), l.lanes = a, l;
  }
  function Xs(l) {
    var t = mt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Gi(l, t, a) {
    return t = mt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Qs = /* @__PURE__ */ new WeakMap();
  function pt(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = Qs.get(l);
      return a !== void 0 ? a : (t = {
        value: l,
        source: t,
        stack: Xc(t)
      }, Qs.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Xc(t)
    };
  }
  var me = [], de = 0, en = null, Pe = 0, Mt = [], _t = 0, sa = null, jt = 1, Bt = "";
  function Lt(l, t) {
    me[de++] = Pe, me[de++] = en, en = l, Pe = t;
  }
  function Zs(l, t, a) {
    Mt[_t++] = jt, Mt[_t++] = Bt, Mt[_t++] = sa, sa = l;
    var e = jt;
    l = Bt;
    var u = 32 - vt(e) - 1;
    e &= ~(1 << u), a += 1;
    var n = 32 - vt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, u -= i, jt = 1 << 32 - vt(t) + u | a << u | e, Bt = n + l;
    } else
      jt = 1 << n | a << u | e, Bt = l;
  }
  function Xi(l) {
    l.return !== null && (Lt(l, 1), Zs(l, 1, 0));
  }
  function Qi(l) {
    for (; l === en; )
      en = me[--de], me[de] = null, Pe = me[--de], me[de] = null;
    for (; l === sa; )
      sa = Mt[--_t], Mt[_t] = null, Bt = Mt[--_t], Mt[_t] = null, jt = Mt[--_t], Mt[_t] = null;
  }
  function Vs(l, t) {
    Mt[_t++] = jt, Mt[_t++] = Bt, Mt[_t++] = sa, jt = t.id, Bt = t.overflow, sa = l;
  }
  var $l = null, Dl = null, hl = !1, ra = null, Ot = !1, Zi = Error(c(519));
  function oa(l) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw lu(pt(t, l)), Zi;
  }
  function Ls(l) {
    var t = l.stateNode, a = l.type, e = l.memoizedProps;
    switch (t[Wl] = l, t[et] = e, a) {
      case "dialog":
        sl("cancel", t), sl("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        sl("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Au.length; a++)
          sl(Au[a], t);
        break;
      case "source":
        sl("error", t);
        break;
      case "img":
      case "image":
      case "link":
        sl("error", t), sl("load", t);
        break;
      case "details":
        sl("toggle", t);
        break;
      case "input":
        sl("invalid", t), es(
          t,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        );
        break;
      case "select":
        sl("invalid", t);
        break;
      case "textarea":
        sl("invalid", t), ns(t, e.value, e.defaultValue, e.children);
    }
    a = e.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || e.suppressHydrationWarning === !0 || fo(t.textContent, a) ? (e.popover != null && (sl("beforetoggle", t), sl("toggle", t)), e.onScroll != null && sl("scroll", t), e.onScrollEnd != null && sl("scrollend", t), e.onClick != null && (t.onclick = Qt), t = !0) : t = !1, t || oa(l, !0);
  }
  function Ks(l) {
    for ($l = l.return; $l; )
      switch ($l.tag) {
        case 5:
        case 31:
        case 13:
          Ot = !1;
          return;
        case 27:
        case 3:
          Ot = !0;
          return;
        default:
          $l = $l.return;
      }
  }
  function ye(l) {
    if (l !== $l) return !1;
    if (!hl) return Ks(l), hl = !0, !1;
    var t = l.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || fc(l.type, l.memoizedProps)), a = !a), a && Dl && oa(l), Ks(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(317));
      Dl = go(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(317));
      Dl = go(l);
    } else
      t === 27 ? (t = Dl, Ma(l.type) ? (l = vc, vc = null, Dl = l) : Dl = t) : Dl = $l ? Ut(l.stateNode.nextSibling) : null;
    return !0;
  }
  function Xa() {
    Dl = $l = null, hl = !1;
  }
  function Vi() {
    var l = ra;
    return l !== null && (ct === null ? ct = l : ct.push.apply(
      ct,
      l
    ), ra = null), l;
  }
  function lu(l) {
    ra === null ? ra = [l] : ra.push(l);
  }
  var Li = v(null), Qa = null, Kt = null;
  function va(l, t, a) {
    Y(Li, t._currentValue), t._currentValue = a;
  }
  function wt(l) {
    l._currentValue = Li.current, x(Li);
  }
  function Ki(l, t, a) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === a) break;
      l = l.return;
    }
  }
  function wi(l, t, a, e) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (f.context === t[o]) {
              n.lanes |= a, f = n.alternate, f !== null && (f.lanes |= a), Ki(
                n.return,
                a,
                l
              ), e || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(c(341));
        i.lanes |= a, n = i.alternate, n !== null && (n.lanes |= a), Ki(i, a, l), i = null;
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ge(l, t, a, e) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(c(387));
        if (i = i.memoizedProps, i !== null) {
          var f = u.type;
          ht(u.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === dl.current) {
        if (i = u.alternate, i === null) throw Error(c(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(Ou) : l = [Ou]);
      }
      u = u.return;
    }
    l !== null && wi(
      t,
      l,
      a,
      e
    ), t.flags |= 262144;
  }
  function un(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!ht(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function Za(l) {
    Qa = l, Kt = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Fl(l) {
    return ws(Qa, l);
  }
  function nn(l, t) {
    return Qa === null && Za(l), ws(l, t);
  }
  function ws(l, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Kt === null) {
      if (l === null) throw Error(c(308));
      Kt = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else Kt = Kt.next = t;
    return a;
  }
  var ph = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, e) {
        l.push(e);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(a) {
        return a();
      });
    };
  }, Mh = s.unstable_scheduleCallback, _h = s.unstable_NormalPriority, Gl = {
    $$typeof: ul,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ji() {
    return {
      controller: new ph(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function tu(l) {
    l.refCount--, l.refCount === 0 && Mh(_h, function() {
      l.controller.abort();
    });
  }
  var au = null, Wi = 0, Se = 0, be = null;
  function Oh(l, t) {
    if (au === null) {
      var a = au = [];
      Wi = 0, Se = If(), be = {
        status: "pending",
        value: void 0,
        then: function(e) {
          a.push(e);
        }
      };
    }
    return Wi++, t.then(Js, Js), t;
  }
  function Js() {
    if (--Wi === 0 && au !== null) {
      be !== null && (be.status = "fulfilled");
      var l = au;
      au = null, Se = 0, be = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Dh(l, t) {
    var a = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return l.then(
      function() {
        e.status = "fulfilled", e.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), e;
  }
  var Ws = d.S;
  d.S = function(l, t) {
    C0 = rt(), typeof t == "object" && t !== null && typeof t.then == "function" && Oh(l, t), Ws !== null && Ws(l, t);
  };
  var Va = v(null);
  function $i() {
    var l = Va.current;
    return l !== null ? l : _l.pooledCache;
  }
  function fn(l, t) {
    t === null ? Y(Va, Va.current) : Y(Va, t.pool);
  }
  function $s() {
    var l = $i();
    return l === null ? null : { parent: Gl._currentValue, pool: l };
  }
  var ze = Error(c(460)), Fi = Error(c(474)), cn = Error(c(542)), sn = { then: function() {
  } };
  function Fs(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ks(l, t, a) {
    switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(Qt, Qt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Ps(l), l;
      default:
        if (typeof t.status == "string") t.then(Qt, Qt);
        else {
          if (l = _l, l !== null && 100 < l.shellSuspendCounter)
            throw Error(c(482));
          l = t, l.status = "pending", l.then(
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = e;
              }
            },
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = e;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Ps(l), l;
        }
        throw Ka = t, ze;
    }
  }
  function La(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ka = a, ze) : a;
    }
  }
  var Ka = null;
  function Is() {
    if (Ka === null) throw Error(c(459));
    var l = Ka;
    return Ka = null, l;
  }
  function Ps(l) {
    if (l === ze || l === cn)
      throw Error(c(483));
  }
  var Ee = null, eu = 0;
  function rn(l) {
    var t = eu;
    return eu += 1, Ee === null && (Ee = []), ks(Ee, l, t);
  }
  function uu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function on(l, t) {
    throw t.$$typeof === B ? Error(c(525)) : (l = Object.prototype.toString.call(t), Error(
      c(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function lr(l) {
    function t(y, m) {
      if (l) {
        var b = y.deletions;
        b === null ? (y.deletions = [m], y.flags |= 16) : b.push(m);
      }
    }
    function a(y, m) {
      if (!l) return null;
      for (; m !== null; )
        t(y, m), m = m.sibling;
      return null;
    }
    function e(y) {
      for (var m = /* @__PURE__ */ new Map(); y !== null; )
        y.key !== null ? m.set(y.key, y) : m.set(y.index, y), y = y.sibling;
      return m;
    }
    function u(y, m) {
      return y = Vt(y, m), y.index = 0, y.sibling = null, y;
    }
    function n(y, m, b) {
      return y.index = b, l ? (b = y.alternate, b !== null ? (b = b.index, b < m ? (y.flags |= 67108866, m) : b) : (y.flags |= 67108866, m)) : (y.flags |= 1048576, m);
    }
    function i(y) {
      return l && y.alternate === null && (y.flags |= 67108866), y;
    }
    function f(y, m, b, N) {
      return m === null || m.tag !== 6 ? (m = Yi(b, y.mode, N), m.return = y, m) : (m = u(m, b), m.return = y, m);
    }
    function o(y, m, b, N) {
      var W = b.type;
      return W === Q ? U(
        y,
        m,
        b.props.children,
        N,
        b.key
      ) : m !== null && (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === w && La(W) === m.type) ? (m = u(m, b.props), uu(m, b), m.return = y, m) : (m = an(
        b.type,
        b.key,
        b.props,
        null,
        y.mode,
        N
      ), uu(m, b), m.return = y, m);
    }
    function z(y, m, b, N) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== b.containerInfo || m.stateNode.implementation !== b.implementation ? (m = Gi(b, y.mode, N), m.return = y, m) : (m = u(m, b.children || []), m.return = y, m);
    }
    function U(y, m, b, N, W) {
      return m === null || m.tag !== 7 ? (m = Ga(
        b,
        y.mode,
        N,
        W
      ), m.return = y, m) : (m = u(m, b), m.return = y, m);
    }
    function R(y, m, b) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = Yi(
          "" + m,
          y.mode,
          b
        ), m.return = y, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case G:
            return b = an(
              m.type,
              m.key,
              m.props,
              null,
              y.mode,
              b
            ), uu(b, m), b.return = y, b;
          case j:
            return m = Gi(
              m,
              y.mode,
              b
            ), m.return = y, m;
          case w:
            return m = La(m), R(y, m, b);
        }
        if (Ol(m) || yl(m))
          return m = Ga(
            m,
            y.mode,
            b,
            null
          ), m.return = y, m;
        if (typeof m.then == "function")
          return R(y, rn(m), b);
        if (m.$$typeof === ul)
          return R(
            y,
            nn(y, m),
            b
          );
        on(y, m);
      }
      return null;
    }
    function T(y, m, b, N) {
      var W = m !== null ? m.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return W !== null ? null : f(y, m, "" + b, N);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case G:
            return b.key === W ? o(y, m, b, N) : null;
          case j:
            return b.key === W ? z(y, m, b, N) : null;
          case w:
            return b = La(b), T(y, m, b, N);
        }
        if (Ol(b) || yl(b))
          return W !== null ? null : U(y, m, b, N, null);
        if (typeof b.then == "function")
          return T(
            y,
            m,
            rn(b),
            N
          );
        if (b.$$typeof === ul)
          return T(
            y,
            m,
            nn(y, b),
            N
          );
        on(y, b);
      }
      return null;
    }
    function M(y, m, b, N, W) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return y = y.get(b) || null, f(m, y, "" + N, W);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case G:
            return y = y.get(
              N.key === null ? b : N.key
            ) || null, o(m, y, N, W);
          case j:
            return y = y.get(
              N.key === null ? b : N.key
            ) || null, z(m, y, N, W);
          case w:
            return N = La(N), M(
              y,
              m,
              b,
              N,
              W
            );
        }
        if (Ol(N) || yl(N))
          return y = y.get(b) || null, U(m, y, N, W, null);
        if (typeof N.then == "function")
          return M(
            y,
            m,
            b,
            rn(N),
            W
          );
        if (N.$$typeof === ul)
          return M(
            y,
            m,
            b,
            nn(m, N),
            W
          );
        on(m, N);
      }
      return null;
    }
    function V(y, m, b, N) {
      for (var W = null, gl = null, L = m, el = m = 0, ol = null; L !== null && el < b.length; el++) {
        L.index > el ? (ol = L, L = null) : ol = L.sibling;
        var Sl = T(
          y,
          L,
          b[el],
          N
        );
        if (Sl === null) {
          L === null && (L = ol);
          break;
        }
        l && L && Sl.alternate === null && t(y, L), m = n(Sl, m, el), gl === null ? W = Sl : gl.sibling = Sl, gl = Sl, L = ol;
      }
      if (el === b.length)
        return a(y, L), hl && Lt(y, el), W;
      if (L === null) {
        for (; el < b.length; el++)
          L = R(y, b[el], N), L !== null && (m = n(
            L,
            m,
            el
          ), gl === null ? W = L : gl.sibling = L, gl = L);
        return hl && Lt(y, el), W;
      }
      for (L = e(L); el < b.length; el++)
        ol = M(
          L,
          y,
          el,
          b[el],
          N
        ), ol !== null && (l && ol.alternate !== null && L.delete(
          ol.key === null ? el : ol.key
        ), m = n(
          ol,
          m,
          el
        ), gl === null ? W = ol : gl.sibling = ol, gl = ol);
      return l && L.forEach(function(xa) {
        return t(y, xa);
      }), hl && Lt(y, el), W;
    }
    function k(y, m, b, N) {
      if (b == null) throw Error(c(151));
      for (var W = null, gl = null, L = m, el = m = 0, ol = null, Sl = b.next(); L !== null && !Sl.done; el++, Sl = b.next()) {
        L.index > el ? (ol = L, L = null) : ol = L.sibling;
        var xa = T(y, L, Sl.value, N);
        if (xa === null) {
          L === null && (L = ol);
          break;
        }
        l && L && xa.alternate === null && t(y, L), m = n(xa, m, el), gl === null ? W = xa : gl.sibling = xa, gl = xa, L = ol;
      }
      if (Sl.done)
        return a(y, L), hl && Lt(y, el), W;
      if (L === null) {
        for (; !Sl.done; el++, Sl = b.next())
          Sl = R(y, Sl.value, N), Sl !== null && (m = n(Sl, m, el), gl === null ? W = Sl : gl.sibling = Sl, gl = Sl);
        return hl && Lt(y, el), W;
      }
      for (L = e(L); !Sl.done; el++, Sl = b.next())
        Sl = M(L, y, el, Sl.value, N), Sl !== null && (l && Sl.alternate !== null && L.delete(Sl.key === null ? el : Sl.key), m = n(Sl, m, el), gl === null ? W = Sl : gl.sibling = Sl, gl = Sl);
      return l && L.forEach(function(G1) {
        return t(y, G1);
      }), hl && Lt(y, el), W;
    }
    function Ml(y, m, b, N) {
      if (typeof b == "object" && b !== null && b.type === Q && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case G:
            l: {
              for (var W = b.key; m !== null; ) {
                if (m.key === W) {
                  if (W = b.type, W === Q) {
                    if (m.tag === 7) {
                      a(
                        y,
                        m.sibling
                      ), N = u(
                        m,
                        b.props.children
                      ), N.return = y, y = N;
                      break l;
                    }
                  } else if (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === w && La(W) === m.type) {
                    a(
                      y,
                      m.sibling
                    ), N = u(m, b.props), uu(N, b), N.return = y, y = N;
                    break l;
                  }
                  a(y, m);
                  break;
                } else t(y, m);
                m = m.sibling;
              }
              b.type === Q ? (N = Ga(
                b.props.children,
                y.mode,
                N,
                b.key
              ), N.return = y, y = N) : (N = an(
                b.type,
                b.key,
                b.props,
                null,
                y.mode,
                N
              ), uu(N, b), N.return = y, y = N);
            }
            return i(y);
          case j:
            l: {
              for (W = b.key; m !== null; ) {
                if (m.key === W)
                  if (m.tag === 4 && m.stateNode.containerInfo === b.containerInfo && m.stateNode.implementation === b.implementation) {
                    a(
                      y,
                      m.sibling
                    ), N = u(m, b.children || []), N.return = y, y = N;
                    break l;
                  } else {
                    a(y, m);
                    break;
                  }
                else t(y, m);
                m = m.sibling;
              }
              N = Gi(b, y.mode, N), N.return = y, y = N;
            }
            return i(y);
          case w:
            return b = La(b), Ml(
              y,
              m,
              b,
              N
            );
        }
        if (Ol(b))
          return V(
            y,
            m,
            b,
            N
          );
        if (yl(b)) {
          if (W = yl(b), typeof W != "function") throw Error(c(150));
          return b = W.call(b), k(
            y,
            m,
            b,
            N
          );
        }
        if (typeof b.then == "function")
          return Ml(
            y,
            m,
            rn(b),
            N
          );
        if (b.$$typeof === ul)
          return Ml(
            y,
            m,
            nn(y, b),
            N
          );
        on(y, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint" ? (b = "" + b, m !== null && m.tag === 6 ? (a(y, m.sibling), N = u(m, b), N.return = y, y = N) : (a(y, m), N = Yi(b, y.mode, N), N.return = y, y = N), i(y)) : a(y, m);
    }
    return function(y, m, b, N) {
      try {
        eu = 0;
        var W = Ml(
          y,
          m,
          b,
          N
        );
        return Ee = null, W;
      } catch (L) {
        if (L === ze || L === cn) throw L;
        var gl = mt(29, L, null, y.mode);
        return gl.lanes = N, gl.return = y, gl;
      } finally {
      }
    };
  }
  var wa = lr(!0), tr = lr(!1), ha = !1;
  function ki(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ii(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function ma(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function da(l, t, a) {
    var e = l.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (bl & 2) !== 0) {
      var u = e.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), e.pending = t, t = tn(l), Ys(l, null, a), t;
    }
    return ln(l, e, t, a), tn(l);
  }
  function nu(l, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, wc(l, a);
    }
  }
  function Pi(l, t) {
    var a = l.updateQueue, e = l.alternate;
    if (e !== null && (e = e.updateQueue, a === e)) {
      var u = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, a = a.next;
        } while (a !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      a = {
        baseState: e.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, l.updateQueue = a;
      return;
    }
    l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t;
  }
  var lf = !1;
  function iu() {
    if (lf) {
      var l = be;
      if (l !== null) throw l;
    }
  }
  function fu(l, t, a, e) {
    lf = !1;
    var u = l.updateQueue;
    ha = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var o = f, z = o.next;
      o.next = null, i === null ? n = z : i.next = z, i = o;
      var U = l.alternate;
      U !== null && (U = U.updateQueue, f = U.lastBaseUpdate, f !== i && (f === null ? U.firstBaseUpdate = z : f.next = z, U.lastBaseUpdate = o));
    }
    if (n !== null) {
      var R = u.baseState;
      i = 0, U = z = o = null, f = n;
      do {
        var T = f.lane & -536870913, M = T !== f.lane;
        if (M ? (rl & T) === T : (e & T) === T) {
          T !== 0 && T === Se && (lf = !0), U !== null && (U = U.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var V = l, k = f;
            T = t;
            var Ml = a;
            switch (k.tag) {
              case 1:
                if (V = k.payload, typeof V == "function") {
                  R = V.call(Ml, R, T);
                  break l;
                }
                R = V;
                break l;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = k.payload, T = typeof V == "function" ? V.call(Ml, R, T) : V, T == null) break l;
                R = O({}, R, T);
                break l;
              case 2:
                ha = !0;
            }
          }
          T = f.callback, T !== null && (l.flags |= 64, M && (l.flags |= 8192), M = u.callbacks, M === null ? u.callbacks = [T] : M.push(T));
        } else
          M = {
            lane: T,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, U === null ? (z = U = M, o = R) : U = U.next = M, i |= T;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          M = f, f = M.next, M.next = null, u.lastBaseUpdate = M, u.shared.pending = null;
        }
      } while (!0);
      U === null && (o = R), u.baseState = o, u.firstBaseUpdate = z, u.lastBaseUpdate = U, n === null && (u.shared.lanes = 0), za |= i, l.lanes = i, l.memoizedState = R;
    }
  }
  function ar(l, t) {
    if (typeof l != "function")
      throw Error(c(191, l));
    l.call(t);
  }
  function er(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++)
        ar(a[l], t);
  }
  var Ae = v(null), vn = v(0);
  function ur(l, t) {
    l = ta, Y(vn, l), Y(Ae, t), ta = l | t.baseLanes;
  }
  function tf() {
    Y(vn, ta), Y(Ae, Ae.current);
  }
  function af() {
    ta = vn.current, x(Ae), x(vn);
  }
  var dt = v(null), Dt = null;
  function ya(l) {
    var t = l.alternate;
    Y(Bl, Bl.current & 1), Y(dt, l), Dt === null && (t === null || Ae.current !== null || t.memoizedState !== null) && (Dt = l);
  }
  function ef(l) {
    Y(Bl, Bl.current), Y(dt, l), Dt === null && (Dt = l);
  }
  function nr(l) {
    l.tag === 22 ? (Y(Bl, Bl.current), Y(dt, l), Dt === null && (Dt = l)) : ga();
  }
  function ga() {
    Y(Bl, Bl.current), Y(dt, dt.current);
  }
  function yt(l) {
    x(dt), Dt === l && (Dt = null), x(Bl);
  }
  var Bl = v(0);
  function hn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || rc(a) || oc(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Jt = 0, al = null, Tl = null, Xl = null, mn = !1, Te = !1, Ja = !1, dn = 0, cu = 0, pe = null, Uh = 0;
  function Hl() {
    throw Error(c(321));
  }
  function uf(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!ht(l[a], t[a])) return !1;
    return !0;
  }
  function nf(l, t, a, e, u, n) {
    return Jt = n, al = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, d.H = l === null || l.memoizedState === null ? Zr : Ef, Ja = !1, n = a(e, u), Ja = !1, Te && (n = fr(
      t,
      a,
      e,
      u
    )), ir(l), n;
  }
  function ir(l) {
    d.H = ou;
    var t = Tl !== null && Tl.next !== null;
    if (Jt = 0, Xl = Tl = al = null, mn = !1, cu = 0, pe = null, t) throw Error(c(300));
    l === null || Ql || (l = l.dependencies, l !== null && un(l) && (Ql = !0));
  }
  function fr(l, t, a, e) {
    al = l;
    var u = 0;
    do {
      if (Te && (pe = null), cu = 0, Te = !1, 25 <= u) throw Error(c(301));
      if (u += 1, Xl = Tl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      d.H = Vr, n = t(a, e);
    } while (Te);
    return n;
  }
  function xh() {
    var l = d.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? su(t) : t, l = l.useState()[0], (Tl !== null ? Tl.memoizedState : null) !== l && (al.flags |= 1024), t;
  }
  function ff() {
    var l = dn !== 0;
    return dn = 0, l;
  }
  function cf(l, t, a) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a;
  }
  function sf(l) {
    if (mn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      mn = !1;
    }
    Jt = 0, Xl = Tl = al = null, Te = !1, cu = dn = 0, pe = null;
  }
  function at() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xl === null ? al.memoizedState = Xl = l : Xl = Xl.next = l, Xl;
  }
  function ql() {
    if (Tl === null) {
      var l = al.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Tl.next;
    var t = Xl === null ? al.memoizedState : Xl.next;
    if (t !== null)
      Xl = t, Tl = l;
    else {
      if (l === null)
        throw al.alternate === null ? Error(c(467)) : Error(c(310));
      Tl = l, l = {
        memoizedState: Tl.memoizedState,
        baseState: Tl.baseState,
        baseQueue: Tl.baseQueue,
        queue: Tl.queue,
        next: null
      }, Xl === null ? al.memoizedState = Xl = l : Xl = Xl.next = l;
    }
    return Xl;
  }
  function yn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function su(l) {
    var t = cu;
    return cu += 1, pe === null && (pe = []), l = ks(pe, l, t), t = al, (Xl === null ? t.memoizedState : Xl.next) === null && (t = t.alternate, d.H = t === null || t.memoizedState === null ? Zr : Ef), l;
  }
  function gn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return su(l);
      if (l.$$typeof === ul) return Fl(l);
    }
    throw Error(c(438, String(l)));
  }
  function rf(l) {
    var t = null, a = al.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var e = al.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
        data: e.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = yn(), al.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(l), e = 0; e < l; e++)
        a[e] = Al;
    return t.index++, a;
  }
  function Wt(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Sn(l) {
    var t = ql();
    return of(t, Tl, l);
  }
  function of(l, t, a) {
    var e = l.queue;
    if (e === null) throw Error(c(311));
    e.lastRenderedReducer = a;
    var u = l.baseQueue, n = e.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, e.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var f = i = null, o = null, z = t, U = !1;
      do {
        var R = z.lane & -536870913;
        if (R !== z.lane ? (rl & R) === R : (Jt & R) === R) {
          var T = z.revertLane;
          if (T === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), R === Se && (U = !0);
          else if ((Jt & T) === T) {
            z = z.next, T === Se && (U = !0);
            continue;
          } else
            R = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, o === null ? (f = o = R, i = n) : o = o.next = R, al.lanes |= T, za |= T;
          R = z.action, Ja && a(n, R), n = z.hasEagerState ? z.eagerState : a(n, R);
        } else
          T = {
            lane: R,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, o === null ? (f = o = T, i = n) : o = o.next = T, al.lanes |= R, za |= R;
        z = z.next;
      } while (z !== null && z !== t);
      if (o === null ? i = n : o.next = f, !ht(n, l.memoizedState) && (Ql = !0, U && (a = be, a !== null)))
        throw a;
      l.memoizedState = n, l.baseState = i, l.baseQueue = o, e.lastRenderedState = n;
    }
    return u === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function vf(l) {
    var t = ql(), a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var e = a.dispatch, u = a.pending, n = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      ht(n, t.memoizedState) || (Ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, e];
  }
  function cr(l, t, a) {
    var e = al, u = ql(), n = hl;
    if (n) {
      if (a === void 0) throw Error(c(407));
      a = a();
    } else a = t();
    var i = !ht(
      (Tl || u).memoizedState,
      a
    );
    if (i && (u.memoizedState = a, Ql = !0), u = u.queue, df(or.bind(null, e, u, l), [
      l
    ]), u.getSnapshot !== t || i || Xl !== null && Xl.memoizedState.tag & 1) {
      if (e.flags |= 2048, Me(
        9,
        { destroy: void 0 },
        rr.bind(
          null,
          e,
          u,
          a,
          t
        ),
        null
      ), _l === null) throw Error(c(349));
      n || (Jt & 127) !== 0 || sr(e, t, a);
    }
    return a;
  }
  function sr(l, t, a) {
    l.flags |= 16384, l = { getSnapshot: t, value: a }, t = al.updateQueue, t === null ? (t = yn(), al.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l));
  }
  function rr(l, t, a, e) {
    t.value = a, t.getSnapshot = e, vr(t) && hr(l);
  }
  function or(l, t, a) {
    return a(function() {
      vr(t) && hr(l);
    });
  }
  function vr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !ht(l, a);
    } catch {
      return !0;
    }
  }
  function hr(l) {
    var t = Ya(l, 2);
    t !== null && st(t, l, 2);
  }
  function hf(l) {
    var t = at();
    if (typeof l == "function") {
      var a = l;
      if (l = a(), Ja) {
        ia(!0);
        try {
          a();
        } finally {
          ia(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wt,
      lastRenderedState: l
    }, t;
  }
  function mr(l, t, a, e) {
    return l.baseState = a, of(
      l,
      Tl,
      typeof e == "function" ? e : Wt
    );
  }
  function Ch(l, t, a, e, u) {
    if (En(l)) throw Error(c(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      d.T !== null ? a(!0) : n.isTransition = !1, e(n), a = t.pending, a === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function dr(l, t) {
    var a = t.action, e = t.payload, u = l.state;
    if (t.isTransition) {
      var n = d.T, i = {};
      d.T = i;
      try {
        var f = a(u, e), o = d.S;
        o !== null && o(i, f), yr(l, t, f);
      } catch (z) {
        mf(l, t, z);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), d.T = n;
      }
    } else
      try {
        n = a(u, e), yr(l, t, n);
      } catch (z) {
        mf(l, t, z);
      }
  }
  function yr(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(e) {
        gr(l, t, e);
      },
      function(e) {
        return mf(l, t, e);
      }
    ) : gr(l, t, a);
  }
  function gr(l, t, a) {
    t.status = "fulfilled", t.value = a, Sr(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, dr(l, a)));
  }
  function mf(l, t, a) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = a, Sr(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function Sr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function br(l, t) {
    return t;
  }
  function zr(l, t) {
    if (hl) {
      var a = _l.formState;
      if (a !== null) {
        l: {
          var e = al;
          if (hl) {
            if (Dl) {
              t: {
                for (var u = Dl, n = Ot; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ut(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Dl = Ut(
                  u.nextSibling
                ), e = u.data === "F!";
                break l;
              }
            }
            oa(e);
          }
          e = !1;
        }
        e && (t = a[0]);
      }
    }
    return a = at(), a.memoizedState = a.baseState = t, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: br,
      lastRenderedState: t
    }, a.queue = e, a = Gr.bind(
      null,
      al,
      e
    ), e.dispatch = a, e = hf(!1), n = zf.bind(
      null,
      al,
      !1,
      e.queue
    ), e = at(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = u, a = Ch.bind(
      null,
      al,
      u,
      n,
      a
    ), u.dispatch = a, e.memoizedState = l, [t, a, !1];
  }
  function Er(l) {
    var t = ql();
    return Ar(t, Tl, l);
  }
  function Ar(l, t, a) {
    if (t = of(
      l,
      t,
      br
    )[0], l = Sn(Wt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = su(t);
      } catch (i) {
        throw i === ze ? cn : i;
      }
    else e = t;
    t = ql();
    var u = t.queue, n = u.dispatch;
    return a !== t.memoizedState && (al.flags |= 2048, Me(
      9,
      { destroy: void 0 },
      Nh.bind(null, u, a),
      null
    )), [e, n, l];
  }
  function Nh(l, t) {
    l.action = t;
  }
  function Tr(l) {
    var t = ql(), a = Tl;
    if (a !== null)
      return Ar(t, a, l);
    ql(), t = t.memoizedState, a = ql();
    var e = a.queue.dispatch;
    return a.memoizedState = l, [t, e, !1];
  }
  function Me(l, t, a, e) {
    return l = { tag: l, create: a, deps: e, inst: t, next: null }, t = al.updateQueue, t === null && (t = yn(), al.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (e = a.next, a.next = l, l.next = e, t.lastEffect = l), l;
  }
  function pr() {
    return ql().memoizedState;
  }
  function bn(l, t, a, e) {
    var u = at();
    al.flags |= l, u.memoizedState = Me(
      1 | t,
      { destroy: void 0 },
      a,
      e === void 0 ? null : e
    );
  }
  function zn(l, t, a, e) {
    var u = ql();
    e = e === void 0 ? null : e;
    var n = u.memoizedState.inst;
    Tl !== null && e !== null && uf(e, Tl.memoizedState.deps) ? u.memoizedState = Me(t, n, a, e) : (al.flags |= l, u.memoizedState = Me(
      1 | t,
      n,
      a,
      e
    ));
  }
  function Mr(l, t) {
    bn(8390656, 8, l, t);
  }
  function df(l, t) {
    zn(2048, 8, l, t);
  }
  function Rh(l) {
    al.flags |= 4;
    var t = al.updateQueue;
    if (t === null)
      t = yn(), al.updateQueue = t, t.events = [l];
    else {
      var a = t.events;
      a === null ? t.events = [l] : a.push(l);
    }
  }
  function _r(l) {
    var t = ql().memoizedState;
    return Rh({ ref: t, nextImpl: l }), function() {
      if ((bl & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Or(l, t) {
    return zn(4, 2, l, t);
  }
  function Dr(l, t) {
    return zn(4, 4, l, t);
  }
  function Ur(l, t) {
    if (typeof t == "function") {
      l = l();
      var a = t(l);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function xr(l, t, a) {
    a = a != null ? a.concat([l]) : null, zn(4, 4, Ur.bind(null, t, l), a);
  }
  function yf() {
  }
  function Cr(l, t) {
    var a = ql();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    return t !== null && uf(t, e[1]) ? e[0] : (a.memoizedState = [l, t], l);
  }
  function Nr(l, t) {
    var a = ql();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    if (t !== null && uf(t, e[1]))
      return e[0];
    if (e = l(), Ja) {
      ia(!0);
      try {
        l();
      } finally {
        ia(!1);
      }
    }
    return a.memoizedState = [e, t], e;
  }
  function gf(l, t, a) {
    return a === void 0 || (Jt & 1073741824) !== 0 && (rl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = R0(), al.lanes |= l, za |= l, a);
  }
  function Rr(l, t, a, e) {
    return ht(a, t) ? a : Ae.current !== null ? (l = gf(l, a, e), ht(l, t) || (Ql = !0), l) : (Jt & 42) === 0 || (Jt & 1073741824) !== 0 && (rl & 261930) === 0 ? (Ql = !0, l.memoizedState = a) : (l = R0(), al.lanes |= l, za |= l, t);
  }
  function Hr(l, t, a, e, u) {
    var n = D.p;
    D.p = n !== 0 && 8 > n ? n : 8;
    var i = d.T, f = {};
    d.T = f, zf(l, !1, t, a);
    try {
      var o = u(), z = d.S;
      if (z !== null && z(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var U = Dh(
          o,
          e
        );
        ru(
          l,
          t,
          U,
          bt(l)
        );
      } else
        ru(
          l,
          t,
          e,
          bt(l)
        );
    } catch (R) {
      ru(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: R },
        bt()
      );
    } finally {
      D.p = n, i !== null && f.types !== null && (i.types = f.types), d.T = i;
    }
  }
  function Hh() {
  }
  function Sf(l, t, a, e) {
    if (l.tag !== 5) throw Error(c(476));
    var u = jr(l).queue;
    Hr(
      l,
      u,
      t,
      q,
      a === null ? Hh : function() {
        return Br(l), a(e);
      }
    );
  }
  function jr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: q,
      baseState: q,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: q
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: a
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Br(l) {
    var t = jr(l);
    t.next === null && (t = l.alternate.memoizedState), ru(
      l,
      t.next.queue,
      {},
      bt()
    );
  }
  function bf() {
    return Fl(Ou);
  }
  function qr() {
    return ql().memoizedState;
  }
  function Yr() {
    return ql().memoizedState;
  }
  function jh(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = bt();
          l = ma(a);
          var e = da(t, l, a);
          e !== null && (st(e, t, a), nu(e, t, a)), t = { cache: Ji() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Bh(l, t, a) {
    var e = bt();
    a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, En(l) ? Xr(t, a) : (a = Bi(l, t, a, e), a !== null && (st(a, l, e), Qr(a, t, e)));
  }
  function Gr(l, t, a) {
    var e = bt();
    ru(l, t, a, e);
  }
  function ru(l, t, a, e) {
    var u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (En(l)) Xr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, a);
          if (u.hasEagerState = !0, u.eagerState = f, ht(f, i))
            return ln(l, t, u, 0), _l === null && Pu(), !1;
        } catch {
        } finally {
        }
      if (a = Bi(l, t, u, e), a !== null)
        return st(a, l, e), Qr(a, t, e), !0;
    }
    return !1;
  }
  function zf(l, t, a, e) {
    if (e = {
      lane: 2,
      revertLane: If(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, En(l)) {
      if (t) throw Error(c(479));
    } else
      t = Bi(
        l,
        a,
        e,
        2
      ), t !== null && st(t, l, 2);
  }
  function En(l) {
    var t = l.alternate;
    return l === al || t !== null && t === al;
  }
  function Xr(l, t) {
    Te = mn = !0;
    var a = l.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t;
  }
  function Qr(l, t, a) {
    if ((a & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, wc(l, a);
    }
  }
  var ou = {
    readContext: Fl,
    use: gn,
    useCallback: Hl,
    useContext: Hl,
    useEffect: Hl,
    useImperativeHandle: Hl,
    useLayoutEffect: Hl,
    useInsertionEffect: Hl,
    useMemo: Hl,
    useReducer: Hl,
    useRef: Hl,
    useState: Hl,
    useDebugValue: Hl,
    useDeferredValue: Hl,
    useTransition: Hl,
    useSyncExternalStore: Hl,
    useId: Hl,
    useHostTransitionStatus: Hl,
    useFormState: Hl,
    useActionState: Hl,
    useOptimistic: Hl,
    useMemoCache: Hl,
    useCacheRefresh: Hl
  };
  ou.useEffectEvent = Hl;
  var Zr = {
    readContext: Fl,
    use: gn,
    useCallback: function(l, t) {
      return at().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Fl,
    useEffect: Mr,
    useImperativeHandle: function(l, t, a) {
      a = a != null ? a.concat([l]) : null, bn(
        4194308,
        4,
        Ur.bind(null, t, l),
        a
      );
    },
    useLayoutEffect: function(l, t) {
      return bn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      bn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var a = at();
      t = t === void 0 ? null : t;
      var e = l();
      if (Ja) {
        ia(!0);
        try {
          l();
        } finally {
          ia(!1);
        }
      }
      return a.memoizedState = [e, t], e;
    },
    useReducer: function(l, t, a) {
      var e = at();
      if (a !== void 0) {
        var u = a(t);
        if (Ja) {
          ia(!0);
          try {
            a(t);
          } finally {
            ia(!1);
          }
        }
      } else u = t;
      return e.memoizedState = e.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, e.queue = l, l = l.dispatch = Bh.bind(
        null,
        al,
        l
      ), [e.memoizedState, l];
    },
    useRef: function(l) {
      var t = at();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = hf(l);
      var t = l.queue, a = Gr.bind(null, al, t);
      return t.dispatch = a, [l.memoizedState, a];
    },
    useDebugValue: yf,
    useDeferredValue: function(l, t) {
      var a = at();
      return gf(a, l, t);
    },
    useTransition: function() {
      var l = hf(!1);
      return l = Hr.bind(
        null,
        al,
        l.queue,
        !0,
        !1
      ), at().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, a) {
      var e = al, u = at();
      if (hl) {
        if (a === void 0)
          throw Error(c(407));
        a = a();
      } else {
        if (a = t(), _l === null)
          throw Error(c(349));
        (rl & 127) !== 0 || sr(e, t, a);
      }
      u.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return u.queue = n, Mr(or.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Me(
        9,
        { destroy: void 0 },
        rr.bind(
          null,
          e,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var l = at(), t = _l.identifierPrefix;
      if (hl) {
        var a = Bt, e = jt;
        a = (e & ~(1 << 32 - vt(e) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = dn++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Uh++, t = "_" + t + "r_" + a.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: bf,
    useFormState: zr,
    useActionState: zr,
    useOptimistic: function(l) {
      var t = at();
      t.memoizedState = t.baseState = l;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = zf.bind(
        null,
        al,
        !0,
        a
      ), a.dispatch = t, [l, t];
    },
    useMemoCache: rf,
    useCacheRefresh: function() {
      return at().memoizedState = jh.bind(
        null,
        al
      );
    },
    useEffectEvent: function(l) {
      var t = at(), a = { impl: l };
      return t.memoizedState = a, function() {
        if ((bl & 2) !== 0)
          throw Error(c(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Ef = {
    readContext: Fl,
    use: gn,
    useCallback: Cr,
    useContext: Fl,
    useEffect: df,
    useImperativeHandle: xr,
    useInsertionEffect: Or,
    useLayoutEffect: Dr,
    useMemo: Nr,
    useReducer: Sn,
    useRef: pr,
    useState: function() {
      return Sn(Wt);
    },
    useDebugValue: yf,
    useDeferredValue: function(l, t) {
      var a = ql();
      return Rr(
        a,
        Tl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Sn(Wt)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : su(l),
        t
      ];
    },
    useSyncExternalStore: cr,
    useId: qr,
    useHostTransitionStatus: bf,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var a = ql();
      return mr(a, Tl, l, t);
    },
    useMemoCache: rf,
    useCacheRefresh: Yr
  };
  Ef.useEffectEvent = _r;
  var Vr = {
    readContext: Fl,
    use: gn,
    useCallback: Cr,
    useContext: Fl,
    useEffect: df,
    useImperativeHandle: xr,
    useInsertionEffect: Or,
    useLayoutEffect: Dr,
    useMemo: Nr,
    useReducer: vf,
    useRef: pr,
    useState: function() {
      return vf(Wt);
    },
    useDebugValue: yf,
    useDeferredValue: function(l, t) {
      var a = ql();
      return Tl === null ? gf(a, l, t) : Rr(
        a,
        Tl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = vf(Wt)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : su(l),
        t
      ];
    },
    useSyncExternalStore: cr,
    useId: qr,
    useHostTransitionStatus: bf,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l, t) {
      var a = ql();
      return Tl !== null ? mr(a, Tl, l, t) : (a.baseState = l, [l, a.queue.dispatch]);
    },
    useMemoCache: rf,
    useCacheRefresh: Yr
  };
  Vr.useEffectEvent = _r;
  function Af(l, t, a, e) {
    t = l.memoizedState, a = a(e, t), a = a == null ? t : O({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a);
  }
  var Tf = {
    enqueueSetState: function(l, t, a) {
      l = l._reactInternals;
      var e = bt(), u = ma(e);
      u.payload = t, a != null && (u.callback = a), t = da(l, u, e), t !== null && (st(t, l, e), nu(t, l, e));
    },
    enqueueReplaceState: function(l, t, a) {
      l = l._reactInternals;
      var e = bt(), u = ma(e);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = da(l, u, e), t !== null && (st(t, l, e), nu(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var a = bt(), e = ma(a);
      e.tag = 2, t != null && (e.callback = t), t = da(l, e, a), t !== null && (st(t, l, a), nu(t, l, a));
    }
  };
  function Lr(l, t, a, e, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, i) : t.prototype && t.prototype.isPureReactComponent ? !ke(a, e) || !ke(u, n) : !0;
  }
  function Kr(l, t, a, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, e), t.state !== l && Tf.enqueueReplaceState(t, t.state, null);
  }
  function Wa(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var e in t)
        e !== "ref" && (a[e] = t[e]);
    }
    if (l = l.defaultProps) {
      a === t && (a = O({}, a));
      for (var u in l)
        a[u] === void 0 && (a[u] = l[u]);
    }
    return a;
  }
  function wr(l) {
    Iu(l);
  }
  function Jr(l) {
    console.error(l);
  }
  function Wr(l) {
    Iu(l);
  }
  function An(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function $r(l, t, a) {
    try {
      var e = l.onCaughtError;
      e(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function pf(l, t, a) {
    return a = ma(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      An(l, t);
    }, a;
  }
  function Fr(l) {
    return l = ma(l), l.tag = 3, l;
  }
  function kr(l, t, a, e) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = e.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        $r(t, a, e);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      $r(t, a, e), typeof u != "function" && (Ea === null ? Ea = /* @__PURE__ */ new Set([this]) : Ea.add(this));
      var f = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function qh(l, t, a, e, u) {
    if (a.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = a.alternate, t !== null && ge(
        t,
        a,
        u,
        !0
      ), a = dt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return Dt === null ? Hn() : a.alternate === null && jl === 0 && (jl = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, e === sn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), $f(l, e, u)), !1;
          case 22:
            return a.flags |= 65536, e === sn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : a.add(e)), $f(l, e, u)), !1;
        }
        throw Error(c(435, a.tag));
      }
      return $f(l, e, u), Hn(), !1;
    }
    if (hl)
      return t = dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, e !== Zi && (l = Error(c(422), { cause: e }), lu(pt(l, a)))) : (e !== Zi && (t = Error(c(423), {
        cause: e
      }), lu(
        pt(t, a)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, e = pt(e, a), u = pf(
        l.stateNode,
        e,
        u
      ), Pi(l, u), jl !== 4 && (jl = 2)), !1;
    var n = Error(c(520), { cause: e });
    if (n = pt(n, a), bu === null ? bu = [n] : bu.push(n), jl !== 4 && (jl = 2), t === null) return !0;
    e = pt(e, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, l = u & -u, a.lanes |= l, l = pf(a.stateNode, e, l), Pi(a, l), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ea === null || !Ea.has(n))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Fr(u), kr(
              u,
              l,
              a,
              e
            ), Pi(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Mf = Error(c(461)), Ql = !1;
  function kl(l, t, a, e) {
    t.child = l === null ? tr(t, null, a, e) : wa(
      t,
      l.child,
      a,
      e
    );
  }
  function Ir(l, t, a, e, u) {
    a = a.render;
    var n = t.ref;
    if ("ref" in e) {
      var i = {};
      for (var f in e)
        f !== "ref" && (i[f] = e[f]);
    } else i = e;
    return Za(t), e = nf(
      l,
      t,
      a,
      i,
      n,
      u
    ), f = ff(), l !== null && !Ql ? (cf(l, t, u), $t(l, t, u)) : (hl && f && Xi(t), t.flags |= 1, kl(l, t, e, u), t.child);
  }
  function Pr(l, t, a, e, u) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" && !qi(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, l0(
        l,
        t,
        n,
        e,
        u
      )) : (l = an(
        a.type,
        null,
        e,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !Rf(l, u)) {
      var i = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ke, a(i, e) && l.ref === t.ref)
        return $t(l, t, u);
    }
    return t.flags |= 1, l = Vt(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function l0(l, t, a, e, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (ke(n, e) && l.ref === t.ref)
        if (Ql = !1, t.pendingProps = e = n, Rf(l, u))
          (l.flags & 131072) !== 0 && (Ql = !0);
        else
          return t.lanes = l.lanes, $t(l, t, u);
    }
    return _f(
      l,
      t,
      a,
      e,
      u
    );
  }
  function t0(l, t, a, e) {
    var u = e.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, l !== null) {
          for (e = t.child = l.child, u = 0; e !== null; )
            u = u | e.lanes | e.childLanes, e = e.sibling;
          e = u & ~n;
        } else e = 0, t.child = null;
        return a0(
          l,
          t,
          n,
          a,
          e
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && fn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ur(t, n) : tf(), nr(t);
      else
        return e = t.lanes = 536870912, a0(
          l,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          e
        );
    } else
      n !== null ? (fn(t, n.cachePool), ur(t, n), ga(), t.memoizedState = null) : (l !== null && fn(t, null), tf(), ga());
    return kl(l, t, u, a), t.child;
  }
  function vu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function a0(l, t, a, e, u) {
    var n = $i();
    return n = n === null ? null : { parent: Gl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, l !== null && fn(t, null), tf(), nr(t), l !== null && ge(l, t, e, !0), t.childLanes = u, null;
  }
  function Tn(l, t) {
    return t = Mn(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function e0(l, t, a) {
    return wa(t, l.child, null, a), l = Tn(t, t.pendingProps), l.flags |= 2, yt(t), t.memoizedState = null, l;
  }
  function Yh(l, t, a) {
    var e = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (hl) {
        if (e.mode === "hidden")
          return l = Tn(t, e), t.lanes = 536870912, vu(null, l);
        if (ef(t), (l = Dl) ? (l = yo(
          l,
          Ot
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: sa !== null ? { id: jt, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Xs(l), a.return = t, t.child = a, $l = t, Dl = null)) : l = null, l === null) throw oa(t);
        return t.lanes = 536870912, null;
      }
      return Tn(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (ef(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = e0(
            l,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (Ql || ge(l, t, a, !1), u = (a & l.childLanes) !== 0, Ql || u) {
        if (e = _l, e !== null && (i = Jc(e, a), i !== 0 && i !== n.retryLane))
          throw n.retryLane = i, Ya(l, i), st(e, l, i), Mf;
        Hn(), t = e0(
          l,
          t,
          a
        );
      } else
        l = n.treeContext, Dl = Ut(i.nextSibling), $l = t, hl = !0, ra = null, Ot = !1, l !== null && Vs(t, l), t = Tn(t, e), t.flags |= 4096;
      return t;
    }
    return l = Vt(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function pn(l, t) {
    var a = t.ref;
    if (a === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(c(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function _f(l, t, a, e, u) {
    return Za(t), a = nf(
      l,
      t,
      a,
      e,
      void 0,
      u
    ), e = ff(), l !== null && !Ql ? (cf(l, t, u), $t(l, t, u)) : (hl && e && Xi(t), t.flags |= 1, kl(l, t, a, u), t.child);
  }
  function u0(l, t, a, e, u, n) {
    return Za(t), t.updateQueue = null, a = fr(
      t,
      e,
      a,
      u
    ), ir(l), e = ff(), l !== null && !Ql ? (cf(l, t, n), $t(l, t, n)) : (hl && e && Xi(t), t.flags |= 1, kl(l, t, a, n), t.child);
  }
  function n0(l, t, a, e, u) {
    if (Za(t), t.stateNode === null) {
      var n = he, i = a.contextType;
      typeof i == "object" && i !== null && (n = Fl(i)), n = new a(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Tf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, ki(t), i = a.contextType, n.context = typeof i == "object" && i !== null ? Fl(i) : he, n.state = t.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && (Af(
        t,
        a,
        i,
        e
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && Tf.enqueueReplaceState(n, n.state, null), fu(t, e, n, u), iu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, o = Wa(a, f);
      n.props = o;
      var z = n.context, U = a.contextType;
      i = he, typeof U == "object" && U !== null && (i = Fl(U));
      var R = a.getDerivedStateFromProps;
      U = typeof R == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, U || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || z !== i) && Kr(
        t,
        n,
        e,
        i
      ), ha = !1;
      var T = t.memoizedState;
      n.state = T, fu(t, e, n, u), iu(), z = t.memoizedState, f || T !== z || ha ? (typeof R == "function" && (Af(
        t,
        a,
        R,
        e
      ), z = t.memoizedState), (o = ha || Lr(
        t,
        a,
        o,
        e,
        T,
        z,
        i
      )) ? (U || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = z), n.props = e, n.state = z, n.context = i, e = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, Ii(l, t), i = t.memoizedProps, U = Wa(a, i), n.props = U, R = t.pendingProps, T = n.context, z = a.contextType, o = he, typeof z == "object" && z !== null && (o = Fl(z)), f = a.getDerivedStateFromProps, (z = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== R || T !== o) && Kr(
        t,
        n,
        e,
        o
      ), ha = !1, T = t.memoizedState, n.state = T, fu(t, e, n, u), iu();
      var M = t.memoizedState;
      i !== R || T !== M || ha || l !== null && l.dependencies !== null && un(l.dependencies) ? (typeof f == "function" && (Af(
        t,
        a,
        f,
        e
      ), M = t.memoizedState), (U = ha || Lr(
        t,
        a,
        U,
        e,
        T,
        M,
        o
      ) || l !== null && l.dependencies !== null && un(l.dependencies)) ? (z || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, M, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        M,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && T === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && T === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = M), n.props = e, n.state = M, n.context = o, e = U) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && T === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && T === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, pn(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, a = e && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = wa(
      t,
      l.child,
      null,
      u
    ), t.child = wa(
      t,
      null,
      a,
      u
    )) : kl(l, t, a, u), t.memoizedState = n.state, l = t.child) : l = $t(
      l,
      t,
      u
    ), l;
  }
  function i0(l, t, a, e) {
    return Xa(), t.flags |= 256, kl(l, t, a, e), t.child;
  }
  var Of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Df(l) {
    return { baseLanes: l, cachePool: $s() };
  }
  function Uf(l, t, a) {
    return l = l !== null ? l.childLanes & ~a : 0, t && (l |= St), l;
  }
  function f0(l, t, a) {
    var e = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Bl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (hl) {
        if (u ? ya(t) : ga(), (l = Dl) ? (l = yo(
          l,
          Ot
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: sa !== null ? { id: jt, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Xs(l), a.return = t, t.child = a, $l = t, Dl = null)) : l = null, l === null) throw oa(t);
        return oc(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var f = e.children;
      return e = e.fallback, u ? (ga(), u = t.mode, f = Mn(
        { mode: "hidden", children: f },
        u
      ), e = Ga(
        e,
        u,
        a,
        null
      ), f.return = t, e.return = t, f.sibling = e, t.child = f, e = t.child, e.memoizedState = Df(a), e.childLanes = Uf(
        l,
        i,
        a
      ), t.memoizedState = Of, vu(null, e)) : (ya(t), xf(t, f));
    }
    var o = l.memoizedState;
    if (o !== null && (f = o.dehydrated, f !== null)) {
      if (n)
        t.flags & 256 ? (ya(t), t.flags &= -257, t = Cf(
          l,
          t,
          a
        )) : t.memoizedState !== null ? (ga(), t.child = l.child, t.flags |= 128, t = null) : (ga(), f = e.fallback, u = t.mode, e = Mn(
          { mode: "visible", children: e.children },
          u
        ), f = Ga(
          f,
          u,
          a,
          null
        ), f.flags |= 2, e.return = t, f.return = t, e.sibling = f, t.child = e, wa(
          t,
          l.child,
          null,
          a
        ), e = t.child, e.memoizedState = Df(a), e.childLanes = Uf(
          l,
          i,
          a
        ), t.memoizedState = Of, t = vu(null, e));
      else if (ya(t), oc(f)) {
        if (i = f.nextSibling && f.nextSibling.dataset, i) var z = i.dgst;
        i = z, e = Error(c(419)), e.stack = "", e.digest = i, lu({ value: e, source: null, stack: null }), t = Cf(
          l,
          t,
          a
        );
      } else if (Ql || ge(l, t, a, !1), i = (a & l.childLanes) !== 0, Ql || i) {
        if (i = _l, i !== null && (e = Jc(i, a), e !== 0 && e !== o.retryLane))
          throw o.retryLane = e, Ya(l, e), st(i, l, e), Mf;
        rc(f) || Hn(), t = Cf(
          l,
          t,
          a
        );
      } else
        rc(f) ? (t.flags |= 192, t.child = l.child, t = null) : (l = o.treeContext, Dl = Ut(
          f.nextSibling
        ), $l = t, hl = !0, ra = null, Ot = !1, l !== null && Vs(t, l), t = xf(
          t,
          e.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (ga(), f = e.fallback, u = t.mode, o = l.child, z = o.sibling, e = Vt(o, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = o.subtreeFlags & 65011712, z !== null ? f = Vt(
      z,
      f
    ) : (f = Ga(
      f,
      u,
      a,
      null
    ), f.flags |= 2), f.return = t, e.return = t, e.sibling = f, t.child = e, vu(null, e), e = t.child, f = l.child.memoizedState, f === null ? f = Df(a) : (u = f.cachePool, u !== null ? (o = Gl._currentValue, u = u.parent !== o ? { parent: o, pool: o } : u) : u = $s(), f = {
      baseLanes: f.baseLanes | a,
      cachePool: u
    }), e.memoizedState = f, e.childLanes = Uf(
      l,
      i,
      a
    ), t.memoizedState = Of, vu(l.child, e)) : (ya(t), a = l.child, l = a.sibling, a = Vt(a, {
      mode: "visible",
      children: e.children
    }), a.return = t, a.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = a, t.memoizedState = null, a);
  }
  function xf(l, t) {
    return t = Mn(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function Mn(l, t) {
    return l = mt(22, l, null, t), l.lanes = 0, l;
  }
  function Cf(l, t, a) {
    return wa(t, l.child, null, a), l = xf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function c0(l, t, a) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), Ki(l.return, t, a);
  }
  function Nf(l, t, a, e, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: a,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = e, i.tail = a, i.tailMode = u, i.treeForkCount = n);
  }
  function s0(l, t, a) {
    var e = t.pendingProps, u = e.revealOrder, n = e.tail;
    e = e.children;
    var i = Bl.current, f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Y(Bl, i), kl(l, t, e, a), e = hl ? Pe : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && c0(l, a, t);
        else if (l.tag === 19)
          c0(l, a, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          l = a.alternate, l !== null && hn(l) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), Nf(
          t,
          !1,
          u,
          a,
          n,
          e
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && hn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = a, a = u, u = l;
        }
        Nf(
          t,
          !0,
          a,
          null,
          n,
          e
        );
        break;
      case "together":
        Nf(
          t,
          !1,
          null,
          null,
          void 0,
          e
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function $t(l, t, a) {
    if (l !== null && (t.dependencies = l.dependencies), za |= t.lanes, (a & t.childLanes) === 0)
      if (l !== null) {
        if (ge(
          l,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (l = t.child, a = Vt(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null; )
        l = l.sibling, a = a.sibling = Vt(l, l.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Rf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && un(l)));
  }
  function Gh(l, t, a) {
    switch (t.tag) {
      case 3:
        Vl(t, t.stateNode.containerInfo), va(t, Gl, l.memoizedState.cache), Xa();
        break;
      case 27:
      case 5:
        na(t);
        break;
      case 4:
        Vl(t, t.stateNode.containerInfo);
        break;
      case 10:
        va(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ef(t), null;
        break;
      case 13:
        var e = t.memoizedState;
        if (e !== null)
          return e.dehydrated !== null ? (ya(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? f0(l, t, a) : (ya(t), l = $t(
            l,
            t,
            a
          ), l !== null ? l.sibling : null);
        ya(t);
        break;
      case 19:
        var u = (l.flags & 128) !== 0;
        if (e = (a & t.childLanes) !== 0, e || (ge(
          l,
          t,
          a,
          !1
        ), e = (a & t.childLanes) !== 0), u) {
          if (e)
            return s0(
              l,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Y(Bl, Bl.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, t0(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        va(t, Gl, l.memoizedState.cache);
    }
    return $t(l, t, a);
  }
  function r0(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ql = !0;
      else {
        if (!Rf(l, a) && (t.flags & 128) === 0)
          return Ql = !1, Gh(
            l,
            t,
            a
          );
        Ql = (l.flags & 131072) !== 0;
      }
    else
      Ql = !1, hl && (t.flags & 1048576) !== 0 && Zs(t, Pe, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = La(t.elementType), t.type = l, typeof l == "function")
            qi(l) ? (e = Wa(l, e), t.tag = 1, t = n0(
              null,
              t,
              l,
              e,
              a
            )) : (t.tag = 0, t = _f(
              null,
              t,
              l,
              e,
              a
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === il) {
                t.tag = 11, t = Ir(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              } else if (u === Z) {
                t.tag = 14, t = Pr(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              }
            }
            throw t = Cl(l) || l, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return _f(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return e = t.type, u = Wa(
          e,
          t.pendingProps
        ), n0(
          l,
          t,
          e,
          u,
          a
        );
      case 3:
        l: {
          if (Vl(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(c(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Ii(l, t), fu(t, e, null, a);
          var i = t.memoizedState;
          if (e = i.cache, va(t, Gl, e), e !== n.cache && wi(
            t,
            [Gl],
            a,
            !0
          ), iu(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = i0(
                l,
                t,
                e,
                a
              );
              break l;
            } else if (e !== u) {
              u = pt(
                Error(c(424)),
                t
              ), lu(u), t = i0(
                l,
                t,
                e,
                a
              );
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (Dl = Ut(l.firstChild), $l = t, hl = !0, ra = null, Ot = !0, a = tr(
                t,
                null,
                e,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (Xa(), e === u) {
              t = $t(
                l,
                t,
                a
              );
              break l;
            }
            kl(l, t, e, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return pn(l, t), l === null ? (a = Ao(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : hl || (a = t.type, l = t.pendingProps, e = Qn(
          P.current
        ).createElement(a), e[Wl] = t, e[et] = l, Il(e, a, l), Kl(e), t.stateNode = e) : t.memoizedState = Ao(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return na(t), l === null && hl && (e = t.stateNode = bo(
          t.type,
          t.pendingProps,
          P.current
        ), $l = t, Ot = !0, u = Dl, Ma(t.type) ? (vc = u, Dl = Ut(e.firstChild)) : Dl = u), kl(
          l,
          t,
          t.pendingProps.children,
          a
        ), pn(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && hl && ((u = e = Dl) && (e = d1(
          e,
          t.type,
          t.pendingProps,
          Ot
        ), e !== null ? (t.stateNode = e, $l = t, Dl = Ut(e.firstChild), Ot = !1, u = !0) : u = !1), u || oa(t)), na(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, fc(u, n) ? e = null : i !== null && fc(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = nf(
          l,
          t,
          xh,
          null,
          null,
          a
        ), Ou._currentValue = u), pn(l, t), kl(l, t, e, a), t.child;
      case 6:
        return l === null && hl && ((l = a = Dl) && (a = y1(
          a,
          t.pendingProps,
          Ot
        ), a !== null ? (t.stateNode = a, $l = t, Dl = null, l = !0) : l = !1), l || oa(t)), null;
      case 13:
        return f0(l, t, a);
      case 4:
        return Vl(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = wa(
          t,
          null,
          e,
          a
        ) : kl(l, t, e, a), t.child;
      case 11:
        return Ir(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return kl(
          l,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return kl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return kl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return e = t.pendingProps, va(t, t.type, e.value), kl(l, t, e.children, a), t.child;
      case 9:
        return u = t.type._context, e = t.pendingProps.children, Za(t), u = Fl(u), e = e(u), t.flags |= 1, kl(l, t, e, a), t.child;
      case 14:
        return Pr(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return l0(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return s0(l, t, a);
      case 31:
        return Yh(l, t, a);
      case 22:
        return t0(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Za(t), e = Fl(Gl), l === null ? (u = $i(), u === null && (u = _l, n = Ji(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= a), u = n), t.memoizedState = { parent: e, cache: u }, ki(t), va(t, Gl, u)) : ((l.lanes & a) !== 0 && (Ii(l, t), fu(t, null, null, a), iu()), u = l.memoizedState, n = t.memoizedState, u.parent !== e ? (u = { parent: e, cache: e }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), va(t, Gl, e)) : (e = n.cache, va(t, Gl, e), e !== u.cache && wi(
          t,
          [Gl],
          a,
          !0
        ))), kl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Ft(l) {
    l.flags |= 4;
  }
  function Hf(l, t, a, e, u) {
    if ((t = (l.mode & 32) !== 0) && (t = !1), t) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (q0()) l.flags |= 8192;
        else
          throw Ka = sn, Fi;
    } else l.flags &= -16777217;
  }
  function o0(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Oo(t))
      if (q0()) l.flags |= 8192;
      else
        throw Ka = sn, Fi;
  }
  function _n(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Lc() : 536870912, l.lanes |= t, Ue |= t);
  }
  function hu(l, t) {
    if (!hl)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? l.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = l.tail;
          for (var e = null; a !== null; )
            a.alternate !== null && (e = a), a = a.sibling;
          e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null;
      }
  }
  function Ul(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, a = 0, e = 0;
    if (t)
      for (var u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags & 65011712, e |= u.flags & 65011712, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags, e |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= e, l.childLanes = a, t;
  }
  function Xh(l, t, a) {
    var e = t.pendingProps;
    switch (Qi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ul(t), null;
      case 1:
        return Ul(t), null;
      case 3:
        return a = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), wt(Gl), Rl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (ye(t) ? Ft(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Vi())), Ul(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Ft(t), n !== null ? (Ul(t), o0(t, n)) : (Ul(t), Hf(
          t,
          u,
          null,
          e,
          a
        ))) : n ? n !== l.memoizedState ? (Ft(t), Ul(t), o0(t, n)) : (Ul(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && Ft(t), Ul(t), Hf(
          t,
          u,
          l,
          e,
          a
        )), null;
      case 27:
        if (Na(t), a = P.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && Ft(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ul(t), null;
          }
          l = X.current, ye(t) ? Ls(t) : (l = bo(u, e, a), t.stateNode = l, Ft(t));
        }
        return Ul(t), null;
      case 5:
        if (Na(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && Ft(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ul(t), null;
          }
          if (n = X.current, ye(t))
            Ls(t);
          else {
            var i = Qn(
              P.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof e.is == "string" ? i.createElement("select", {
                      is: e.is
                    }) : i.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                    break;
                  default:
                    n = typeof e.is == "string" ? i.createElement(u, { is: e.is }) : i.createElement(u);
                }
            }
            n[Wl] = t, n[et] = e;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Il(n, u, e), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break l;
              case "img":
                e = !0;
                break l;
              default:
                e = !1;
            }
            e && Ft(t);
          }
        }
        return Ul(t), Hf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== e && Ft(t);
        else {
          if (typeof e != "string" && t.stateNode === null)
            throw Error(c(166));
          if (l = P.current, ye(t)) {
            if (l = t.stateNode, a = t.memoizedProps, e = null, u = $l, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  e = u.memoizedProps;
              }
            l[Wl] = t, l = !!(l.nodeValue === a || e !== null && e.suppressHydrationWarning === !0 || fo(l.nodeValue, a)), l || oa(t, !0);
          } else
            l = Qn(l).createTextNode(
              e
            ), l[Wl] = t, t.stateNode = l;
        }
        return Ul(t), null;
      case 31:
        if (a = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = ye(t), a !== null) {
            if (l === null) {
              if (!e) throw Error(c(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(557));
              l[Wl] = t;
            } else
              Xa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ul(t), l = !1;
          } else
            a = Vi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
          if (!l)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Ul(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = ye(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(c(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(c(317));
              u[Wl] = t;
            } else
              Xa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ul(t), u = !1;
          } else
            u = Vi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
        }
        return yt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = e !== null, l = l !== null && l.memoizedState !== null, a && (e = t.child, u = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (u = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== u && (e.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), _n(t, t.updateQueue), Ul(t), null);
      case 4:
        return Rl(), l === null && ac(t.stateNode.containerInfo), Ul(t), null;
      case 10:
        return wt(t.type), Ul(t), null;
      case 19:
        if (x(Bl), e = t.memoizedState, e === null) return Ul(t), null;
        if (u = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (u) hu(e, !1);
          else {
            if (jl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = hn(l), n !== null) {
                  for (t.flags |= 128, hu(e, !1), l = n.updateQueue, t.updateQueue = l, _n(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null; )
                    Gs(a, l), a = a.sibling;
                  return Y(
                    Bl,
                    Bl.current & 1 | 2
                  ), hl && Lt(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && rt() > Cn && (t.flags |= 128, u = !0, hu(e, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = hn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, _n(t, l), hu(e, !0), e.tail === null && e.tailMode === "hidden" && !n.alternate && !hl)
                return Ul(t), null;
            } else
              2 * rt() - e.renderingStartTime > Cn && a !== 536870912 && (t.flags |= 128, u = !0, hu(e, !1), t.lanes = 4194304);
          e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n);
        }
        return e.tail !== null ? (l = e.tail, e.rendering = l, e.tail = l.sibling, e.renderingStartTime = rt(), l.sibling = null, a = Bl.current, Y(
          Bl,
          u ? a & 1 | 2 : a & 1
        ), hl && Lt(t, e.treeForkCount), l) : (Ul(t), null);
      case 22:
      case 23:
        return yt(t), af(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ul(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ul(t), a = t.updateQueue, a !== null && _n(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (t.flags |= 2048), l !== null && x(Va), null;
      case 24:
        return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), wt(Gl), Ul(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function Qh(l, t) {
    switch (Qi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return wt(Gl), Rl(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Na(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (yt(t), t.alternate === null)
            throw Error(c(340));
          Xa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (yt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Xa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return x(Bl), null;
      case 4:
        return Rl(), null;
      case 10:
        return wt(t.type), null;
      case 22:
      case 23:
        return yt(t), af(), l !== null && x(Va), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return wt(Gl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function v0(l, t) {
    switch (Qi(t), t.tag) {
      case 3:
        wt(Gl), Rl();
        break;
      case 26:
      case 27:
      case 5:
        Na(t);
        break;
      case 4:
        Rl();
        break;
      case 31:
        t.memoizedState !== null && yt(t);
        break;
      case 13:
        yt(t);
        break;
      case 19:
        x(Bl);
        break;
      case 10:
        wt(t.type);
        break;
      case 22:
      case 23:
        yt(t), af(), l !== null && x(Va);
        break;
      case 24:
        wt(Gl);
    }
  }
  function mu(l, t) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var u = e.next;
        a = u;
        do {
          if ((a.tag & l) === l) {
            e = void 0;
            var n = a.create, i = a.inst;
            e = n(), i.destroy = e;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (f) {
      El(t, t.return, f);
    }
  }
  function Sa(l, t, a) {
    try {
      var e = t.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            var i = e.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, u = t;
              var o = a, z = f;
              try {
                z();
              } catch (U) {
                El(
                  u,
                  o,
                  U
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (U) {
      El(t, t.return, U);
    }
  }
  function h0(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        er(t, a);
      } catch (e) {
        El(l, l.return, e);
      }
    }
  }
  function m0(l, t, a) {
    a.props = Wa(
      l.type,
      l.memoizedProps
    ), a.state = l.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (e) {
      El(l, t, e);
    }
  }
  function du(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var e = l.stateNode;
            break;
          case 30:
            e = l.stateNode;
            break;
          default:
            e = l.stateNode;
        }
        typeof a == "function" ? l.refCleanup = a(e) : a.current = e;
      }
    } catch (u) {
      El(l, t, u);
    }
  }
  function qt(l, t) {
    var a = l.ref, e = l.refCleanup;
    if (a !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (u) {
          El(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          El(l, t, u);
        }
      else a.current = null;
  }
  function d0(l) {
    var t = l.type, a = l.memoizedProps, e = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break l;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    } catch (u) {
      El(l, l.return, u);
    }
  }
  function jf(l, t, a) {
    try {
      var e = l.stateNode;
      s1(e, l.type, a, t), e[et] = t;
    } catch (u) {
      El(l, l.return, u);
    }
  }
  function y0(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ma(l.type) || l.tag === 4;
  }
  function Bf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || y0(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ma(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function qf(l, t, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      l = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(l, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(l), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Qt));
    else if (e !== 4 && (e === 27 && Ma(l.type) && (a = l.stateNode, t = null), l = l.child, l !== null))
      for (qf(l, t, a), l = l.sibling; l !== null; )
        qf(l, t, a), l = l.sibling;
  }
  function On(l, t, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      l = l.stateNode, t ? a.insertBefore(l, t) : a.appendChild(l);
    else if (e !== 4 && (e === 27 && Ma(l.type) && (a = l.stateNode), l = l.child, l !== null))
      for (On(l, t, a), l = l.sibling; l !== null; )
        On(l, t, a), l = l.sibling;
  }
  function g0(l) {
    var t = l.stateNode, a = l.memoizedProps;
    try {
      for (var e = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Il(t, e, a), t[Wl] = l, t[et] = a;
    } catch (n) {
      El(l, l.return, n);
    }
  }
  var kt = !1, Zl = !1, Yf = !1, S0 = typeof WeakSet == "function" ? WeakSet : Set, wl = null;
  function Zh(l, t) {
    if (l = l.containerInfo, nc = Wn, l = xs(l), xi(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var u = e.anchorOffset, n = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, f = -1, o = -1, z = 0, U = 0, R = l, T = null;
            t: for (; ; ) {
              for (var M; R !== a || u !== 0 && R.nodeType !== 3 || (f = i + u), R !== n || e !== 0 && R.nodeType !== 3 || (o = i + e), R.nodeType === 3 && (i += R.nodeValue.length), (M = R.firstChild) !== null; )
                T = R, R = M;
              for (; ; ) {
                if (R === l) break t;
                if (T === a && ++z === u && (f = i), T === n && ++U === e && (o = i), (M = R.nextSibling) !== null) break;
                R = T, T = R.parentNode;
              }
              R = M;
            }
            a = f === -1 || o === -1 ? null : { start: f, end: o };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ic = { focusedElem: l, selectionRange: a }, Wn = !1, wl = t; wl !== null; )
      if (t = wl, l = t.child, (t.subtreeFlags & 1028) !== 0 && l !== null)
        l.return = t, wl = l;
      else
        for (; wl !== null; ) {
          switch (t = wl, n = t.alternate, l = t.flags, t.tag) {
            case 0:
              if ((l & 4) !== 0 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
                for (a = 0; a < l.length; a++)
                  u = l[a], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                l = void 0, a = t, u = n.memoizedProps, n = n.memoizedState, e = a.stateNode;
                try {
                  var V = Wa(
                    a.type,
                    u
                  );
                  l = e.getSnapshotBeforeUpdate(
                    V,
                    n
                  ), e.__reactInternalSnapshotBeforeUpdate = l;
                } catch (k) {
                  El(
                    a,
                    a.return,
                    k
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
                  sc(l);
                else if (a === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      sc(l);
                      break;
                    default:
                      l.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((l & 1024) !== 0) throw Error(c(163));
          }
          if (l = t.sibling, l !== null) {
            l.return = t.return, wl = l;
            break;
          }
          wl = t.return;
        }
  }
  function b0(l, t, a) {
    var e = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Pt(l, a), e & 4 && mu(5, a);
        break;
      case 1:
        if (Pt(l, a), e & 4)
          if (l = a.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              El(a, a.return, i);
            }
          else {
            var u = Wa(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              El(
                a,
                a.return,
                i
              );
            }
          }
        e & 64 && h0(a), e & 512 && du(a, a.return);
        break;
      case 3:
        if (Pt(l, a), e & 64 && (l = a.updateQueue, l !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            er(l, t);
          } catch (i) {
            El(a, a.return, i);
          }
        }
        break;
      case 27:
        t === null && e & 4 && g0(a);
      case 26:
      case 5:
        Pt(l, a), t === null && e & 4 && d0(a), e & 512 && du(a, a.return);
        break;
      case 12:
        Pt(l, a);
        break;
      case 31:
        Pt(l, a), e & 4 && A0(l, a);
        break;
      case 13:
        Pt(l, a), e & 4 && T0(l, a), e & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = kh.bind(
          null,
          a
        ), g1(l, a))));
        break;
      case 22:
        if (e = a.memoizedState !== null || kt, !e) {
          t = t !== null && t.memoizedState !== null || Zl, u = kt;
          var n = Zl;
          kt = e, (Zl = t) && !n ? la(
            l,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Pt(l, a), kt = u, Zl = n;
        }
        break;
      case 30:
        break;
      default:
        Pt(l, a);
    }
  }
  function z0(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, z0(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hi(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Nl = null, nt = !1;
  function It(l, t, a) {
    for (a = a.child; a !== null; )
      E0(l, t, a), a = a.sibling;
  }
  function E0(l, t, a) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(Ge, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Zl || qt(a, t), It(
          l,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Zl || qt(a, t);
        var e = Nl, u = nt;
        Ma(a.type) && (Nl = a.stateNode, nt = !1), It(
          l,
          t,
          a
        ), pu(a.stateNode), Nl = e, nt = u;
        break;
      case 5:
        Zl || qt(a, t);
      case 6:
        if (e = Nl, u = nt, Nl = null, It(
          l,
          t,
          a
        ), Nl = e, nt = u, Nl !== null)
          if (nt)
            try {
              (Nl.nodeType === 9 ? Nl.body : Nl.nodeName === "HTML" ? Nl.ownerDocument.body : Nl).removeChild(a.stateNode);
            } catch (n) {
              El(
                a,
                t,
                n
              );
            }
          else
            try {
              Nl.removeChild(a.stateNode);
            } catch (n) {
              El(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        Nl !== null && (nt ? (l = Nl, ho(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          a.stateNode
        ), qe(l)) : ho(Nl, a.stateNode));
        break;
      case 4:
        e = Nl, u = nt, Nl = a.stateNode.containerInfo, nt = !0, It(
          l,
          t,
          a
        ), Nl = e, nt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sa(2, a, t), Zl || Sa(4, a, t), It(
          l,
          t,
          a
        );
        break;
      case 1:
        Zl || (qt(a, t), e = a.stateNode, typeof e.componentWillUnmount == "function" && m0(
          a,
          t,
          e
        )), It(
          l,
          t,
          a
        );
        break;
      case 21:
        It(
          l,
          t,
          a
        );
        break;
      case 22:
        Zl = (e = Zl) || a.memoizedState !== null, It(
          l,
          t,
          a
        ), Zl = e;
        break;
      default:
        It(
          l,
          t,
          a
        );
    }
  }
  function A0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        qe(l);
      } catch (a) {
        El(t, t.return, a);
      }
    }
  }
  function T0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        qe(l);
      } catch (a) {
        El(t, t.return, a);
      }
  }
  function Vh(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new S0()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new S0()), t;
      default:
        throw Error(c(435, l.tag));
    }
  }
  function Dn(l, t) {
    var a = Vh(l);
    t.forEach(function(e) {
      if (!a.has(e)) {
        a.add(e);
        var u = Ih.bind(null, l, e);
        e.then(u, u);
      }
    });
  }
  function it(l, t) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e], n = l, i = t, f = i;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ma(f.type)) {
                Nl = f.stateNode, nt = !1;
                break l;
              }
              break;
            case 5:
              Nl = f.stateNode, nt = !1;
              break l;
            case 3:
            case 4:
              Nl = f.stateNode.containerInfo, nt = !0;
              break l;
          }
          f = f.return;
        }
        if (Nl === null) throw Error(c(160));
        E0(n, i, u), Nl = null, nt = !1, n = u.alternate, n !== null && (n.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        p0(t, l), t = t.sibling;
  }
  var Rt = null;
  function p0(l, t) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        it(t, l), ft(l), e & 4 && (Sa(3, l, l.return), mu(3, l), Sa(5, l, l.return));
        break;
      case 1:
        it(t, l), ft(l), e & 512 && (Zl || a === null || qt(a, a.return)), e & 64 && kt && (l = l.updateQueue, l !== null && (e = l.callbacks, e !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        var u = Rt;
        if (it(t, l), ft(l), e & 512 && (Zl || a === null || qt(a, a.return)), e & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null) {
                l: {
                  e = l.type, a = l.memoizedProps, u = u.ownerDocument || u;
                  t: switch (e) {
                    case "title":
                      n = u.getElementsByTagName("title")[0], (!n || n[Ze] || n[Wl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                        n,
                        u.querySelector("head > title")
                      )), Il(n, e, a), n[Wl] = l, Kl(n), e = n;
                      break l;
                    case "link":
                      var i = Mo(
                        "link",
                        "href",
                        u
                      ).get(e + (a.href || ""));
                      if (i) {
                        for (var f = 0; f < i.length; f++)
                          if (n = i[f], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            i.splice(f, 1);
                            break t;
                          }
                      }
                      n = u.createElement(e), Il(n, e, a), u.head.appendChild(n);
                      break;
                    case "meta":
                      if (i = Mo(
                        "meta",
                        "content",
                        u
                      ).get(e + (a.content || ""))) {
                        for (f = 0; f < i.length; f++)
                          if (n = i[f], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            i.splice(f, 1);
                            break t;
                          }
                      }
                      n = u.createElement(e), Il(n, e, a), u.head.appendChild(n);
                      break;
                    default:
                      throw Error(c(468, e));
                  }
                  n[Wl] = l, Kl(n), e = n;
                }
                l.stateNode = e;
              } else
                _o(
                  u,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = po(
                u,
                e,
                l.memoizedProps
              );
          else
            n !== e ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, e === null ? _o(
              u,
              l.type,
              l.stateNode
            ) : po(
              u,
              e,
              l.memoizedProps
            )) : e === null && l.stateNode !== null && jf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        it(t, l), ft(l), e & 512 && (Zl || a === null || qt(a, a.return)), a !== null && e & 4 && jf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (it(t, l), ft(l), e & 512 && (Zl || a === null || qt(a, a.return)), l.flags & 32) {
          u = l.stateNode;
          try {
            ie(u, "");
          } catch (V) {
            El(l, l.return, V);
          }
        }
        e & 4 && l.stateNode != null && (u = l.memoizedProps, jf(
          l,
          u,
          a !== null ? a.memoizedProps : u
        )), e & 1024 && (Yf = !0);
        break;
      case 6:
        if (it(t, l), ft(l), e & 4) {
          if (l.stateNode === null)
            throw Error(c(162));
          e = l.memoizedProps, a = l.stateNode;
          try {
            a.nodeValue = e;
          } catch (V) {
            El(l, l.return, V);
          }
        }
        break;
      case 3:
        if (Ln = null, u = Rt, Rt = Zn(t.containerInfo), it(t, l), Rt = u, ft(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            qe(t.containerInfo);
          } catch (V) {
            El(l, l.return, V);
          }
        Yf && (Yf = !1, M0(l));
        break;
      case 4:
        e = Rt, Rt = Zn(
          l.stateNode.containerInfo
        ), it(t, l), ft(l), Rt = e;
        break;
      case 12:
        it(t, l), ft(l);
        break;
      case 31:
        it(t, l), ft(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, Dn(l, e)));
        break;
      case 13:
        it(t, l), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (xn = rt()), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, Dn(l, e)));
        break;
      case 22:
        u = l.memoizedState !== null;
        var o = a !== null && a.memoizedState !== null, z = kt, U = Zl;
        if (kt = z || u, Zl = U || o, it(t, l), Zl = U, kt = z, ft(l), e & 8192)
          l: for (t = l.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || o || kt || Zl || $a(l)), a = null, t = l; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                o = a = t;
                try {
                  if (n = o.stateNode, u)
                    i = n.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    f = o.stateNode;
                    var R = o.memoizedProps.style, T = R != null && R.hasOwnProperty("display") ? R.display : null;
                    f.style.display = T == null || typeof T == "boolean" ? "" : ("" + T).trim();
                  }
                } catch (V) {
                  El(o, o.return, V);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                o = t;
                try {
                  o.stateNode.nodeValue = u ? "" : o.memoizedProps;
                } catch (V) {
                  El(o, o.return, V);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                o = t;
                try {
                  var M = o.stateNode;
                  u ? mo(M, !0) : mo(o.stateNode, !1);
                } catch (V) {
                  El(o, o.return, V);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === l) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === l) break l;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === l) break l;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        e & 4 && (e = l.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, Dn(l, a))));
        break;
      case 19:
        it(t, l), ft(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, Dn(l, e)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        it(t, l), ft(l);
    }
  }
  function ft(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, e = l.return; e !== null; ) {
          if (y0(e)) {
            a = e;
            break;
          }
          e = e.return;
        }
        if (a == null) throw Error(c(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, n = Bf(l);
            On(l, n, u);
            break;
          case 5:
            var i = a.stateNode;
            a.flags & 32 && (ie(i, ""), a.flags &= -33);
            var f = Bf(l);
            On(l, f, i);
            break;
          case 3:
          case 4:
            var o = a.stateNode.containerInfo, z = Bf(l);
            qf(
              l,
              z,
              o
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (U) {
        El(l, l.return, U);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function M0(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        M0(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), l = l.sibling;
      }
  }
  function Pt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        b0(l, t.alternate, t), t = t.sibling;
  }
  function $a(l) {
    for (l = l.child; l !== null; ) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sa(4, t, t.return), $a(t);
          break;
        case 1:
          qt(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && m0(
            t,
            t.return,
            a
          ), $a(t);
          break;
        case 27:
          pu(t.stateNode);
        case 26:
        case 5:
          qt(t, t.return), $a(t);
          break;
        case 22:
          t.memoizedState === null && $a(t);
          break;
        case 30:
          $a(t);
          break;
        default:
          $a(t);
      }
      l = l.sibling;
    }
  }
  function la(l, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var e = t.alternate, u = l, n = t, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          la(
            u,
            n,
            a
          ), mu(4, n);
          break;
        case 1:
          if (la(
            u,
            n,
            a
          ), e = n, u = e.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (z) {
              El(e, e.return, z);
            }
          if (e = n, u = e.updateQueue, u !== null) {
            var f = e.stateNode;
            try {
              var o = u.shared.hiddenCallbacks;
              if (o !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < o.length; u++)
                  ar(o[u], f);
            } catch (z) {
              El(e, e.return, z);
            }
          }
          a && i & 64 && h0(n), du(n, n.return);
          break;
        case 27:
          g0(n);
        case 26:
        case 5:
          la(
            u,
            n,
            a
          ), a && e === null && i & 4 && d0(n), du(n, n.return);
          break;
        case 12:
          la(
            u,
            n,
            a
          );
          break;
        case 31:
          la(
            u,
            n,
            a
          ), a && i & 4 && A0(u, n);
          break;
        case 13:
          la(
            u,
            n,
            a
          ), a && i & 4 && T0(u, n);
          break;
        case 22:
          n.memoizedState === null && la(
            u,
            n,
            a
          ), du(n, n.return);
          break;
        case 30:
          break;
        default:
          la(
            u,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Gf(l, t) {
    var a = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && tu(a));
  }
  function Xf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && tu(l));
  }
  function Ht(l, t, a, e) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        _0(
          l,
          t,
          a,
          e
        ), t = t.sibling;
  }
  function _0(l, t, a, e) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ht(
          l,
          t,
          a,
          e
        ), u & 2048 && mu(9, t);
        break;
      case 1:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 3:
        Ht(
          l,
          t,
          a,
          e
        ), u & 2048 && (l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && tu(l)));
        break;
      case 12:
        if (u & 2048) {
          Ht(
            l,
            t,
            a,
            e
          ), l = t.stateNode;
          try {
            var n = t.memoizedProps, i = n.id, f = n.onPostCommit;
            typeof f == "function" && f(
              i,
              t.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (o) {
            El(t, t.return, o);
          }
        } else
          Ht(
            l,
            t,
            a,
            e
          );
        break;
      case 31:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 13:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 23:
        break;
      case 22:
        n = t.stateNode, i = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? Ht(
          l,
          t,
          a,
          e
        ) : yu(l, t) : n._visibility & 2 ? Ht(
          l,
          t,
          a,
          e
        ) : (n._visibility |= 2, _e(
          l,
          t,
          a,
          e,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Gf(i, t);
        break;
      case 24:
        Ht(
          l,
          t,
          a,
          e
        ), u & 2048 && Xf(t.alternate, t);
        break;
      default:
        Ht(
          l,
          t,
          a,
          e
        );
    }
  }
  function _e(l, t, a, e, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = a, o = e, z = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          _e(
            n,
            i,
            f,
            o,
            u
          ), mu(8, i);
          break;
        case 23:
          break;
        case 22:
          var U = i.stateNode;
          i.memoizedState !== null ? U._visibility & 2 ? _e(
            n,
            i,
            f,
            o,
            u
          ) : yu(
            n,
            i
          ) : (U._visibility |= 2, _e(
            n,
            i,
            f,
            o,
            u
          )), u && z & 2048 && Gf(
            i.alternate,
            i
          );
          break;
        case 24:
          _e(
            n,
            i,
            f,
            o,
            u
          ), u && z & 2048 && Xf(i.alternate, i);
          break;
        default:
          _e(
            n,
            i,
            f,
            o,
            u
          );
      }
      t = t.sibling;
    }
  }
  function yu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = l, e = t, u = e.flags;
        switch (e.tag) {
          case 22:
            yu(a, e), u & 2048 && Gf(
              e.alternate,
              e
            );
            break;
          case 24:
            yu(a, e), u & 2048 && Xf(e.alternate, e);
            break;
          default:
            yu(a, e);
        }
        t = t.sibling;
      }
  }
  var gu = 8192;
  function Oe(l, t, a) {
    if (l.subtreeFlags & gu)
      for (l = l.child; l !== null; )
        O0(
          l,
          t,
          a
        ), l = l.sibling;
  }
  function O0(l, t, a) {
    switch (l.tag) {
      case 26:
        Oe(
          l,
          t,
          a
        ), l.flags & gu && l.memoizedState !== null && U1(
          a,
          Rt,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        Oe(
          l,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var e = Rt;
        Rt = Zn(l.stateNode.containerInfo), Oe(
          l,
          t,
          a
        ), Rt = e;
        break;
      case 22:
        l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = gu, gu = 16777216, Oe(
          l,
          t,
          a
        ), gu = e) : Oe(
          l,
          t,
          a
        ));
        break;
      default:
        Oe(
          l,
          t,
          a
        );
    }
  }
  function D0(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Su(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          wl = e, x0(
            e,
            l
          );
        }
      D0(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        U0(l), l = l.sibling;
  }
  function U0(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Su(l), l.flags & 2048 && Sa(9, l, l.return);
        break;
      case 3:
        Su(l);
        break;
      case 12:
        Su(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Un(l)) : Su(l);
        break;
      default:
        Su(l);
    }
  }
  function Un(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          wl = e, x0(
            e,
            l
          );
        }
      D0(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, t, t.return), Un(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Un(t));
          break;
        default:
          Un(t);
      }
      l = l.sibling;
    }
  }
  function x0(l, t) {
    for (; wl !== null; ) {
      var a = wl;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var e = a.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          tu(a.memoizedState.cache);
      }
      if (e = a.child, e !== null) e.return = a, wl = e;
      else
        l: for (a = l; wl !== null; ) {
          e = wl;
          var u = e.sibling, n = e.return;
          if (z0(e), e === a) {
            wl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, wl = u;
            break l;
          }
          wl = n;
        }
    }
  }
  var Lh = {
    getCacheForType: function(l) {
      var t = Fl(Gl), a = t.data.get(l);
      return a === void 0 && (a = l(), t.data.set(l, a)), a;
    },
    cacheSignal: function() {
      return Fl(Gl).controller.signal;
    }
  }, Kh = typeof WeakMap == "function" ? WeakMap : Map, bl = 0, _l = null, cl = null, rl = 0, zl = 0, gt = null, ba = !1, De = !1, Qf = !1, ta = 0, jl = 0, za = 0, Fa = 0, Zf = 0, St = 0, Ue = 0, bu = null, ct = null, Vf = !1, xn = 0, C0 = 0, Cn = 1 / 0, Nn = null, Ea = null, Ll = 0, Aa = null, xe = null, aa = 0, Lf = 0, Kf = null, N0 = null, zu = 0, wf = null;
  function bt() {
    return (bl & 2) !== 0 && rl !== 0 ? rl & -rl : d.T !== null ? If() : Wc();
  }
  function R0() {
    if (St === 0)
      if ((rl & 536870912) === 0 || hl) {
        var l = Gu;
        Gu <<= 1, (Gu & 3932160) === 0 && (Gu = 262144), St = l;
      } else St = 536870912;
    return l = dt.current, l !== null && (l.flags |= 32), St;
  }
  function st(l, t, a) {
    (l === _l && (zl === 2 || zl === 9) || l.cancelPendingCommit !== null) && (Ce(l, 0), Ta(
      l,
      rl,
      St,
      !1
    )), Qe(l, a), ((bl & 2) === 0 || l !== _l) && (l === _l && ((bl & 2) === 0 && (Fa |= a), jl === 4 && Ta(
      l,
      rl,
      St,
      !1
    )), Yt(l));
  }
  function H0(l, t, a) {
    if ((bl & 6) !== 0) throw Error(c(327));
    var e = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || Xe(l, t), u = e ? Wh(l, t) : Wf(l, t, !0), n = e;
    do {
      if (u === 0) {
        De && !e && Ta(l, t, 0, !1);
        break;
      } else {
        if (a = l.current.alternate, n && !wh(a)) {
          u = Wf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var f = l;
              u = bu;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (Ce(f, i).flags |= 256), i = Wf(
                f,
                i,
                !1
              ), i !== 2) {
                if (Qf && !o) {
                  f.errorRecoveryDisabledLanes |= n, Fa |= n, u = 4;
                  break l;
                }
                n = ct, ct = u, n !== null && (ct === null ? ct = n : ct.push.apply(
                  ct,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ce(l, 0), Ta(l, t, 0, !0);
          break;
        }
        l: {
          switch (e = l, n = u, n) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ta(
                e,
                t,
                St,
                !ba
              );
              break l;
            case 2:
              ct = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (u = xn + 300 - rt(), 10 < u)) {
            if (Ta(
              e,
              t,
              St,
              !ba
            ), Qu(e, 0, !0) !== 0) break l;
            aa = t, e.timeoutHandle = oo(
              j0.bind(
                null,
                e,
                a,
                ct,
                Nn,
                Vf,
                t,
                St,
                Fa,
                Ue,
                ba,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          j0(
            e,
            a,
            ct,
            Nn,
            Vf,
            t,
            St,
            Fa,
            Ue,
            ba,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Yt(l);
  }
  function j0(l, t, a, e, u, n, i, f, o, z, U, R, T, M) {
    if (l.timeoutHandle = -1, R = t.subtreeFlags, R & 8192 || (R & 16785408) === 16785408) {
      R = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Qt
      }, O0(
        t,
        n,
        R
      );
      var V = (n & 62914560) === n ? xn - rt() : (n & 4194048) === n ? C0 - rt() : 0;
      if (V = x1(
        R,
        V
      ), V !== null) {
        aa = n, l.cancelPendingCommit = V(
          V0.bind(
            null,
            l,
            t,
            n,
            a,
            e,
            u,
            i,
            f,
            o,
            U,
            R,
            null,
            T,
            M
          )
        ), Ta(l, n, i, !z);
        return;
      }
    }
    V0(
      l,
      t,
      n,
      a,
      e,
      u,
      i,
      f,
      o
    );
  }
  function wh(l) {
    for (var t = l; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var e = 0; e < a.length; e++) {
          var u = a[e], n = u.getSnapshot;
          u = u.value;
          try {
            if (!ht(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ta(l, t, a, e) {
    t &= ~Zf, t &= ~Fa, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - vt(u), i = 1 << n;
      e[n] = -1, u &= ~i;
    }
    a !== 0 && Kc(l, a, t);
  }
  function Rn() {
    return (bl & 6) === 0 ? (Eu(0), !1) : !0;
  }
  function Jf() {
    if (cl !== null) {
      if (zl === 0)
        var l = cl.return;
      else
        l = cl, Kt = Qa = null, sf(l), Ee = null, eu = 0, l = cl;
      for (; l !== null; )
        v0(l.alternate, l), l = l.return;
      cl = null;
    }
  }
  function Ce(l, t) {
    var a = l.timeoutHandle;
    a !== -1 && (l.timeoutHandle = -1, v1(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), aa = 0, Jf(), _l = l, cl = a = Vt(l.current, null), rl = t, zl = 0, gt = null, ba = !1, De = Xe(l, t), Qf = !1, Ue = St = Zf = Fa = za = jl = 0, ct = bu = null, Vf = !1, (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var u = 31 - vt(e), n = 1 << u;
        t |= l[u], e &= ~n;
      }
    return ta = t, Pu(), a;
  }
  function B0(l, t) {
    al = null, d.H = ou, t === ze || t === cn ? (t = Is(), zl = 3) : t === Fi ? (t = Is(), zl = 4) : zl = t === Mf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, cl === null && (jl = 1, An(
      l,
      pt(t, l.current)
    ));
  }
  function q0() {
    var l = dt.current;
    return l === null ? !0 : (rl & 4194048) === rl ? Dt === null : (rl & 62914560) === rl || (rl & 536870912) !== 0 ? l === Dt : !1;
  }
  function Y0() {
    var l = d.H;
    return d.H = ou, l === null ? ou : l;
  }
  function G0() {
    var l = d.A;
    return d.A = Lh, l;
  }
  function Hn() {
    jl = 4, ba || (rl & 4194048) !== rl && dt.current !== null || (De = !0), (za & 134217727) === 0 && (Fa & 134217727) === 0 || _l === null || Ta(
      _l,
      rl,
      St,
      !1
    );
  }
  function Wf(l, t, a) {
    var e = bl;
    bl |= 2;
    var u = Y0(), n = G0();
    (_l !== l || rl !== t) && (Nn = null, Ce(l, t)), t = !1;
    var i = jl;
    l: do
      try {
        if (zl !== 0 && cl !== null) {
          var f = cl, o = gt;
          switch (zl) {
            case 8:
              Jf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              dt.current === null && (t = !0);
              var z = zl;
              if (zl = 0, gt = null, Ne(l, f, o, z), a && De) {
                i = 0;
                break l;
              }
              break;
            default:
              z = zl, zl = 0, gt = null, Ne(l, f, o, z);
          }
        }
        Jh(), i = jl;
        break;
      } catch (U) {
        B0(l, U);
      }
    while (!0);
    return t && l.shellSuspendCounter++, Kt = Qa = null, bl = e, d.H = u, d.A = n, cl === null && (_l = null, rl = 0, Pu()), i;
  }
  function Jh() {
    for (; cl !== null; ) X0(cl);
  }
  function Wh(l, t) {
    var a = bl;
    bl |= 2;
    var e = Y0(), u = G0();
    _l !== l || rl !== t ? (Nn = null, Cn = rt() + 500, Ce(l, t)) : De = Xe(
      l,
      t
    );
    l: do
      try {
        if (zl !== 0 && cl !== null) {
          t = cl;
          var n = gt;
          t: switch (zl) {
            case 1:
              zl = 0, gt = null, Ne(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Fs(n)) {
                zl = 0, gt = null, Q0(t);
                break;
              }
              t = function() {
                zl !== 2 && zl !== 9 || _l !== l || (zl = 7), Yt(l);
              }, n.then(t, t);
              break l;
            case 3:
              zl = 7;
              break l;
            case 4:
              zl = 5;
              break l;
            case 7:
              Fs(n) ? (zl = 0, gt = null, Q0(t)) : (zl = 0, gt = null, Ne(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (cl.tag) {
                case 26:
                  i = cl.memoizedState;
                case 5:
                case 27:
                  var f = cl;
                  if (i ? Oo(i) : f.stateNode.complete) {
                    zl = 0, gt = null;
                    var o = f.sibling;
                    if (o !== null) cl = o;
                    else {
                      var z = f.return;
                      z !== null ? (cl = z, jn(z)) : cl = null;
                    }
                    break t;
                  }
              }
              zl = 0, gt = null, Ne(l, t, n, 5);
              break;
            case 6:
              zl = 0, gt = null, Ne(l, t, n, 6);
              break;
            case 8:
              Jf(), jl = 6;
              break l;
            default:
              throw Error(c(462));
          }
        }
        $h();
        break;
      } catch (U) {
        B0(l, U);
      }
    while (!0);
    return Kt = Qa = null, d.H = e, d.A = u, bl = a, cl !== null ? 0 : (_l = null, rl = 0, Pu(), jl);
  }
  function $h() {
    for (; cl !== null && !Sv(); )
      X0(cl);
  }
  function X0(l) {
    var t = r0(l.alternate, l, ta);
    l.memoizedProps = l.pendingProps, t === null ? jn(l) : cl = t;
  }
  function Q0(l) {
    var t = l, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = u0(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          rl
        );
        break;
      case 11:
        t = u0(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          rl
        );
        break;
      case 5:
        sf(t);
      default:
        v0(a, t), t = cl = Gs(t, ta), t = r0(a, t, ta);
    }
    l.memoizedProps = l.pendingProps, t === null ? jn(l) : cl = t;
  }
  function Ne(l, t, a, e) {
    Kt = Qa = null, sf(t), Ee = null, eu = 0;
    var u = t.return;
    try {
      if (qh(
        l,
        u,
        t,
        a,
        rl
      )) {
        jl = 1, An(
          l,
          pt(a, l.current)
        ), cl = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw cl = u, n;
      jl = 1, An(
        l,
        pt(a, l.current)
      ), cl = null;
      return;
    }
    t.flags & 32768 ? (hl || e === 1 ? l = !0 : De || (rl & 536870912) !== 0 ? l = !1 : (ba = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = dt.current, e !== null && e.tag === 13 && (e.flags |= 16384))), Z0(t, l)) : jn(t);
  }
  function jn(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Z0(
          t,
          ba
        );
        return;
      }
      l = t.return;
      var a = Xh(
        t.alternate,
        t,
        ta
      );
      if (a !== null) {
        cl = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        cl = t;
        return;
      }
      cl = t = l;
    } while (t !== null);
    jl === 0 && (jl = 5);
  }
  function Z0(l, t) {
    do {
      var a = Qh(l.alternate, l);
      if (a !== null) {
        a.flags &= 32767, cl = a;
        return;
      }
      if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
        cl = l;
        return;
      }
      cl = l = a;
    } while (l !== null);
    jl = 6, cl = null;
  }
  function V0(l, t, a, e, u, n, i, f, o) {
    l.cancelPendingCommit = null;
    do
      Bn();
    while (Ll !== 0);
    if ((bl & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === l.current) throw Error(c(177));
      if (n = t.lanes | t.childLanes, n |= ji, Dv(
        l,
        a,
        n,
        i,
        f,
        o
      ), l === _l && (cl = _l = null, rl = 0), xe = t, Aa = l, aa = a, Lf = n, Kf = u, N0 = e, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Ph(qu, function() {
        return W0(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
        e = d.T, d.T = null, u = D.p, D.p = 2, i = bl, bl |= 4;
        try {
          Zh(l, t, a);
        } finally {
          bl = i, D.p = u, d.T = e;
        }
      }
      Ll = 1, L0(), K0(), w0();
    }
  }
  function L0() {
    if (Ll === 1) {
      Ll = 0;
      var l = Aa, t = xe, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = d.T, d.T = null;
        var e = D.p;
        D.p = 2;
        var u = bl;
        bl |= 4;
        try {
          p0(t, l);
          var n = ic, i = xs(l.containerInfo), f = n.focusedElem, o = n.selectionRange;
          if (i !== f && f && f.ownerDocument && Us(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && xi(f)) {
              var z = o.start, U = o.end;
              if (U === void 0 && (U = z), "selectionStart" in f)
                f.selectionStart = z, f.selectionEnd = Math.min(
                  U,
                  f.value.length
                );
              else {
                var R = f.ownerDocument || document, T = R && R.defaultView || window;
                if (T.getSelection) {
                  var M = T.getSelection(), V = f.textContent.length, k = Math.min(o.start, V), Ml = o.end === void 0 ? k : Math.min(o.end, V);
                  !M.extend && k > Ml && (i = Ml, Ml = k, k = i);
                  var y = Ds(
                    f,
                    k
                  ), m = Ds(
                    f,
                    Ml
                  );
                  if (y && m && (M.rangeCount !== 1 || M.anchorNode !== y.node || M.anchorOffset !== y.offset || M.focusNode !== m.node || M.focusOffset !== m.offset)) {
                    var b = R.createRange();
                    b.setStart(y.node, y.offset), M.removeAllRanges(), k > Ml ? (M.addRange(b), M.extend(m.node, m.offset)) : (b.setEnd(m.node, m.offset), M.addRange(b));
                  }
                }
              }
            }
            for (R = [], M = f; M = M.parentNode; )
              M.nodeType === 1 && R.push({
                element: M,
                left: M.scrollLeft,
                top: M.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < R.length; f++) {
              var N = R[f];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          Wn = !!nc, ic = nc = null;
        } finally {
          bl = u, D.p = e, d.T = a;
        }
      }
      l.current = t, Ll = 2;
    }
  }
  function K0() {
    if (Ll === 2) {
      Ll = 0;
      var l = Aa, t = xe, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = d.T, d.T = null;
        var e = D.p;
        D.p = 2;
        var u = bl;
        bl |= 4;
        try {
          b0(l, t.alternate, t);
        } finally {
          bl = u, D.p = e, d.T = a;
        }
      }
      Ll = 3;
    }
  }
  function w0() {
    if (Ll === 4 || Ll === 3) {
      Ll = 0, bv();
      var l = Aa, t = xe, a = aa, e = N0;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ll = 5 : (Ll = 0, xe = Aa = null, J0(l, l.pendingLanes));
      var u = l.pendingLanes;
      if (u === 0 && (Ea = null), oi(a), t = t.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            Ge,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        t = d.T, u = D.p, D.p = 2, d.T = null;
        try {
          for (var n = l.onRecoverableError, i = 0; i < e.length; i++) {
            var f = e[i];
            n(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          d.T = t, D.p = u;
        }
      }
      (aa & 3) !== 0 && Bn(), Yt(l), u = l.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? l === wf ? zu++ : (zu = 0, wf = l) : zu = 0, Eu(0);
    }
  }
  function J0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, tu(t)));
  }
  function Bn() {
    return L0(), K0(), w0(), W0();
  }
  function W0() {
    if (Ll !== 5) return !1;
    var l = Aa, t = Lf;
    Lf = 0;
    var a = oi(aa), e = d.T, u = D.p;
    try {
      D.p = 32 > a ? 32 : a, d.T = null, a = Kf, Kf = null;
      var n = Aa, i = aa;
      if (Ll = 0, xe = Aa = null, aa = 0, (bl & 6) !== 0) throw Error(c(331));
      var f = bl;
      if (bl |= 4, U0(n.current), _0(
        n,
        n.current,
        i,
        a
      ), bl = f, Eu(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(Ge, n);
        } catch {
        }
      return !0;
    } finally {
      D.p = u, d.T = e, J0(l, t);
    }
  }
  function $0(l, t, a) {
    t = pt(a, t), t = pf(l.stateNode, t, 2), l = da(l, t, 2), l !== null && (Qe(l, 2), Yt(l));
  }
  function El(l, t, a) {
    if (l.tag === 3)
      $0(l, l, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          $0(
            t,
            l,
            a
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (Ea === null || !Ea.has(e))) {
            l = pt(a, l), a = Fr(2), e = da(t, a, 2), e !== null && (kr(
              a,
              e,
              t,
              l
            ), Qe(e, 2), Yt(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function $f(l, t, a) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new Kh();
      var u = /* @__PURE__ */ new Set();
      e.set(t, u);
    } else
      u = e.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), e.set(t, u));
    u.has(a) || (Qf = !0, u.add(a), l = Fh.bind(null, l, t, a), t.then(l, l));
  }
  function Fh(l, t, a) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, _l === l && (rl & a) === a && (jl === 4 || jl === 3 && (rl & 62914560) === rl && 300 > rt() - xn ? (bl & 2) === 0 && Ce(l, 0) : Zf |= a, Ue === rl && (Ue = 0)), Yt(l);
  }
  function F0(l, t) {
    t === 0 && (t = Lc()), l = Ya(l, t), l !== null && (Qe(l, t), Yt(l));
  }
  function kh(l) {
    var t = l.memoizedState, a = 0;
    t !== null && (a = t.retryLane), F0(l, a);
  }
  function Ih(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var e = l.stateNode, u = l.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        e = l.stateNode;
        break;
      case 22:
        e = l.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    e !== null && e.delete(t), F0(l, a);
  }
  function Ph(l, t) {
    return fi(l, t);
  }
  var qn = null, Re = null, Ff = !1, Yn = !1, kf = !1, pa = 0;
  function Yt(l) {
    l !== Re && l.next === null && (Re === null ? qn = Re = l : Re = Re.next = l), Yn = !0, Ff || (Ff = !0, t1());
  }
  function Eu(l, t) {
    if (!kf && Yn) {
      kf = !0;
      do
        for (var a = !1, e = qn; e !== null; ) {
          if (l !== 0) {
            var u = e.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = e.suspendedLanes, f = e.pingedLanes;
              n = (1 << 31 - vt(42 | l) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, lo(e, n));
          } else
            n = rl, n = Qu(
              e,
              e === _l ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || Xe(e, n) || (a = !0, lo(e, n));
          e = e.next;
        }
      while (a);
      kf = !1;
    }
  }
  function l1() {
    k0();
  }
  function k0() {
    Yn = Ff = !1;
    var l = 0;
    pa !== 0 && o1() && (l = pa);
    for (var t = rt(), a = null, e = qn; e !== null; ) {
      var u = e.next, n = I0(e, t);
      n === 0 ? (e.next = null, a === null ? qn = u : a.next = u, u === null && (Re = a)) : (a = e, (l !== 0 || (n & 3) !== 0) && (Yn = !0)), e = u;
    }
    Ll !== 0 && Ll !== 5 || Eu(l), pa !== 0 && (pa = 0);
  }
  function I0(l, t) {
    for (var a = l.suspendedLanes, e = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - vt(n), f = 1 << i, o = u[i];
      o === -1 ? ((f & a) === 0 || (f & e) !== 0) && (u[i] = Ov(f, t)) : o <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = _l, a = rl, a = Qu(
      l,
      l === t ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, a === 0 || l === t && (zl === 2 || zl === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && ci(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((a & 3) === 0 || Xe(l, a)) {
      if (t = a & -a, t === l.callbackPriority) return t;
      switch (e !== null && ci(e), oi(a)) {
        case 2:
        case 8:
          a = Zc;
          break;
        case 32:
          a = qu;
          break;
        case 268435456:
          a = Vc;
          break;
        default:
          a = qu;
      }
      return e = P0.bind(null, l), a = fi(a, e), l.callbackPriority = t, l.callbackNode = a, t;
    }
    return e !== null && e !== null && ci(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function P0(l, t) {
    if (Ll !== 0 && Ll !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var a = l.callbackNode;
    if (Bn() && l.callbackNode !== a)
      return null;
    var e = rl;
    return e = Qu(
      l,
      l === _l ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (H0(l, e, t), I0(l, rt()), l.callbackNode != null && l.callbackNode === a ? P0.bind(null, l) : null);
  }
  function lo(l, t) {
    if (Bn()) return null;
    H0(l, t, !0);
  }
  function t1() {
    h1(function() {
      (bl & 6) !== 0 ? fi(
        Qc,
        l1
      ) : k0();
    });
  }
  function If() {
    if (pa === 0) {
      var l = Se;
      l === 0 && (l = Yu, Yu <<= 1, (Yu & 261888) === 0 && (Yu = 256)), pa = l;
    }
    return pa;
  }
  function to(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Ku("" + l);
  }
  function ao(l, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, l.id && a.setAttribute("form", l.id), t.parentNode.insertBefore(a, t), l = new FormData(l), a.parentNode.removeChild(a), l;
  }
  function a1(l, t, a, e, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var n = to(
        (u[et] || null).action
      ), i = e.submitter;
      i && (t = (t = i[et] || null) ? to(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new $u(
        "action",
        "action",
        null,
        e,
        u
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (pa !== 0) {
                  var o = i ? ao(u, i) : new FormData(u);
                  Sf(
                    a,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), o = i ? ao(u, i) : new FormData(u), Sf(
                  a,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Pf = 0; Pf < Hi.length; Pf++) {
    var lc = Hi[Pf], e1 = lc.toLowerCase(), u1 = lc[0].toUpperCase() + lc.slice(1);
    Nt(
      e1,
      "on" + u1
    );
  }
  Nt(Rs, "onAnimationEnd"), Nt(Hs, "onAnimationIteration"), Nt(js, "onAnimationStart"), Nt("dblclick", "onDoubleClick"), Nt("focusin", "onFocus"), Nt("focusout", "onBlur"), Nt(zh, "onTransitionRun"), Nt(Eh, "onTransitionStart"), Nt(Ah, "onTransitionCancel"), Nt(Bs, "onTransitionEnd"), ue("onMouseEnter", ["mouseout", "mouseover"]), ue("onMouseLeave", ["mouseout", "mouseover"]), ue("onPointerEnter", ["pointerout", "pointerover"]), ue("onPointerLeave", ["pointerout", "pointerover"]), Ha(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ha(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ha("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ha(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ha(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ha(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Au = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), n1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Au)
  );
  function eo(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var e = l[a], u = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = e.length - 1; 0 <= i; i--) {
            var f = e[i], o = f.instance, z = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = z;
            try {
              n(u);
            } catch (U) {
              Iu(U);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (f = e[i], o = f.instance, z = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = z;
            try {
              n(u);
            } catch (U) {
              Iu(U);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function sl(l, t) {
    var a = t[vi];
    a === void 0 && (a = t[vi] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    a.has(e) || (uo(t, l, 2, !1), a.add(e));
  }
  function tc(l, t, a) {
    var e = 0;
    t && (e |= 4), uo(
      a,
      l,
      e,
      t
    );
  }
  var Gn = "_reactListening" + Math.random().toString(36).slice(2);
  function ac(l) {
    if (!l[Gn]) {
      l[Gn] = !0, kc.forEach(function(a) {
        a !== "selectionchange" && (n1.has(a) || tc(a, !1, l), tc(a, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Gn] || (t[Gn] = !0, tc("selectionchange", !1, t));
    }
  }
  function uo(l, t, a, e) {
    switch (Ho(t)) {
      case 2:
        var u = R1;
        break;
      case 8:
        u = H1;
        break;
      default:
        u = gc;
    }
    a = u.bind(
      null,
      t,
      a,
      l
    ), u = void 0, !Ei || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), e ? u !== void 0 ? l.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, a, !0) : u !== void 0 ? l.addEventListener(t, a, {
      passive: u
    }) : l.addEventListener(t, a, !1);
  }
  function ec(l, t, a, e, u) {
    var n = e;
    if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
      l: for (; ; ) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var f = e.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4)
            for (i = e.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = te(f), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              e = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        e = e.return;
      }
    ss(function() {
      var z = n, U = bi(a), R = [];
      l: {
        var T = qs.get(l);
        if (T !== void 0) {
          var M = $u, V = l;
          switch (l) {
            case "keypress":
              if (Ju(a) === 0) break l;
            case "keydown":
            case "keyup":
              M = Iv;
              break;
            case "focusin":
              V = "focus", M = Mi;
              break;
            case "focusout":
              V = "blur", M = Mi;
              break;
            case "beforeblur":
            case "afterblur":
              M = Mi;
              break;
            case "click":
              if (a.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = vs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = Xv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = th;
              break;
            case Rs:
            case Hs:
            case js:
              M = Vv;
              break;
            case Bs:
              M = eh;
              break;
            case "scroll":
            case "scrollend":
              M = Yv;
              break;
            case "wheel":
              M = nh;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = Kv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = ms;
              break;
            case "toggle":
            case "beforetoggle":
              M = fh;
          }
          var k = (t & 4) !== 0, Ml = !k && (l === "scroll" || l === "scrollend"), y = k ? T !== null ? T + "Capture" : null : T;
          k = [];
          for (var m = z, b; m !== null; ) {
            var N = m;
            if (b = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || b === null || y === null || (N = Le(m, y), N != null && k.push(
              Tu(m, N, b)
            )), Ml) break;
            m = m.return;
          }
          0 < k.length && (T = new M(
            T,
            V,
            null,
            a,
            U
          ), R.push({ event: T, listeners: k }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (T = l === "mouseover" || l === "pointerover", M = l === "mouseout" || l === "pointerout", T && a !== Si && (V = a.relatedTarget || a.fromElement) && (te(V) || V[le]))
            break l;
          if ((M || T) && (T = U.window === U ? U : (T = U.ownerDocument) ? T.defaultView || T.parentWindow : window, M ? (V = a.relatedTarget || a.toElement, M = z, V = V ? te(V) : null, V !== null && (Ml = E(V), k = V.tag, V !== Ml || k !== 5 && k !== 27 && k !== 6) && (V = null)) : (M = null, V = z), M !== V)) {
            if (k = vs, N = "onMouseLeave", y = "onMouseEnter", m = "mouse", (l === "pointerout" || l === "pointerover") && (k = ms, N = "onPointerLeave", y = "onPointerEnter", m = "pointer"), Ml = M == null ? T : Ve(M), b = V == null ? T : Ve(V), T = new k(
              N,
              m + "leave",
              M,
              a,
              U
            ), T.target = Ml, T.relatedTarget = b, N = null, te(U) === z && (k = new k(
              y,
              m + "enter",
              V,
              a,
              U
            ), k.target = b, k.relatedTarget = Ml, N = k), Ml = N, M && V)
              t: {
                for (k = i1, y = M, m = V, b = 0, N = y; N; N = k(N))
                  b++;
                N = 0;
                for (var W = m; W; W = k(W))
                  N++;
                for (; 0 < b - N; )
                  y = k(y), b--;
                for (; 0 < N - b; )
                  m = k(m), N--;
                for (; b--; ) {
                  if (y === m || m !== null && y === m.alternate) {
                    k = y;
                    break t;
                  }
                  y = k(y), m = k(m);
                }
                k = null;
              }
            else k = null;
            M !== null && no(
              R,
              T,
              M,
              k,
              !1
            ), V !== null && Ml !== null && no(
              R,
              Ml,
              V,
              k,
              !0
            );
          }
        }
        l: {
          if (T = z ? Ve(z) : window, M = T.nodeName && T.nodeName.toLowerCase(), M === "select" || M === "input" && T.type === "file")
            var gl = As;
          else if (zs(T))
            if (Ts)
              gl = gh;
            else {
              gl = dh;
              var L = mh;
            }
          else
            M = T.nodeName, !M || M.toLowerCase() !== "input" || T.type !== "checkbox" && T.type !== "radio" ? z && gi(z.elementType) && (gl = As) : gl = yh;
          if (gl && (gl = gl(l, z))) {
            Es(
              R,
              gl,
              a,
              U
            );
            break l;
          }
          L && L(l, T, z), l === "focusout" && z && T.type === "number" && z.memoizedProps.value != null && yi(T, "number", T.value);
        }
        switch (L = z ? Ve(z) : window, l) {
          case "focusin":
            (zs(L) || L.contentEditable === "true") && (re = L, Ci = z, Ie = null);
            break;
          case "focusout":
            Ie = Ci = re = null;
            break;
          case "mousedown":
            Ni = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ni = !1, Cs(R, a, U);
            break;
          case "selectionchange":
            if (bh) break;
          case "keydown":
          case "keyup":
            Cs(R, a, U);
        }
        var el;
        if (Oi)
          l: {
            switch (l) {
              case "compositionstart":
                var ol = "onCompositionStart";
                break l;
              case "compositionend":
                ol = "onCompositionEnd";
                break l;
              case "compositionupdate":
                ol = "onCompositionUpdate";
                break l;
            }
            ol = void 0;
          }
        else
          se ? Ss(l, a) && (ol = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (ol = "onCompositionStart");
        ol && (ds && a.locale !== "ko" && (se || ol !== "onCompositionStart" ? ol === "onCompositionEnd" && se && (el = rs()) : (ca = U, Ai = "value" in ca ? ca.value : ca.textContent, se = !0)), L = Xn(z, ol), 0 < L.length && (ol = new hs(
          ol,
          l,
          null,
          a,
          U
        ), R.push({ event: ol, listeners: L }), el ? ol.data = el : (el = bs(a), el !== null && (ol.data = el)))), (el = sh ? rh(l, a) : oh(l, a)) && (ol = Xn(z, "onBeforeInput"), 0 < ol.length && (L = new hs(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          U
        ), R.push({
          event: L,
          listeners: ol
        }), L.data = el)), a1(
          R,
          l,
          z,
          a,
          U
        );
      }
      eo(R, t);
    });
  }
  function Tu(l, t, a) {
    return {
      instance: l,
      listener: t,
      currentTarget: a
    };
  }
  function Xn(l, t) {
    for (var a = t + "Capture", e = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Le(l, a), u != null && e.unshift(
        Tu(l, u, n)
      ), u = Le(l, t), u != null && e.push(
        Tu(l, u, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function i1(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function no(l, t, a, e, u) {
    for (var n = t._reactName, i = []; a !== null && a !== e; ) {
      var f = a, o = f.alternate, z = f.stateNode;
      if (f = f.tag, o !== null && o === e) break;
      f !== 5 && f !== 26 && f !== 27 || z === null || (o = z, u ? (z = Le(a, n), z != null && i.unshift(
        Tu(a, z, o)
      )) : u || (z = Le(a, n), z != null && i.push(
        Tu(a, z, o)
      ))), a = a.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var f1 = /\r\n?/g, c1 = /\u0000|\uFFFD/g;
  function io(l) {
    return (typeof l == "string" ? l : "" + l).replace(f1, `
`).replace(c1, "");
  }
  function fo(l, t) {
    return t = io(t), io(l) === t;
  }
  function pl(l, t, a, e, u, n) {
    switch (a) {
      case "children":
        typeof e == "string" ? t === "body" || t === "textarea" && e === "" || ie(l, e) : (typeof e == "number" || typeof e == "bigint") && t !== "body" && ie(l, "" + e);
        break;
      case "className":
        Vu(l, "class", e);
        break;
      case "tabIndex":
        Vu(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Vu(l, a, e);
        break;
      case "style":
        fs(l, e, n);
        break;
      case "data":
        if (t !== "object") {
          Vu(l, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = Ku("" + e), l.setAttribute(a, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && pl(l, t, "name", u.name, u, null), pl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), pl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), pl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (pl(l, t, "encType", u.encType, u, null), pl(l, t, "method", u.method, u, null), pl(l, t, "target", u.target, u, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = Ku("" + e), l.setAttribute(a, e);
        break;
      case "onClick":
        e != null && (l.onclick = Qt);
        break;
      case "onScroll":
        e != null && sl("scroll", l);
        break;
      case "onScrollEnd":
        e != null && sl("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(c(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(c(60));
            l.innerHTML = a;
          }
        }
        break;
      case "multiple":
        l.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        l.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        a = Ku("" + e), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "" + e) : l.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        e === !0 ? l.setAttribute(a, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(a) : l.setAttribute(a, e);
        break;
      case "popover":
        sl("beforetoggle", l), sl("toggle", l), Zu(l, "popover", e);
        break;
      case "xlinkActuate":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        Xt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        Xt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        Xt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        Xt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        Zu(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Bv.get(a) || a, Zu(l, a, e));
    }
  }
  function uc(l, t, a, e, u, n) {
    switch (a) {
      case "style":
        fs(l, e, n);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(c(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(c(60));
            l.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof e == "string" ? ie(l, e) : (typeof e == "number" || typeof e == "bigint") && ie(l, "" + e);
        break;
      case "onScroll":
        e != null && sl("scroll", l);
        break;
      case "onScrollEnd":
        e != null && sl("scrollend", l);
        break;
      case "onClick":
        e != null && (l.onclick = Qt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Ic.hasOwnProperty(a))
          l: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), n = l[et] || null, n = n != null ? n[a] : null, typeof n == "function" && l.removeEventListener(t, n, u), typeof e == "function")) {
              typeof n != "function" && n !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(t, e, u);
              break l;
            }
            a in l ? l[a] = e : e === !0 ? l.setAttribute(a, "") : Zu(l, a, e);
          }
    }
  }
  function Il(l, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        sl("error", l), sl("load", l);
        var e = !1, u = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var i = a[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  pl(l, t, n, i, a, null);
              }
          }
        u && pl(l, t, "srcSet", a.srcSet, a, null), e && pl(l, t, "src", a.src, a, null);
        return;
      case "input":
        sl("invalid", l);
        var f = n = i = u = null, o = null, z = null;
        for (e in a)
          if (a.hasOwnProperty(e)) {
            var U = a[e];
            if (U != null)
              switch (e) {
                case "name":
                  u = U;
                  break;
                case "type":
                  i = U;
                  break;
                case "checked":
                  o = U;
                  break;
                case "defaultChecked":
                  z = U;
                  break;
                case "value":
                  n = U;
                  break;
                case "defaultValue":
                  f = U;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (U != null)
                    throw Error(c(137, t));
                  break;
                default:
                  pl(l, t, e, U, a, null);
              }
          }
        es(
          l,
          n,
          f,
          o,
          z,
          i,
          u,
          !1
        );
        return;
      case "select":
        sl("invalid", l), e = i = n = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (f = a[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                e = f;
              default:
                pl(l, t, u, f, a, null);
            }
        t = n, a = i, l.multiple = !!e, t != null ? ne(l, !!e, t, !1) : a != null && ne(l, !!e, a, !0);
        return;
      case "textarea":
        sl("invalid", l), n = u = e = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (f = a[i], f != null))
            switch (i) {
              case "value":
                e = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(c(91));
                break;
              default:
                pl(l, t, i, f, a, null);
            }
        ns(l, e, u, n);
        return;
      case "option":
        for (o in a)
          if (a.hasOwnProperty(o) && (e = a[o], e != null))
            switch (o) {
              case "selected":
                l.selected = e && typeof e != "function" && typeof e != "symbol";
                break;
              default:
                pl(l, t, o, e, a, null);
            }
        return;
      case "dialog":
        sl("beforetoggle", l), sl("toggle", l), sl("cancel", l), sl("close", l);
        break;
      case "iframe":
      case "object":
        sl("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Au.length; e++)
          sl(Au[e], l);
        break;
      case "image":
        sl("error", l), sl("load", l);
        break;
      case "details":
        sl("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        sl("error", l), sl("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (z in a)
          if (a.hasOwnProperty(z) && (e = a[z], e != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                pl(l, t, z, e, a, null);
            }
        return;
      default:
        if (gi(t)) {
          for (U in a)
            a.hasOwnProperty(U) && (e = a[U], e !== void 0 && uc(
              l,
              t,
              U,
              e,
              a,
              void 0
            ));
          return;
        }
    }
    for (f in a)
      a.hasOwnProperty(f) && (e = a[f], e != null && pl(l, t, f, e, a, null));
  }
  function s1(l, t, a, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, f = null, o = null, z = null, U = null;
        for (M in a) {
          var R = a[M];
          if (a.hasOwnProperty(M) && R != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = R;
              default:
                e.hasOwnProperty(M) || pl(l, t, M, null, e, R);
            }
        }
        for (var T in e) {
          var M = e[T];
          if (R = a[T], e.hasOwnProperty(T) && (M != null || R != null))
            switch (T) {
              case "type":
                n = M;
                break;
              case "name":
                u = M;
                break;
              case "checked":
                z = M;
                break;
              case "defaultChecked":
                U = M;
                break;
              case "value":
                i = M;
                break;
              case "defaultValue":
                f = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                M !== R && pl(
                  l,
                  t,
                  T,
                  M,
                  e,
                  R
                );
            }
        }
        di(
          l,
          i,
          f,
          o,
          z,
          U,
          n,
          u
        );
        return;
      case "select":
        M = i = f = T = null;
        for (n in a)
          if (o = a[n], a.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                M = o;
              default:
                e.hasOwnProperty(n) || pl(
                  l,
                  t,
                  n,
                  null,
                  e,
                  o
                );
            }
        for (u in e)
          if (n = e[u], o = a[u], e.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                T = n;
                break;
              case "defaultValue":
                f = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== o && pl(
                  l,
                  t,
                  u,
                  n,
                  e,
                  o
                );
            }
        t = f, a = i, e = M, T != null ? ne(l, !!a, T, !1) : !!e != !!a && (t != null ? ne(l, !!a, t, !0) : ne(l, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        M = T = null;
        for (f in a)
          if (u = a[f], a.hasOwnProperty(f) && u != null && !e.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                pl(l, t, f, null, e, u);
            }
        for (i in e)
          if (u = e[i], n = a[i], e.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                T = u;
                break;
              case "defaultValue":
                M = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(c(91));
                break;
              default:
                u !== n && pl(l, t, i, u, e, n);
            }
        us(l, T, M);
        return;
      case "option":
        for (var V in a)
          if (T = a[V], a.hasOwnProperty(V) && T != null && !e.hasOwnProperty(V))
            switch (V) {
              case "selected":
                l.selected = !1;
                break;
              default:
                pl(
                  l,
                  t,
                  V,
                  null,
                  e,
                  T
                );
            }
        for (o in e)
          if (T = e[o], M = a[o], e.hasOwnProperty(o) && T !== M && (T != null || M != null))
            switch (o) {
              case "selected":
                l.selected = T && typeof T != "function" && typeof T != "symbol";
                break;
              default:
                pl(
                  l,
                  t,
                  o,
                  T,
                  e,
                  M
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var k in a)
          T = a[k], a.hasOwnProperty(k) && T != null && !e.hasOwnProperty(k) && pl(l, t, k, null, e, T);
        for (z in e)
          if (T = e[z], M = a[z], e.hasOwnProperty(z) && T !== M && (T != null || M != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(c(137, t));
                break;
              default:
                pl(
                  l,
                  t,
                  z,
                  T,
                  e,
                  M
                );
            }
        return;
      default:
        if (gi(t)) {
          for (var Ml in a)
            T = a[Ml], a.hasOwnProperty(Ml) && T !== void 0 && !e.hasOwnProperty(Ml) && uc(
              l,
              t,
              Ml,
              void 0,
              e,
              T
            );
          for (U in e)
            T = e[U], M = a[U], !e.hasOwnProperty(U) || T === M || T === void 0 && M === void 0 || uc(
              l,
              t,
              U,
              T,
              e,
              M
            );
          return;
        }
    }
    for (var y in a)
      T = a[y], a.hasOwnProperty(y) && T != null && !e.hasOwnProperty(y) && pl(l, t, y, null, e, T);
    for (R in e)
      T = e[R], M = a[R], !e.hasOwnProperty(R) || T === M || T == null && M == null || pl(l, t, R, T, e, M);
  }
  function co(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function r1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), e = 0; e < a.length; e++) {
        var u = a[e], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && co(i)) {
          for (i = 0, f = u.responseEnd, e += 1; e < a.length; e++) {
            var o = a[e], z = o.startTime;
            if (z > f) break;
            var U = o.transferSize, R = o.initiatorType;
            U && co(R) && (o = o.responseEnd, i += U * (o < f ? 1 : (f - z) / (o - z)));
          }
          if (--e, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var nc = null, ic = null;
  function Qn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function so(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ro(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function fc(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var cc = null;
  function o1() {
    var l = window.event;
    return l && l.type === "popstate" ? l === cc ? !1 : (cc = l, !0) : (cc = null, !1);
  }
  var oo = typeof setTimeout == "function" ? setTimeout : void 0, v1 = typeof clearTimeout == "function" ? clearTimeout : void 0, vo = typeof Promise == "function" ? Promise : void 0, h1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof vo < "u" ? function(l) {
    return vo.resolve(null).then(l).catch(m1);
  } : oo;
  function m1(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ma(l) {
    return l === "head";
  }
  function ho(l, t) {
    var a = t, e = 0;
    do {
      var u = a.nextSibling;
      if (l.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (e === 0) {
            l.removeChild(u), qe(t);
            return;
          }
          e--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          e++;
        else if (a === "html")
          pu(l.ownerDocument.documentElement);
        else if (a === "head") {
          a = l.ownerDocument.head, pu(a);
          for (var n = a.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[Ze] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = i;
          }
        } else
          a === "body" && pu(l.ownerDocument.body);
      a = u;
    } while (a);
    qe(t);
  }
  function mo(l, t) {
    var a = l;
    l = 0;
    do {
      var e = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), e && e.nodeType === 8)
        if (a = e.data, a === "/$") {
          if (l === 0) break;
          l--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
      a = e;
    } while (a);
  }
  function sc(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          sc(a), hi(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(a);
    }
  }
  function d1(l, t, a, e) {
    for (; l.nodeType === 1; ) {
      var u = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[Ze])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ut(l.nextSibling), l === null) break;
    }
    return null;
  }
  function y1(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function yo(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function rc(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function oc(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function g1(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var e = function() {
        t(), a.removeEventListener("DOMContentLoaded", e);
      };
      a.addEventListener("DOMContentLoaded", e), l._reactRetry = e;
    }
  }
  function Ut(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var vc = null;
  function go(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return Ut(l.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function So(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return l;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function bo(l, t, a) {
    switch (t = Qn(a), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(c(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(c(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(c(454));
        return l;
      default:
        throw Error(c(451));
    }
  }
  function pu(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hi(l);
  }
  var xt = /* @__PURE__ */ new Map(), zo = /* @__PURE__ */ new Set();
  function Zn(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ea = D.d;
  D.d = {
    f: S1,
    r: b1,
    D: z1,
    C: E1,
    L: A1,
    m: T1,
    X: M1,
    S: p1,
    M: _1
  };
  function S1() {
    var l = ea.f(), t = Rn();
    return l || t;
  }
  function b1(l) {
    var t = ae(l);
    t !== null && t.tag === 5 && t.type === "form" ? Br(t) : ea.r(l);
  }
  var He = typeof document > "u" ? null : document;
  function Eo(l, t, a) {
    var e = He;
    if (e && typeof t == "string" && t) {
      var u = At(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), zo.has(u) || (zo.add(u), l = { rel: l, crossOrigin: a, href: t }, e.querySelector(u) === null && (t = e.createElement("link"), Il(t, "link", l), Kl(t), e.head.appendChild(t)));
    }
  }
  function z1(l) {
    ea.D(l), Eo("dns-prefetch", l, null);
  }
  function E1(l, t) {
    ea.C(l, t), Eo("preconnect", l, t);
  }
  function A1(l, t, a) {
    ea.L(l, t, a);
    var e = He;
    if (e && l && t) {
      var u = 'link[rel="preload"][as="' + At(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + At(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + At(
        a.imageSizes
      ) + '"]')) : u += '[href="' + At(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = je(l);
          break;
        case "script":
          n = Be(l);
      }
      xt.has(n) || (l = O(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : l,
          as: t
        },
        a
      ), xt.set(n, l), e.querySelector(u) !== null || t === "style" && e.querySelector(Mu(n)) || t === "script" && e.querySelector(_u(n)) || (t = e.createElement("link"), Il(t, "link", l), Kl(t), e.head.appendChild(t)));
    }
  }
  function T1(l, t) {
    ea.m(l, t);
    var a = He;
    if (a && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + At(e) + '"][href="' + At(l) + '"]', n = u;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Be(l);
      }
      if (!xt.has(n) && (l = O({ rel: "modulepreload", href: l }, t), xt.set(n, l), a.querySelector(u) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(_u(n)))
              return;
        }
        e = a.createElement("link"), Il(e, "link", l), Kl(e), a.head.appendChild(e);
      }
    }
  }
  function p1(l, t, a) {
    ea.S(l, t, a);
    var e = He;
    if (e && l) {
      var u = ee(e).hoistableStyles, n = je(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = e.querySelector(
          Mu(n)
        ))
          f.loading = 5;
        else {
          l = O(
            { rel: "stylesheet", href: l, "data-precedence": t },
            a
          ), (a = xt.get(n)) && hc(l, a);
          var o = i = e.createElement("link");
          Kl(o), Il(o, "link", l), o._p = new Promise(function(z, U) {
            o.onload = z, o.onerror = U;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Vn(i, t, e);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, u.set(n, i);
      }
    }
  }
  function M1(l, t) {
    ea.X(l, t);
    var a = He;
    if (a && l) {
      var e = ee(a).hoistableScripts, u = Be(l), n = e.get(u);
      n || (n = a.querySelector(_u(u)), n || (l = O({ src: l, async: !0 }, t), (t = xt.get(u)) && mc(l, t), n = a.createElement("script"), Kl(n), Il(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function _1(l, t) {
    ea.M(l, t);
    var a = He;
    if (a && l) {
      var e = ee(a).hoistableScripts, u = Be(l), n = e.get(u);
      n || (n = a.querySelector(_u(u)), n || (l = O({ src: l, async: !0, type: "module" }, t), (t = xt.get(u)) && mc(l, t), n = a.createElement("script"), Kl(n), Il(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function Ao(l, t, a, e) {
    var u = (u = P.current) ? Zn(u) : null;
    if (!u) throw Error(c(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = je(a.href), a = ee(
          u
        ).hoistableStyles, e = a.get(t), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          l = je(a.href);
          var n = ee(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Mu(l)
          )) && !n._p && (i.instance = n, i.state.loading = 5), xt.has(l) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, xt.set(l, a), n || O1(
            u,
            l,
            a,
            i.state
          ))), t && e === null)
            throw Error(c(528, ""));
          return i;
        }
        if (t && e !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Be(a), a = ee(
          u
        ).hoistableScripts, e = a.get(t), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, l));
    }
  }
  function je(l) {
    return 'href="' + At(l) + '"';
  }
  function Mu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function To(l) {
    return O({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function O1(l, t, a, e) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? e.loading = 1 : (t = l.createElement("link"), e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    }), Il(t, "link", a), Kl(t), l.head.appendChild(t));
  }
  function Be(l) {
    return '[src="' + At(l) + '"]';
  }
  function _u(l) {
    return "script[async]" + l;
  }
  function po(l, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + At(a.href) + '"]'
          );
          if (e)
            return t.instance = e, Kl(e), e;
          var u = O({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Kl(e), Il(e, "style", u), Vn(e, a.precedence, l), t.instance = e;
        case "stylesheet":
          u = je(a.href);
          var n = l.querySelector(
            Mu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Kl(n), n;
          e = To(a), (u = xt.get(u)) && hc(e, u), n = (l.ownerDocument || l).createElement("link"), Kl(n);
          var i = n;
          return i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), Il(n, "link", e), t.state.loading |= 4, Vn(n, a.precedence, l), t.instance = n;
        case "script":
          return n = Be(a.src), (u = l.querySelector(
            _u(n)
          )) ? (t.instance = u, Kl(u), u) : (e = a, (u = xt.get(n)) && (e = O({}, a), mc(e, u)), l = l.ownerDocument || l, u = l.createElement("script"), Kl(u), Il(u, "link", e), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Vn(e, a.precedence, l));
    return t.instance;
  }
  function Vn(l, t, a) {
    for (var e = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = e.length ? e[e.length - 1] : null, n = u, i = 0; i < e.length; i++) {
      var f = e[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild));
  }
  function hc(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mc(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ln = null;
  function Mo(l, t, a) {
    if (Ln === null) {
      var e = /* @__PURE__ */ new Map(), u = Ln = /* @__PURE__ */ new Map();
      u.set(a, e);
    } else
      u = Ln, e = u.get(a), e || (e = /* @__PURE__ */ new Map(), u.set(a, e));
    if (e.has(l)) return e;
    for (e.set(l, null), a = a.getElementsByTagName(l), u = 0; u < a.length; u++) {
      var n = a[u];
      if (!(n[Ze] || n[Wl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = e.get(i);
        f ? f.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function _o(l, t, a) {
    l = l.ownerDocument || l, l.head.insertBefore(
      a,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function D1(l, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return l = t.disabled, typeof t.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Oo(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function U1(l, t, a, e) {
    if (a.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = je(e.href), n = t.querySelector(
          Mu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Kn.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, Kl(n);
          return;
        }
        n = t.ownerDocument || t, e = To(e), (u = xt.get(u)) && hc(e, u), n = n.createElement("link"), Kl(n);
        var i = n;
        i._p = new Promise(function(f, o) {
          i.onload = f, i.onerror = o;
        }), Il(n, "link", e), a.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = Kn.bind(l), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var dc = 0;
  function x1(l, t) {
    return l.stylesheets && l.count === 0 && Jn(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
      var e = setTimeout(function() {
        if (l.stylesheets && Jn(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && dc === 0 && (dc = 62500 * r1());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Jn(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > dc ? 50 : 800) + t
      );
      return l.unsuspend = a, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(u);
      };
    } : null;
  }
  function Kn() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Jn(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var wn = null;
  function Jn(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, wn = /* @__PURE__ */ new Map(), t.forEach(C1, l), wn = null, Kn.call(l));
  }
  function C1(l, t) {
    if (!(t.state.loading & 4)) {
      var a = wn.get(l);
      if (a) var e = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), wn.set(l, a);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), e = i);
        }
        e && a.set(null, e);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = a.get(i) || e, n === e && a.set(null, u), a.set(i, u), this.count++, e = Kn.bind(this), u.addEventListener("load", e), u.addEventListener("error", e), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var Ou = {
    $$typeof: ul,
    Provider: null,
    Consumer: null,
    _currentValue: q,
    _currentValue2: q,
    _threadCount: 0
  };
  function N1(l, t, a, e, u, n, i, f, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = si(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = si(0), this.hiddenUpdates = si(null), this.identifierPrefix = e, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Do(l, t, a, e, u, n, i, f, o, z, U, R) {
    return l = new N1(
      l,
      t,
      a,
      i,
      o,
      z,
      U,
      R,
      f
    ), t = 1, n === !0 && (t |= 24), n = mt(3, null, null, t), l.current = n, n.stateNode = l, t = Ji(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: a,
      cache: t
    }, ki(n), l;
  }
  function Uo(l) {
    return l ? (l = he, l) : he;
  }
  function xo(l, t, a, e, u, n) {
    u = Uo(u), e.context === null ? e.context = u : e.pendingContext = u, e = ma(t), e.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (e.callback = n), a = da(l, e, t), a !== null && (st(a, l, t), nu(a, l, t));
  }
  function Co(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function yc(l, t) {
    Co(l, t), (l = l.alternate) && Co(l, t);
  }
  function No(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ya(l, 67108864);
      t !== null && st(t, l, 67108864), yc(l, 67108864);
    }
  }
  function Ro(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = bt();
      t = ri(t);
      var a = Ya(l, t);
      a !== null && st(a, l, t), yc(l, t);
    }
  }
  var Wn = !0;
  function R1(l, t, a, e) {
    var u = d.T;
    d.T = null;
    var n = D.p;
    try {
      D.p = 2, gc(l, t, a, e);
    } finally {
      D.p = n, d.T = u;
    }
  }
  function H1(l, t, a, e) {
    var u = d.T;
    d.T = null;
    var n = D.p;
    try {
      D.p = 8, gc(l, t, a, e);
    } finally {
      D.p = n, d.T = u;
    }
  }
  function gc(l, t, a, e) {
    if (Wn) {
      var u = Sc(e);
      if (u === null)
        ec(
          l,
          t,
          e,
          $n,
          a
        ), jo(l, e);
      else if (B1(
        u,
        l,
        t,
        a,
        e
      ))
        e.stopPropagation();
      else if (jo(l, e), t & 4 && -1 < j1.indexOf(l)) {
        for (; u !== null; ) {
          var n = ae(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Ra(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - vt(i);
                      f.entanglements[1] |= o, i &= ~o;
                    }
                    Yt(n), (bl & 6) === 0 && (Cn = rt() + 500, Eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = Ya(n, 2), f !== null && st(f, n, 2), Rn(), yc(n, 2);
            }
          if (n = Sc(e), n === null && ec(
            l,
            t,
            e,
            $n,
            a
          ), n === u) break;
          u = n;
        }
        u !== null && e.stopPropagation();
      } else
        ec(
          l,
          t,
          e,
          null,
          a
        );
    }
  }
  function Sc(l) {
    return l = bi(l), bc(l);
  }
  var $n = null;
  function bc(l) {
    if ($n = null, l = te(l), l !== null) {
      var t = E(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (l = _(t), l !== null) return l;
          l = null;
        } else if (a === 31) {
          if (l = C(t), l !== null) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return $n = l, null;
  }
  function Ho(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (zv()) {
          case Qc:
            return 2;
          case Zc:
            return 8;
          case qu:
          case Ev:
            return 32;
          case Vc:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zc = !1, _a = null, Oa = null, Da = null, Du = /* @__PURE__ */ new Map(), Uu = /* @__PURE__ */ new Map(), Ua = [], j1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function jo(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        Oa = null;
        break;
      case "mouseover":
      case "mouseout":
        Da = null;
        break;
      case "pointerover":
      case "pointerout":
        Du.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Uu.delete(t.pointerId);
    }
  }
  function xu(l, t, a, e, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = ae(t), t !== null && No(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function B1(l, t, a, e, u) {
    switch (t) {
      case "focusin":
        return _a = xu(
          _a,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "dragenter":
        return Oa = xu(
          Oa,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "mouseover":
        return Da = xu(
          Da,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return Du.set(
          n,
          xu(
            Du.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, Uu.set(
          n,
          xu(
            Uu.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Bo(l) {
    var t = te(l.target);
    if (t !== null) {
      var a = E(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = _(a), t !== null) {
            l.blockedOn = t, $c(l.priority, function() {
              Ro(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = C(a), t !== null) {
            l.blockedOn = t, $c(l.priority, function() {
              Ro(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Fn(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var a = Sc(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var e = new a.constructor(
          a.type,
          a
        );
        Si = e, a.target.dispatchEvent(e), Si = null;
      } else
        return t = ae(a), t !== null && No(t), l.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function qo(l, t, a) {
    Fn(l) && a.delete(t);
  }
  function q1() {
    zc = !1, _a !== null && Fn(_a) && (_a = null), Oa !== null && Fn(Oa) && (Oa = null), Da !== null && Fn(Da) && (Da = null), Du.forEach(qo), Uu.forEach(qo);
  }
  function kn(l, t) {
    l.blockedOn === t && (l.blockedOn = null, zc || (zc = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      q1
    )));
  }
  var In = null;
  function Yo(l) {
    In !== l && (In = l, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        In === l && (In = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t], e = l[t + 1], u = l[t + 2];
          if (typeof e != "function") {
            if (bc(e || a) === null)
              continue;
            break;
          }
          var n = ae(a);
          n !== null && (l.splice(t, 3), t -= 3, Sf(
            n,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: e
            },
            e,
            u
          ));
        }
      }
    ));
  }
  function qe(l) {
    function t(o) {
      return kn(o, l);
    }
    _a !== null && kn(_a, l), Oa !== null && kn(Oa, l), Da !== null && kn(Da, l), Du.forEach(t), Uu.forEach(t);
    for (var a = 0; a < Ua.length; a++) {
      var e = Ua[a];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < Ua.length && (a = Ua[0], a.blockedOn === null); )
      Bo(a), a.blockedOn === null && Ua.shift();
    if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
      for (e = 0; e < a.length; e += 3) {
        var u = a[e], n = a[e + 1], i = u[et] || null;
        if (typeof n == "function")
          i || Yo(a);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[et] || null)
              f = i.formAction;
            else if (bc(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? a[e + 1] = f : (a.splice(e, 3), e -= 3), Yo(a);
        }
      }
  }
  function Go() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), e || setTimeout(a, 20);
    }
    function a() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var e = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ec(l) {
    this._internalRoot = l;
  }
  Pn.prototype.render = Ec.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var a = t.current, e = bt();
    xo(a, e, l, t, null, null);
  }, Pn.prototype.unmount = Ec.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      xo(l.current, 2, null, l, null, null), Rn(), t[le] = null;
    }
  };
  function Pn(l) {
    this._internalRoot = l;
  }
  Pn.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Wc();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < Ua.length && t !== 0 && t < Ua[a].priority; a++) ;
      Ua.splice(a, 0, l), a === 0 && Bo(l);
    }
  };
  var Xo = r.version;
  if (Xo !== "19.2.4")
    throw Error(
      c(
        527,
        Xo,
        "19.2.4"
      )
    );
  D.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(c(188)) : (l = Object.keys(l).join(","), Error(c(268, l)));
    return l = S(t), l = l !== null ? p(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Y1 = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: d,
    reconcilerVersion: "19.2.4"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var li = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!li.isDisabled && li.supportsFiber)
      try {
        Ge = li.inject(
          Y1
        ), ot = li;
      } catch {
      }
  }
  return Nu.createRoot = function(l, t) {
    if (!g(l)) throw Error(c(299));
    var a = !1, e = "", u = wr, n = Jr, i = Wr;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Do(
      l,
      1,
      !1,
      null,
      null,
      a,
      e,
      null,
      u,
      n,
      i,
      Go
    ), l[le] = t.current, ac(l), new Ec(t);
  }, Nu.hydrateRoot = function(l, t, a) {
    if (!g(l)) throw Error(c(299));
    var e = !1, u = "", n = wr, i = Jr, f = Wr, o = null;
    return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (f = a.onRecoverableError), a.formState !== void 0 && (o = a.formState)), t = Do(
      l,
      1,
      !0,
      t,
      a ?? null,
      e,
      u,
      o,
      n,
      i,
      f,
      Go
    ), t.context = Uo(null), a = t.current, e = bt(), e = ri(e), u = ma(e), u.callback = null, da(a, u, e), a = e, t.current.lanes = a, Qe(t, a), Yt(t), l[le] = t.current, ac(l), new Pn(t);
  }, Nu.version = "19.2.4", Nu;
}
var Fo;
function W1() {
  if (Fo) return pc.exports;
  Fo = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (r) {
        console.error(r);
      }
  }
  return s(), pc.exports = J1(), pc.exports;
}
var $1 = W1();
function F1() {
  const [s, r] = tl.useState(""), [h, c] = tl.useState([]), [g, E] = tl.useState(""), [_, C] = tl.useState(""), [A, S] = tl.useState(""), p = [
    ...new Set(
      s.split(",").map((j) => j.trim()).filter(Boolean)
    )
  ], O = h.reduce((j, Q) => j + Q.cents, 0), B = (j) => "₹" + (Math.abs(j) / 100).toFixed(2), G = p.map((j, Q) => {
    const I = h.filter((ml) => ml.paid === j).reduce((ml, ul) => ml + ul.cents, 0) - Math.floor(O / p.length) - (Q < O % p.length ? 1 : 0);
    return j + (I > 0 ? " receives " : I < 0 ? " owes " : " settled ") + B(I);
  });
  return /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsxs("label", { children: [
      "Travellers, separated by commas",
      /* @__PURE__ */ H.jsx(
        "input",
        {
          disabled: !!h.length,
          value: s,
          placeholder: "Asha, Dev, Ravi",
          onChange: (j) => {
            r(j.target.value), E("");
          }
        }
      )
    ] }),
    /* @__PURE__ */ H.jsx("p", { children: "Split all costs equally in INR. Extra paise go to the first shares." }),
    /* @__PURE__ */ H.jsxs(
      "form",
      {
        className: "tools",
        onSubmit: (j) => {
          j.preventDefault(), !(!_.trim() || !p.length || +A <= 0) && (c([
            ...h,
            { item: _, paid: g || p[0], cents: Math.round(+A * 100) }
          ]), S(""), C(""));
        },
        children: [
          /* @__PURE__ */ H.jsx(
            "input",
            {
              required: !0,
              placeholder: "Expense",
              value: _,
              onChange: (j) => C(j.target.value)
            }
          ),
          /* @__PURE__ */ H.jsx(
            "input",
            {
              required: !0,
              type: "number",
              step: "0.01",
              min: "0.01",
              max: "999999999",
              placeholder: "Amount",
              value: A,
              onChange: (j) => S(j.target.value)
            }
          ),
          /* @__PURE__ */ H.jsx(
            "select",
            {
              "aria-label": "Paid by",
              value: g || p[0] || "",
              onChange: (j) => E(j.target.value),
              children: p.map((j) => /* @__PURE__ */ H.jsx("option", { children: j }, j))
            }
          ),
          /* @__PURE__ */ H.jsx("button", { disabled: p.length < 2, children: "Add expense" })
        ]
      }
    ),
    /* @__PURE__ */ H.jsxs("h3", { children: [
      "Total ",
      B(O)
    ] }),
    G.map((j) => /* @__PURE__ */ H.jsx("div", { children: j }, j)),
    /* @__PURE__ */ H.jsx("hr", {}),
    h.map((j, Q) => /* @__PURE__ */ H.jsxs("div", { children: [
      j.item,
      " · ",
      j.paid,
      " · ",
      B(j.cents),
      " ",
      /* @__PURE__ */ H.jsx("button", { onClick: () => c(h.filter((F, I) => Q !== I)), children: "Remove" })
    ] }, Q)),
    /* @__PURE__ */ H.jsx(
      Ye,
      {
        make: async () => [
          new Blob(
            [
              [
                ...h.map(
                  (j) => j.item + " | " + j.paid + " | " + B(j.cents)
                ),
                "Total " + B(O),
                ...G
              ].join(`
`)
            ],
            { type: "text/plain" }
          ),
          "Trip.txt"
        ]
      }
    )
  ] });
}
const ko = {
  1: "Untitled document",
  2: "Untitled workbook",
  4: "Untitled painting"
};
function jc({ app: s, project: r, capture: h }) {
  const [c, g] = tl.useState((r == null ? void 0 : r.name) || ko[s]), [E, _] = tl.useState(
    "Each save creates an editable version in this browser."
  ), [C, A] = tl.useState(!1);
  async function S() {
    A(!0);
    try {
      const p = c.trim() || ko[s], O = (/* @__PURE__ */ new Date()).toISOString(), B = await h(), G = new Blob(
        [
          JSON.stringify({
            format: "OpenDesk",
            version: 1,
            app: s,
            name: p,
            saved: O,
            data: B
          })
        ],
        { type: "application/json" }
      );
      if (G.size > 16 * 1024 * 1024)
        throw Error("Project exceeds 16 MB. Use the export controls below.");
      const j = await modify(
        (Q) => Q.add({ blob: G, bin: !1, name: p + ".odesk", saved: O, app: s })
      );
      _(
        j ? "Saved a version at " + new Date(O).toLocaleTimeString() : "Save failed. Check browser storage."
      );
    } catch (p) {
      _(String(p));
    } finally {
      A(!1);
    }
  }
  return /* @__PURE__ */ H.jsxs("div", { className: "projectbar", children: [
    /* @__PURE__ */ H.jsx(
      "input",
      {
        "aria-label": "Project name",
        maxLength: 80,
        value: c,
        onChange: (p) => g(p.target.value)
      }
    ),
    /* @__PURE__ */ H.jsx("button", { className: "primary", disabled: C, onClick: S, children: "Save project" }),
    /* @__PURE__ */ H.jsx("button", { onClick: () => launch(13), children: "My files" }),
    /* @__PURE__ */ H.jsx("small", { "aria-live": "polite", children: E })
  ] });
}
const Io = ["Brush", "Eraser", "Line", "Box", "Oval"];
function k1(s) {
  if (typeof s != "string" || s.length > 4e6 || !s.startsWith("data:image/png;base64,iVBORw0KGgo"))
    throw Error("Invalid layer");
  const r = Uint8Array.from(atob(s.slice(22)), (c) => c.charCodeAt(0)), h = new DataView(r.buffer);
  if (h.getUint32(12) !== 1229472850 || h.getUint32(16) !== 960 || h.getUint32(20) !== 540)
    throw Error("Unexpected canvas size");
  return createImageBitmap(new Blob([r], { type: "image/png" }));
}
function I1(s, r = "image/png", h = 1) {
  return new Promise(
    (c, g) => s.toBlob(
      (E) => E ? c(E) : g(Error("Export failed")),
      r,
      h
    )
  );
}
function P1({ project: s }) {
  const r = s == null ? void 0 : s.data, [h, c] = tl.useState(s ? "Loading layers…" : ""), [g, E] = tl.useState(!1), [_, C] = tl.useState(
    [0, 1].map((d) => {
      var D;
      return ((D = r == null ? void 0 : r.visible) == null ? void 0 : D[d]) !== !1;
    })
  ), [A, S] = tl.useState(
    [0, 1].map((d) => {
      var q;
      const D = (q = r == null ? void 0 : r.alpha) == null ? void 0 : q[d];
      return Number.isInteger(D) && D >= 0 && D <= 100 ? D : 100;
    })
  ), [p, O] = tl.useState(
    Io.includes(r == null ? void 0 : r.tool) ? r.tool : "Brush"
  ), [B, G] = tl.useState(
    typeof (r == null ? void 0 : r.ink) == "string" && /^#[a-f0-9]{6}$/i.test(r.ink) ? r.ink : "#275ad9"
  ), [j, Q] = tl.useState(
    Number.isInteger(r == null ? void 0 : r.size) && r.size >= 1 && r.size <= 60 ? r.size : 6
  ), [F, I] = tl.useState((r == null ? void 0 : r.layer) === 0 ? 0 : 1), ml = !_[F] || !A[F], ul = tl.useRef(null), il = tl.useRef([]), vl = tl.useRef([]), fl = tl.useRef([]), Z = tl.useRef(null);
  function w() {
    const d = ul.current.getContext("2d");
    d.fillStyle = "white", d.fillRect(0, 0, 960, 540), il.current.forEach((D, q) => {
      _[q] && (d.globalAlpha = A[q] / 100, d.drawImage(D, 0, 0));
    }), d.globalAlpha = 1;
  }
  tl.useEffect(() => {
    il.current = [0, 1].map(
      () => Object.assign(document.createElement("canvas"), {
        width: 960,
        height: 540
      })
    );
    let d = !0;
    return s ? (async () => {
      var D;
      try {
        for (const q of [0, 1]) {
          const J = await k1((D = r == null ? void 0 : r.layers) == null ? void 0 : D[q]);
          if (!d) {
            J.close();
            return;
          }
          Al(q).drawImage(J, 0, 0), J.close();
        }
        c("");
      } catch {
        d && c(
          "Unable to restore painting. Reopen the original project or start a new painting."
        );
      }
    })() : w(), () => {
      d = !1;
    };
  }, []), tl.useLayoutEffect(() => {
    !h && il.current.length && w();
  }, [A, _, h]);
  async function $(d) {
    var q;
    const D = (q = d.target.files) == null ? void 0 : q[0];
    if (d.target.value = "", !(!D || Z.current)) {
      if (!["image/png", "image/jpeg", "image/webp"].includes(D.type) || D.size > 20 * 1024 * 1024) {
        alert("Choose a PNG, JPEG or WebP up to 20 MB.");
        return;
      }
      E(!0);
      try {
        const J = await createImageBitmap(D);
        if (!ul.current) {
          J.close();
          return;
        }
        const nl = Math.min(960 / J.width, 540 / J.height), v = J.width * nl, x = J.height * nl;
        yl(), Al().globalCompositeOperation = "source-over", Al().drawImage(J, (960 - v) / 2, (540 - x) / 2, v, x), J.close();
      } catch {
        alert("Unable to open that image.");
      } finally {
        E(!1);
      }
    }
  }
  tl.useLayoutEffect(() => {
    !g && ul.current && w();
  }, [g]);
  function Al(d = F) {
    return il.current[d].getContext("2d");
  }
  function Yl(d = F) {
    return { i: d, data: Al(d).getImageData(0, 0, 960, 540) };
  }
  function yl() {
    vl.current.push(Yl()), vl.current.length > 20 && vl.current.shift(), fl.current = [];
  }
  function Jl(d, D) {
    const q = d.current.pop();
    q && (D.current.push(Yl(q.i)), Al(q.i).putImageData(q.data, 0, 0), w());
  }
  function Cl(d) {
    const D = ul.current.getBoundingClientRect();
    return [
      (d.clientX - D.left) * 960 / D.width,
      (d.clientY - D.top) * 540 / D.height
    ];
  }
  function Ol(d) {
    var Y;
    if (((Y = Z.current) == null ? void 0 : Y.id) !== d.pointerId) return;
    const [D, q] = Cl(d), { a: J, b: nl } = Z.current, v = Al(), x = p === "Brush" || p === "Eraser";
    x || v.putImageData(vl.current.at(-1).data, 0, 0), v.globalCompositeOperation = p === "Eraser" ? "destination-out" : "source-over", v.strokeStyle = B, v.lineCap = "round", v.lineWidth = j, v.beginPath(), p === "Box" ? v.rect(J, nl, D - J, q - nl) : p === "Oval" ? v.ellipse(
      (J + D) / 2,
      (nl + q) / 2,
      Math.abs(D - J) / 2,
      Math.abs(q - nl) / 2,
      0,
      0,
      Math.PI * 2
    ) : (v.moveTo(J, nl), v.lineTo(D + 1e-3, q), x && (Z.current = { a: D, b: q, id: d.pointerId })), v.stroke(), w();
  }
  return h ? /* @__PURE__ */ H.jsx("p", { role: "status", children: h }) : /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsx(
      jc,
      {
        app: 4,
        project: s,
        capture: () => ({
          layers: il.current.map((d) => d.toDataURL("image/png")),
          alpha: A,
          visible: _,
          layer: F,
          tool: p,
          ink: B,
          size: j
        })
      }
    ),
    /* @__PURE__ */ H.jsxs("div", { className: "tools", children: [
      Io.map((d) => /* @__PURE__ */ H.jsx("button", { "aria-pressed": p === d, onClick: () => O(d), children: d }, d)),
      /* @__PURE__ */ H.jsx(
        "input",
        {
          "aria-label": "Ink",
          type: "color",
          value: B,
          onChange: (d) => G(d.target.value)
        }
      ),
      /* @__PURE__ */ H.jsx(
        "input",
        {
          "aria-label": "Width",
          type: "range",
          min: "1",
          max: "60",
          value: j,
          onChange: (d) => Q(+d.target.value)
        }
      ),
      j,
      "px"
    ] }),
    /* @__PURE__ */ H.jsx(
      "canvas",
      {
        width: "960",
        height: "540",
        ref: ul,
        style: { touchAction: "none", cursor: "crosshair" },
        onPointerDown: (d) => {
          if (Z.current || ml || g) return;
          yl();
          const [D, q] = Cl(d);
          Z.current = { a: D, b: q, id: d.pointerId }, d.currentTarget.setPointerCapture(d.pointerId), Ol(d);
        },
        onPointerMove: Ol,
        onLostPointerCapture: () => Z.current = null
      }
    ),
    /* @__PURE__ */ H.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ H.jsxs(
        "select",
        {
          disabled: g,
          "aria-label": "Active layer",
          value: F,
          onChange: (d) => I(+d.target.value),
          children: [
            /* @__PURE__ */ H.jsx("option", { value: "1", children: "Foreground" }),
            /* @__PURE__ */ H.jsx("option", { value: "0", children: "Background" })
          ]
        }
      ),
      /* @__PURE__ */ H.jsxs("label", { children: [
        /* @__PURE__ */ H.jsx(
          "input",
          {
            type: "checkbox",
            style: { width: "auto" },
            checked: _[F],
            onChange: () => C(_.map((d, D) => D === F ? !d : d))
          }
        ),
        " ",
        "Visible"
      ] }),
      /* @__PURE__ */ H.jsxs("label", { children: [
        "Opacity",
        " ",
        /* @__PURE__ */ H.jsx(
          "input",
          {
            type: "range",
            min: "0",
            max: "100",
            "aria-label": "Layer opacity",
            value: A[F],
            onChange: (d) => S(A.map((D, q) => q === F ? +d.target.value : D))
          }
        ),
        " ",
        A[F],
        "%"
      ] }),
      /* @__PURE__ */ H.jsxs("label", { children: [
        "Place image",
        " ",
        /* @__PURE__ */ H.jsx(
          "input",
          {
            type: "file",
            "aria-label": "Place image",
            accept: "image/png,image/jpeg,image/webp",
            disabled: ml || g,
            onChange: $
          }
        )
      ] })
    ] }),
    ml && /* @__PURE__ */ H.jsx("p", { children: "Show this layer and increase its opacity to draw." }),
    /* @__PURE__ */ H.jsx("button", { disabled: g, onClick: () => Jl(vl, fl), children: "Undo" }),
    /* @__PURE__ */ H.jsx("button", { disabled: g, onClick: () => Jl(fl, vl), children: "Redo" }),
    /* @__PURE__ */ H.jsx(
      "button",
      {
        disabled: g || ml,
        onClick: () => {
          yl(), Al().clearRect(0, 0, 960, 540), w();
        },
        children: "Clear layer"
      }
    ),
    /* @__PURE__ */ H.jsx(Ye, { make: async () => [await I1(ul.current), "Painting.png"] })
  ] });
}
var tt = Uint8Array, zt = Uint16Array, Bc = Int32Array, qc = new tt([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), Yc = new tt([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), Po = new tt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), iv = function(s, r) {
  for (var h = new zt(31), c = 0; c < 31; ++c)
    h[c] = r += 1 << s[c - 1];
  for (var g = new Bc(h[30]), c = 1; c < 30; ++c)
    for (var E = h[c]; E < h[c + 1]; ++E)
      g[E] = E - h[c] << 5 | c;
  return { b: h, r: g };
}, fv = iv(qc, 2), lm = fv.b, Uc = fv.r;
lm[28] = 258, Uc[258] = 28;
var tm = iv(Yc, 0), lv = tm.r, xc = new zt(32768);
for (var xl = 0; xl < 32768; ++xl) {
  var Ca = (xl & 43690) >> 1 | (xl & 21845) << 1;
  Ca = (Ca & 52428) >> 2 | (Ca & 13107) << 2, Ca = (Ca & 61680) >> 4 | (Ca & 3855) << 4, xc[xl] = ((Ca & 65280) >> 8 | (Ca & 255) << 8) >> 1;
}
var ju = (function(s, r, h) {
  for (var c = s.length, g = 0, E = new zt(r); g < c; ++g)
    s[g] && ++E[s[g] - 1];
  var _ = new zt(r);
  for (g = 1; g < r; ++g)
    _[g] = _[g - 1] + E[g - 1] << 1;
  var C;
  if (h) {
    C = new zt(1 << r);
    var A = 15 - r;
    for (g = 0; g < c; ++g)
      if (s[g])
        for (var S = g << 4 | s[g], p = r - s[g], O = _[s[g] - 1]++ << p, B = O | (1 << p) - 1; O <= B; ++O)
          C[xc[O] >> A] = S;
  } else
    for (C = new zt(c), g = 0; g < c; ++g)
      s[g] && (C[g] = xc[_[s[g] - 1]++] >> 15 - s[g]);
  return C;
}), ka = new tt(288);
for (var xl = 0; xl < 144; ++xl)
  ka[xl] = 8;
for (var xl = 144; xl < 256; ++xl)
  ka[xl] = 9;
for (var xl = 256; xl < 280; ++xl)
  ka[xl] = 7;
for (var xl = 280; xl < 288; ++xl)
  ka[xl] = 8;
var ti = new tt(32);
for (var xl = 0; xl < 32; ++xl)
  ti[xl] = 5;
var am = /* @__PURE__ */ ju(ka, 9, 0), em = /* @__PURE__ */ ju(ti, 5, 0), cv = function(s) {
  return (s + 7) / 8 | 0;
}, sv = function(s, r, h) {
  return (h == null || h > s.length) && (h = s.length), new tt(s.subarray(r, h));
}, um = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], ei = function(s, r, h) {
  var c = new Error(r || um[s]);
  if (c.code = s, Error.captureStackTrace && Error.captureStackTrace(c, ei), !h)
    throw c;
  return c;
}, ua = function(s, r, h) {
  h <<= r & 7;
  var c = r / 8 | 0;
  s[c] |= h, s[c + 1] |= h >> 8;
}, Ru = function(s, r, h) {
  h <<= r & 7;
  var c = r / 8 | 0;
  s[c] |= h, s[c + 1] |= h >> 8, s[c + 2] |= h >> 16;
}, Dc = function(s, r) {
  for (var h = [], c = 0; c < s.length; ++c)
    s[c] && h.push({ s: c, f: s[c] });
  var g = h.length, E = h.slice();
  if (!g)
    return { t: ov, l: 0 };
  if (g == 1) {
    var _ = new tt(h[0].s + 1);
    return _[h[0].s] = 1, { t: _, l: 1 };
  }
  h.sort(function(vl, fl) {
    return vl.f - fl.f;
  }), h.push({ s: -1, f: 25001 });
  var C = h[0], A = h[1], S = 0, p = 1, O = 2;
  for (h[0] = { s: -1, f: C.f + A.f, l: C, r: A }; p != g - 1; )
    C = h[h[S].f < h[O].f ? S++ : O++], A = h[S != p && h[S].f < h[O].f ? S++ : O++], h[p++] = { s: -1, f: C.f + A.f, l: C, r: A };
  for (var B = E[0].s, c = 1; c < g; ++c)
    E[c].s > B && (B = E[c].s);
  var G = new zt(B + 1), j = Cc(h[p - 1], G, 0);
  if (j > r) {
    var c = 0, Q = 0, F = j - r, I = 1 << F;
    for (E.sort(function(fl, Z) {
      return G[Z.s] - G[fl.s] || fl.f - Z.f;
    }); c < g; ++c) {
      var ml = E[c].s;
      if (G[ml] > r)
        Q += I - (1 << j - G[ml]), G[ml] = r;
      else
        break;
    }
    for (Q >>= F; Q > 0; ) {
      var ul = E[c].s;
      G[ul] < r ? Q -= 1 << r - G[ul]++ - 1 : ++c;
    }
    for (; c >= 0 && Q; --c) {
      var il = E[c].s;
      G[il] == r && (--G[il], ++Q);
    }
    j = r;
  }
  return { t: new tt(G), l: j };
}, Cc = function(s, r, h) {
  return s.s == -1 ? Math.max(Cc(s.l, r, h + 1), Cc(s.r, r, h + 1)) : r[s.s] = h;
}, tv = function(s) {
  for (var r = s.length; r && !s[--r]; )
    ;
  for (var h = new zt(++r), c = 0, g = s[0], E = 1, _ = function(A) {
    h[c++] = A;
  }, C = 1; C <= r; ++C)
    if (s[C] == g && C != r)
      ++E;
    else {
      if (!g && E > 2) {
        for (; E > 138; E -= 138)
          _(32754);
        E > 2 && (_(E > 10 ? E - 11 << 5 | 28690 : E - 3 << 5 | 12305), E = 0);
      } else if (E > 3) {
        for (_(g), --E; E > 6; E -= 6)
          _(8304);
        E > 2 && (_(E - 3 << 5 | 8208), E = 0);
      }
      for (; E--; )
        _(g);
      E = 1, g = s[C];
    }
  return { c: h.subarray(0, c), n: r };
}, Hu = function(s, r) {
  for (var h = 0, c = 0; c < r.length; ++c)
    h += s[c] * r[c];
  return h;
}, rv = function(s, r, h) {
  var c = h.length, g = cv(r + 2);
  s[g] = c & 255, s[g + 1] = c >> 8, s[g + 2] = s[g] ^ 255, s[g + 3] = s[g + 1] ^ 255;
  for (var E = 0; E < c; ++E)
    s[g + E + 4] = h[E];
  return (g + 4 + c) * 8;
}, av = function(s, r, h, c, g, E, _, C, A, S, p) {
  ua(r, p++, h), ++g[256];
  for (var O = Dc(g, 15), B = O.t, G = O.l, j = Dc(E, 15), Q = j.t, F = j.l, I = tv(B), ml = I.c, ul = I.n, il = tv(Q), vl = il.c, fl = il.n, Z = new zt(19), w = 0; w < ml.length; ++w)
    ++Z[ml[w] & 31];
  for (var w = 0; w < vl.length; ++w)
    ++Z[vl[w] & 31];
  for (var $ = Dc(Z, 7), Al = $.t, Yl = $.l, yl = 19; yl > 4 && !Al[Po[yl - 1]]; --yl)
    ;
  var Jl = S + 5 << 3, Cl = Hu(g, ka) + Hu(E, ti) + _, Ol = Hu(g, B) + Hu(E, Q) + _ + 14 + 3 * yl + Hu(Z, Al) + 2 * Z[16] + 3 * Z[17] + 7 * Z[18];
  if (A >= 0 && Jl <= Cl && Jl <= Ol)
    return rv(r, p, s.subarray(A, A + S));
  var d, D, q, J;
  if (ua(r, p, 1 + (Ol < Cl)), p += 2, Ol < Cl) {
    d = ju(B, G, 0), D = B, q = ju(Q, F, 0), J = Q;
    var nl = ju(Al, Yl, 0);
    ua(r, p, ul - 257), ua(r, p + 5, fl - 1), ua(r, p + 10, yl - 4), p += 14;
    for (var w = 0; w < yl; ++w)
      ua(r, p + 3 * w, Al[Po[w]]);
    p += 3 * yl;
    for (var v = [ml, vl], x = 0; x < 2; ++x)
      for (var Y = v[x], w = 0; w < Y.length; ++w) {
        var X = Y[w] & 31;
        ua(r, p, nl[X]), p += Al[X], X > 15 && (ua(r, p, Y[w] >> 5 & 127), p += Y[w] >> 12);
      }
  } else
    d = am, D = ka, q = em, J = ti;
  for (var w = 0; w < C; ++w) {
    var K = c[w];
    if (K > 255) {
      var X = K >> 18 & 31;
      Ru(r, p, d[X + 257]), p += D[X + 257], X > 7 && (ua(r, p, K >> 23 & 31), p += qc[X]);
      var P = K & 31;
      Ru(r, p, q[P]), p += J[P], P > 3 && (Ru(r, p, K >> 5 & 8191), p += Yc[P]);
    } else
      Ru(r, p, d[K]), p += D[K];
  }
  return Ru(r, p, d[256]), p + D[256];
}, nm = /* @__PURE__ */ new Bc([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), ov = /* @__PURE__ */ new tt(0), im = function(s, r, h, c, g, E) {
  var _ = E.z || s.length, C = new tt(c + _ + 5 * (1 + Math.ceil(_ / 7e3)) + g), A = C.subarray(c, C.length - g), S = E.l, p = (E.r || 0) & 7;
  if (r) {
    p && (A[0] = E.r >> 3);
    for (var O = nm[r - 1], B = O >> 13, G = O & 8191, j = (1 << h) - 1, Q = E.p || new zt(32768), F = E.h || new zt(j + 1), I = Math.ceil(h / 3), ml = 2 * I, ul = function(Ct) {
      return (s[Ct] ^ s[Ct + 1] << I ^ s[Ct + 2] << ml) & j;
    }, il = new Bc(25e3), vl = new zt(288), fl = new zt(32), Z = 0, w = 0, $ = E.i || 0, Al = 0, Yl = E.w || 0, yl = 0; $ + 2 < _; ++$) {
      var Jl = ul($), Cl = $ & 32767, Ol = F[Jl];
      if (Q[Cl] = Ol, F[Jl] = Cl, Yl <= $) {
        var d = _ - $;
        if ((Z > 7e3 || Al > 24576) && (d > 423 || !S)) {
          p = av(s, A, 0, il, vl, fl, w, Al, yl, $ - yl, p), Al = Z = w = 0, yl = $;
          for (var D = 0; D < 286; ++D)
            vl[D] = 0;
          for (var D = 0; D < 30; ++D)
            fl[D] = 0;
        }
        var q = 2, J = 0, nl = G, v = Cl - Ol & 32767;
        if (d > 2 && Jl == ul($ - v))
          for (var x = Math.min(B, d) - 1, Y = Math.min(32767, $), X = Math.min(258, d); v <= Y && --nl && Cl != Ol; ) {
            if (s[$ + q] == s[$ + q - v]) {
              for (var K = 0; K < X && s[$ + K] == s[$ + K - v]; ++K)
                ;
              if (K > q) {
                if (q = K, J = v, K > x)
                  break;
                for (var P = Math.min(v, K - 2), dl = 0, D = 0; D < P; ++D) {
                  var Vl = $ - v + D & 32767, Rl = Q[Vl], na = Vl - Rl & 32767;
                  na > dl && (dl = na, Ol = Vl);
                }
              }
            }
            Cl = Ol, Ol = Q[Cl], v += Cl - Ol & 32767;
          }
        if (J) {
          il[Al++] = 268435456 | Uc[q] << 18 | lv[J];
          var Na = Uc[q] & 31, Ia = lv[J] & 31;
          w += qc[Na] + Yc[Ia], ++vl[257 + Na], ++fl[Ia], Yl = $ + q, ++Z;
        } else
          il[Al++] = s[$], ++vl[s[$]];
      }
    }
    for ($ = Math.max($, Yl); $ < _; ++$)
      il[Al++] = s[$], ++vl[s[$]];
    p = av(s, A, S, il, vl, fl, w, Al, yl, $ - yl, p), S || (E.r = p & 7 | A[p / 8 | 0] << 3, p -= 7, E.h = F, E.p = Q, E.i = $, E.w = Yl);
  } else {
    for (var $ = E.w || 0; $ < _ + S; $ += 65535) {
      var Pa = $ + 65535;
      Pa >= _ && (A[p / 8 | 0] = S, Pa = _), p = rv(A, p + 1, s.subarray($, Pa));
    }
    E.i = _;
  }
  return sv(C, 0, c + cv(p) + g);
}, fm = /* @__PURE__ */ (function() {
  for (var s = new Int32Array(256), r = 0; r < 256; ++r) {
    for (var h = r, c = 9; --c; )
      h = (h & 1 && -306674912) ^ h >>> 1;
    s[r] = h;
  }
  return s;
})(), cm = function() {
  var s = -1;
  return {
    p: function(r) {
      for (var h = s, c = 0; c < r.length; ++c)
        h = fm[h & 255 ^ r[c]] ^ h >>> 8;
      s = h;
    },
    d: function() {
      return ~s;
    }
  };
}, sm = function(s, r, h, c, g) {
  if (!g && (g = { l: 1 }, r.dictionary)) {
    var E = r.dictionary.subarray(-32768), _ = new tt(E.length + s.length);
    _.set(E), _.set(s, E.length), s = _, g.w = E.length;
  }
  return im(s, r.level == null ? 6 : r.level, r.mem == null ? g.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(s.length))) * 1.5) : 20 : 12 + r.mem, h, c, g);
}, vv = function(s, r) {
  var h = {};
  for (var c in s)
    h[c] = s[c];
  for (var c in r)
    h[c] = r[c];
  return h;
}, Pl = function(s, r, h) {
  for (; h; ++r)
    s[r] = h, h >>>= 8;
};
function rm(s, r) {
  return sm(s, r || {}, 0, 0);
}
var hv = function(s, r, h, c) {
  for (var g in s) {
    var E = s[g], _ = r + g, C = c;
    Array.isArray(E) && (C = vv(c, E[1]), E = E[0]), E instanceof tt ? h[_] = [E, C] : (h[_ += "/"] = [new tt(0), C], hv(E, _, h, c));
  }
}, ev = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), om = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), vm = 0;
try {
  om.decode(ov, { stream: !0 }), vm = 1;
} catch {
}
function Bu(s, r) {
  var h;
  if (ev)
    return ev.encode(s);
  for (var c = s.length, g = new tt(s.length + (s.length >> 1)), E = 0, _ = function(S) {
    g[E++] = S;
  }, h = 0; h < c; ++h) {
    if (E + 5 > g.length) {
      var C = new tt(E + 8 + (c - h << 1));
      C.set(g), g = C;
    }
    var A = s.charCodeAt(h);
    A < 128 || r ? _(A) : A < 2048 ? (_(192 | A >> 6), _(128 | A & 63)) : A > 55295 && A < 57344 ? (A = 65536 + (A & 1047552) | s.charCodeAt(++h) & 1023, _(240 | A >> 18), _(128 | A >> 12 & 63), _(128 | A >> 6 & 63), _(128 | A & 63)) : (_(224 | A >> 12), _(128 | A >> 6 & 63), _(128 | A & 63));
  }
  return sv(g, 0, E);
}
var Nc = function(s) {
  var r = 0;
  if (s)
    for (var h in s) {
      var c = s[h].length;
      c > 65535 && ei(9), r += c + 4;
    }
  return r;
}, uv = function(s, r, h, c, g, E, _, C) {
  var A = c.length, S = h.extra, p = C && C.length, O = Nc(S);
  Pl(s, r, _ != null ? 33639248 : 67324752), r += 4, _ != null && (s[r++] = 20, s[r++] = h.os), s[r] = 20, r += 2, s[r++] = h.flag << 1 | (E < 0 && 8), s[r++] = g && 8, s[r++] = h.compression & 255, s[r++] = h.compression >> 8;
  var B = new Date(h.mtime == null ? Date.now() : h.mtime), G = B.getFullYear() - 1980;
  if ((G < 0 || G > 119) && ei(10), Pl(s, r, G << 25 | B.getMonth() + 1 << 21 | B.getDate() << 16 | B.getHours() << 11 | B.getMinutes() << 5 | B.getSeconds() >> 1), r += 4, E != -1 && (Pl(s, r, h.crc), Pl(s, r + 4, E < 0 ? -E - 2 : E), Pl(s, r + 8, h.size)), Pl(s, r + 12, A), Pl(s, r + 14, O), r += 16, _ != null && (Pl(s, r, p), Pl(s, r + 6, h.attrs), Pl(s, r + 10, _), r += 14), s.set(c, r), r += A, O)
    for (var j in S) {
      var Q = S[j], F = Q.length;
      Pl(s, r, +j), Pl(s, r + 2, F), s.set(Q, r + 4), r += 4 + F;
    }
  return p && (s.set(C, r), r += p), r;
}, hm = function(s, r, h, c, g) {
  Pl(s, r, 101010256), Pl(s, r + 8, h), Pl(s, r + 10, h), Pl(s, r + 12, c), Pl(s, r + 16, g);
};
function mm(s, r) {
  r || (r = {});
  var h = {}, c = [];
  hv(s, "", h, r);
  var g = 0, E = 0;
  for (var _ in h) {
    var C = h[_], A = C[0], S = C[1], p = S.level == 0 ? 0 : 8, O = Bu(_), B = O.length, G = S.comment, j = G && Bu(G), Q = j && j.length, F = Nc(S.extra);
    B > 65535 && ei(11);
    var I = p ? rm(A, S) : A, ml = I.length, ul = cm();
    ul.p(A), c.push(vv(S, {
      size: A.length,
      crc: ul.d(),
      c: I,
      f: O,
      m: j,
      u: B != _.length || j && G.length != Q,
      o: g,
      compression: p
    })), g += 30 + B + F + ml, E += 76 + 2 * (B + F) + (Q || 0) + ml;
  }
  for (var il = new tt(E + 22), vl = g, fl = E - g, Z = 0; Z < c.length; ++Z) {
    var O = c[Z];
    uv(il, O.o, O, O.f, O.u, O.c.length);
    var w = 30 + O.f.length + Nc(O.extra);
    il.set(O.c, O.o + w), uv(il, g, O, O.f, O.u, O.c.length, O.o, O.m), g += 16 + w + (O.m ? O.m.length : 0);
  }
  return hm(il, g, c.length, fl, vl), il;
}
const dm = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), mv = /* @__PURE__ */ new Set([
  "DIV",
  "P",
  "SPAN",
  "H1",
  "H2",
  "B",
  "I",
  "U",
  "STRONG",
  "EM",
  "UL",
  "LI",
  "BR"
]), dv = ["left", "center", "right", "justify"];
function Rc(s) {
  var c, g;
  if (s.nodeType === Node.TEXT_NODE) return s.textContent || "";
  const r = s, h = ((c = r.style) == null ? void 0 : c.textAlign) || ((g = r.getAttribute) == null ? void 0 : g.call(r, "align")) || "";
  return {
    tag: mv.has(s.nodeName) ? s.nodeName : "SPAN",
    align: dv.includes(h) ? h : "",
    children: Array.from(s.childNodes, Rc)
  };
}
function ym(s) {
  let r = 1e5;
  function h(c, g) {
    if (g > 100 || --r < 0) throw Error("Oversized project");
    if (typeof c == "string") return document.createTextNode(c);
    if (!c || !mv.has(c.tag) || !Array.isArray(c.children))
      throw Error("Unsupported formatting");
    const E = document.createElement(c.tag);
    dv.includes(c.align) && (E.style.textAlign = c.align);
    for (const _ of c.children) E.append(h(_, g + 1));
    return E;
  }
  return h(s, 0);
}
function gm(s) {
  let r = "", h = "", c = "";
  function g(_ = !1) {
    (_ || h) && (r += "<w:p><w:pPr>" + c + "</w:pPr>" + h + "</w:p>"), h = "";
  }
  function E(_, C) {
    if (typeof _ == "string") {
      h += _.split(`
`).map(
        (F) => "<w:r><w:rPr>" + [...new Set(C)].join("") + '</w:rPr><w:t xml:space="preserve">' + dm(F) + "</w:t></w:r>"
      ).join("<w:r><w:br/></w:r>");
      return;
    }
    const { tag: A, children: S, align: p } = _;
    if (A === "BR") {
      h += "<w:r><w:br/></w:r>";
      return;
    }
    const O = ["DIV", "P", "LI", "H1", "H2", "UL"].includes(A), B = c;
    O && (g(), p && (c = '<w:jc w:val="' + (p === "justify" ? "both" : p) + '"/>'), A === "LI" && (h = '<w:r><w:t xml:space="preserve">• </w:t></w:r>'));
    const G = r.length, j = {
      B: "<w:b/>",
      STRONG: "<w:b/>",
      I: "<w:i/>",
      EM: "<w:i/>",
      U: '<w:u w:val="single"/>',
      H1: '<w:b/><w:sz w:val="40"/>',
      H2: '<w:b/><w:sz w:val="32"/>'
    }[A], Q = j ? [...C, j] : C;
    for (const F of S) E(F, Q);
    O && (g(r.length === G), c = B);
  }
  return E(s, []), g(), r || "<w:p/>";
}
const Sm = [
  ["Body", "formatBlock", "p"],
  ["Heading 1", "formatBlock", "h1"],
  ["Heading 2", "formatBlock", "h2"],
  ["Bold", "bold"],
  ["Italic", "italic"],
  ["Underline", "underline"],
  ["Bullets", "insertUnorderedList"],
  ["Left", "justifyLeft"],
  ["Centre", "justifyCenter"],
  ["Right", "justifyRight"],
  ["Justify", "justifyFull"],
  ["Undo", "undo"],
  ["Redo", "redo"]
];
function bm({ project: s }) {
  const r = tl.useRef(null), [h, c] = tl.useState(0), [g, E] = tl.useState(!1);
  function _() {
    var C;
    c(((C = r.current.innerText.match(/\S+/g)) == null ? void 0 : C.length) || 0);
  }
  return tl.useLayoutEffect(() => {
    const C = r.current;
    if (C.replaceChildren(), C.style.textAlign = "", E(!1), s != null && s.data)
      try {
        const A = ym(s.data.tree);
        if (A.nodeName !== "DIV") throw Error();
        C.style.textAlign = A.style.textAlign, C.replaceChildren(...Array.from(A.childNodes));
      } catch {
        E(!0);
      }
    _();
  }, [s]), /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsx(
      jc,
      {
        app: 1,
        project: s,
        capture: () => ({ tree: Rc(r.current) })
      }
    ),
    g && /* @__PURE__ */ H.jsx("p", { role: "alert", children: "Unable to read this document. A blank page is open." }),
    /* @__PURE__ */ H.jsx("div", { className: "tools", children: Sm.map(([C, A, S]) => /* @__PURE__ */ H.jsx(
      "button",
      {
        onMouseDown: (p) => p.preventDefault(),
        onClick: () => {
          r.current.focus(), document.execCommand(A, !1, S), _();
        },
        children: C
      },
      C
    )) }),
    /* @__PURE__ */ H.jsx(
      "div",
      {
        className: "paper",
        role: "textbox",
        "aria-label": "Document body",
        "aria-multiline": !0,
        contentEditable: !0,
        ref: r,
        onInput: _,
        onDrop: (C) => C.preventDefault(),
        onPaste: (C) => {
          C.preventDefault(), document.execCommand(
            "insertText",
            !1,
            C.clipboardData.getData("text/plain")
          ), _();
        }
      }
    ),
    /* @__PURE__ */ H.jsxs("small", { children: [
      h,
      " ",
      h === 1 ? "word" : "words",
      " · DOCX export"
    ] }),
    /* @__PURE__ */ H.jsx(
      Ye,
      {
        make: async () => {
          const C = mm({
            "[Content_Types].xml": Bu(
              '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
            ),
            "_rels/.rels": Bu(
              '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
            ),
            "word/document.xml": Bu(
              '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + gm(Rc(r.current)) + "</w:body></w:document>"
            )
          });
          return [
            new Blob([new Uint8Array(C)], {
              type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            }),
            "OpenDesk.docx"
          ];
        }
      }
    )
  ] });
}
const Gt = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", ai = 200, Gc = 4096, yv = (s) => /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s.trim()) && Number.isFinite(+s);
function zm(s) {
  var g;
  const r = {}, h = Number.isInteger(s == null ? void 0 : s.count) ? Math.max(15, Math.min(ai, s.count)) : 15, c = Number.isInteger(s == null ? void 0 : s.width) ? Math.max(8, Math.min(Gt.length, s.width)) : 8;
  for (let E = 1; E <= h; E++)
    for (const _ of Gt.slice(0, c)) {
      const C = _ + E, A = (g = s == null ? void 0 : s.cells) == null ? void 0 : g[C];
      typeof A == "string" && A.length <= Gc && A && (r[C] = A);
    }
  return { count: h, width: c, cells: r };
}
function Em(s) {
  const r = s.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`), h = {};
  let c = 1, g = 0, E = 0, _ = "", C = !1, A = !1;
  for (let S = 0; S <= r.length; S++) {
    const p = r[S];
    if (_.length > Gc)
      throw Error("A field exceeds 4,096 characters.");
    if (C) {
      if (p === void 0) throw Error("Unclosed quoted field.");
      p !== '"' ? _ += p : r[S + 1] === '"' ? (_ += '"', S++) : (C = !1, A = !0);
    } else if (p === void 0 || p === "," || p === `
`) {
      if (p === void 0 && S > 0 && r[S - 1] === `
`) break;
      if (g >= Gt.length || c > ai)
        throw Error("CSV exceeds 200 rows or 26 columns.");
      _ && (h[Gt[g] + c] = _), E = Math.max(E, ++g), p === `
` && (c++, g = 0), _ = "", A = !1;
    } else if (p === '"' && !_ && !A) C = !0;
    else {
      if (A || p === '"')
        throw Error("Unexpected character in row " + c + ".");
      _ += p;
    }
  }
  if (!Object.keys(h).length) throw Error("CSV contains no values.");
  return {
    cells: h,
    count: Math.max(15, c - (r.endsWith(`
`) ? 1 : 0)),
    width: Math.max(8, E)
  };
}
function Am(s, r, h) {
  const c = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set();
  let E = 1e6;
  function _(C) {
    var vl;
    const A = s[C] || "";
    if (!A.startsWith("=")) return A;
    if (c.has(C)) return c.get(C);
    if (g.has(C)) return "#CYCLE";
    if (g.size >= 128) return "#DEPTH";
    const S = /^=(SUM|AVERAGE|COUNT|MIN|MAX)\(\s*([A-Z])(\d+)\s*:\s*([A-Z])(\d+)\s*\)$/i.exec(
      A.trim().toUpperCase()
    );
    if (!S) return "#FORMULA";
    const [, p, O, B, G, j] = S;
    if (+B < 1 || +j > r || +j < +B || O > G || Gt.indexOf(G) >= h)
      return "#RANGE";
    g.add(C);
    function Q(fl) {
      return g.delete(C), c.set(C, fl), fl;
    }
    let F = 0, I = 0, ml = 1 / 0, ul = -1 / 0;
    for (let fl = +B; fl <= +j; fl++)
      for (let Z = Gt.indexOf(O); Z <= Gt.indexOf(G); Z++) {
        if (--E < 0) return Q("#LIMIT");
        const w = Gt[Z] + fl, $ = _(w);
        if ((vl = s[w]) != null && vl.startsWith("=") && $.startsWith("#"))
          return Q($);
        yv($) && (I++, F += +$, ml = Math.min(ml, +$), ul = Math.max(ul, +$));
      }
    if (p === "AVERAGE" && !I) return Q("#DIV/0!");
    const il = {
      SUM: F,
      COUNT: I,
      AVERAGE: F / I,
      MIN: I ? ml : 0,
      MAX: I ? ul : 0
    }[p];
    return Q(
      Number.isFinite(il) ? String(+il.toPrecision(14)) : "#NUM!"
    );
  }
  return _;
}
function Tm({ project: s }) {
  const [{ cells: r, count: h, width: c }, g] = tl.useState(
    () => zm(s == null ? void 0 : s.data)
  ), [E, _] = tl.useState(""), [C, A] = tl.useState(""), S = Am(r, h, c), p = Gt.slice(0, c).split(""), O = Array.from(
    { length: h },
    (B, G) => p.map((j) => j + (G + 1))
  );
  return /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsx(
      jc,
      {
        app: 2,
        project: s,
        capture: () => ({ cells: r, count: h, width: c })
      }
    ),
    /* @__PURE__ */ H.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ H.jsxs("label", { children: [
        "Import CSV",
        " ",
        /* @__PURE__ */ H.jsx(
          "input",
          {
            type: "file",
            accept: ".csv,text/csv",
            "aria-label": "Import CSV",
            onChange: async (B) => {
              var j;
              const G = (j = B.target.files) == null ? void 0 : j[0];
              if (B.target.value = "", !!G)
                try {
                  if (G.size > 2e6)
                    throw Error("Choose a CSV up to 2 MB.");
                  const Q = Em(await G.text());
                  if (Object.values(r).some(Boolean) && !confirm(
                    "Replace this sheet with the imported CSV? Unsaved changes will be lost."
                  ))
                    return;
                  g(Q), A("Imported " + G.name);
                } catch (Q) {
                  A(String(Q));
                }
            }
          }
        )
      ] }),
      /* @__PURE__ */ H.jsx(
        "button",
        {
          disabled: h >= ai,
          onClick: () => g({ cells: r, width: c, count: Math.min(ai, h + 10) }),
          children: "Add rows"
        }
      ),
      /* @__PURE__ */ H.jsx(
        "button",
        {
          disabled: c >= Gt.length,
          onClick: () => g({ cells: r, count: h, width: c + 1 }),
          children: "Add column"
        }
      )
    ] }),
    /* @__PURE__ */ H.jsx("small", { role: "status", children: C }),
    /* @__PURE__ */ H.jsx("p", { style: { margin: "6px 0" }, children: "Try =SUM(A1:B4), AVERAGE, MIN, MAX or COUNT. CSV exports values." }),
    /* @__PURE__ */ H.jsx("div", { style: { minHeight: 24 }, children: E ? /* @__PURE__ */ H.jsxs("strong", { style: { fontSize: 14, letterSpacing: 0 }, children: [
      E,
      " · ",
      S(E).slice(0, 60) || "Empty"
    ] }) : "Click to edit. Enter moves down." }),
    /* @__PURE__ */ H.jsx("div", { style: { overflow: "auto", maxHeight: 370 }, children: /* @__PURE__ */ H.jsxs("table", { children: [
      /* @__PURE__ */ H.jsx(
        "thead",
        {
          style: {
            position: "sticky",
            top: 0,
            background: "#264367",
            color: "white"
          },
          children: /* @__PURE__ */ H.jsxs("tr", { children: [
            /* @__PURE__ */ H.jsx("th", {}),
            p.map((B) => /* @__PURE__ */ H.jsx("th", { children: B }, B))
          ] })
        }
      ),
      /* @__PURE__ */ H.jsx("tbody", { children: O.map((B, G) => /* @__PURE__ */ H.jsxs("tr", { children: [
        /* @__PURE__ */ H.jsx("th", { children: G + 1 }),
        B.map((j) => /* @__PURE__ */ H.jsx("td", { children: /* @__PURE__ */ H.jsx(
          "input",
          {
            "aria-label": j,
            maxLength: Gc,
            title: r[j] || j,
            onFocus: () => _(j),
            onBlur: () => _(""),
            onKeyDown: (Q) => {
              if (Q.key === "Enter") {
                Q.preventDefault();
                const F = G + (Q.shiftKey ? -1 : 1), I = Q.currentTarget.closest("table").querySelector(
                  'input[aria-label="' + j[0] + (F + 1) + '"]'
                );
                I ? I.focus() : Q.currentTarget.blur();
              }
            },
            value: E === j ? r[j] || "" : S(j),
            onChange: (Q) => g({
              width: c,
              count: h,
              cells: { ...r, [j]: Q.target.value }
            })
          }
        ) }, j))
      ] }, G)) })
    ] }) }),
    /* @__PURE__ */ H.jsx(
      Ye,
      {
        make: async () => [
          new Blob(
            [
              O.map(
                (B) => B.map((G) => {
                  const j = S(G);
                  return '"' + (/^\s*[=+@-]/.test(j) && !yv(j) ? "'" : "") + j.replaceAll('"', '""') + '"';
                }).join(",")
              ).join(`\r
`)
            ],
            { type: "text/csv" }
          ),
          "Sheet.csv"
        ]
      }
    )
  ] });
}
function Ye({ make: s }) {
  const [r, h] = tl.useState(""), [c, g] = tl.useState(!1);
  async function E(_) {
    g(!0), h("Preparing…");
    try {
      const [C, A] = await s();
      if (!(C != null && C.size)) throw Error("Empty file");
      if (_) {
        if (!await modify((S) => S.add({ blob: C, name: A, bin: !1 })))
          throw Error("Could not save");
        h("Saved in File Explorer");
      } else
        download(C, A), h(A + " ready");
    } catch (C) {
      h(String(C));
    } finally {
      g(!1);
    }
  }
  return /* @__PURE__ */ H.jsxs("footer", { children: [
    /* @__PURE__ */ H.jsx("small", { role: "status", children: r }),
    /* @__PURE__ */ H.jsx("button", { disabled: c, onClick: () => E(!0), children: "Save copy" }),
    /* @__PURE__ */ H.jsx("button", { className: "primary", disabled: c, onClick: () => E(!1), children: "Download" })
  ] });
}
function nv(s, r = "image/png", h = 1) {
  return new Promise(
    (c, g) => s.toBlob(
      (E) => E ? c(E) : g(Error("Export failed")),
      r,
      h
    )
  );
}
function pm() {
  const [s, r] = tl.useState(), [h, c] = tl.useState(800), [g, E] = tl.useState(80), [_, C] = tl.useState(0), [A, S] = tl.useState(""), p = tl.useRef(null);
  return tl.useEffect(() => () => s == null ? void 0 : s.close(), [s]), tl.useEffect(() => {
    if (!s) return;
    const O = p.current, B = Math.min(4096, Math.max(1, h)), G = Math.max(1, Math.round(B * s.height / s.width)), j = _ / 100;
    if (G > 4096) {
      O.width = 0, S("Reduce width to keep height under 4096 px");
      return;
    }
    O.width = B, O.height = G;
    const Q = O.getContext("2d");
    Q.fillStyle = "white", Q.fillRect(0, 0, B, G), Q.drawImage(
      s,
      s.width * j,
      s.height * j,
      s.width * (1 - 2 * j),
      s.height * (1 - 2 * j),
      0,
      0,
      B,
      G
    );
    let F = !0;
    return nv(O, "image/jpeg", g / 100).then((I) => {
      F && S(B + " × " + G + " · " + Math.ceil(I.size / 1024) + " KB JPEG");
    }), () => {
      F = !1;
    };
  }, [s, h, g, _]), /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsx(
      "input",
      {
        type: "file",
        "aria-label": "Choose image",
        accept: "image/png,image/jpeg,image/webp",
        onChange: async (O) => {
          const B = O.target.files[0];
          if (B)
            try {
              const G = await createImageBitmap(B);
              r(G), c(Math.min(2048, G.width)), C(0);
            } catch {
              S("Cannot decode image"), r(void 0);
            }
        }
      }
    ),
    s && /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
      /* @__PURE__ */ H.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ H.jsxs("label", { children: [
          "Width",
          " ",
          /* @__PURE__ */ H.jsx(
            "input",
            {
              type: "number",
              min: "1",
              max: "4096",
              value: h,
              onChange: (O) => c(+O.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ H.jsxs("label", { children: [
          "Centre crop ",
          _,
          "%",
          " ",
          /* @__PURE__ */ H.jsx(
            "input",
            {
              type: "range",
              max: "45",
              value: _,
              onChange: (O) => C(+O.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ H.jsxs("label", { children: [
          "Quality ",
          g,
          "%",
          " ",
          /* @__PURE__ */ H.jsx(
            "input",
            {
              type: "range",
              min: "5",
              max: "100",
              value: g,
              onChange: (O) => E(+O.target.value)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ H.jsx("canvas", { ref: p })
    ] }),
    /* @__PURE__ */ H.jsx("p", { children: A }),
    s && /* @__PURE__ */ H.jsx(
      Ye,
      {
        make: async () => [
          await nv(p.current, "image/jpeg", g / 100),
          "Image.jpg"
        ]
      }
    )
  ] });
}
function Mm() {
  const [s, r] = tl.useState([]), [h, c] = tl.useState(""), [g, E] = tl.useState("");
  return /* @__PURE__ */ H.jsxs(H.Fragment, { children: [
    /* @__PURE__ */ H.jsx("p", { children: "Combine PDFs in the order shown. Select pages across the combined document." }),
    /* @__PURE__ */ H.jsx(
      "input",
      {
        type: "file",
        "aria-label": "Add PDFs",
        accept: "application/pdf",
        multiple: !0,
        onChange: (_) => {
          r([...s, ...Array.from(_.target.files)]), _.target.value = "";
        }
      }
    ),
    s.map((_, C) => /* @__PURE__ */ H.jsxs("div", { children: [
      C + 1,
      ". ",
      _.name,
      " ",
      /* @__PURE__ */ H.jsx("button", { onClick: () => r(s.filter((A, S) => C !== S)), children: "Remove" })
    ] }, C)),
    /* @__PURE__ */ H.jsxs("label", { children: [
      "Pages",
      /* @__PURE__ */ H.jsx(
        "input",
        {
          placeholder: "All pages or 1,3-5,2",
          value: g,
          onChange: (_) => E(_.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ H.jsxs("label", { children: [
      "Footer annotation",
      /* @__PURE__ */ H.jsx(
        "input",
        {
          placeholder: "Optional text on every page",
          value: h,
          onChange: (_) => c(_.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ H.jsx(
      Ye,
      {
        make: async () => {
          if (!s.length) throw Error("Add a PDF first");
          const { PDFDocument: _ } = await import("./es.js"), C = await _.create(), A = await _.create();
          for (const p of s) {
            const O = await _.load(await p.arrayBuffer());
            for (const B of await C.copyPages(
              O,
              O.getPageIndices()
            ))
              C.addPage(B);
          }
          const S = g.trim() ? g.split(",").flatMap((p) => {
            if (!/^\d+(-\d+)?$/.test(p.trim()))
              throw Error("Invalid range");
            const [O, B = O] = p.split("-").map(Number);
            if (O < 1 || B < O || B > C.getPageCount())
              throw Error("Page out of range");
            return Array.from({ length: B - O + 1 }, (G, j) => j + O - 1);
          }) : C.getPageIndices();
          for (const p of await A.copyPages(C, S))
            A.addPage(p), h && p.drawText(h, { x: 16, y: 14, size: 10 });
          return [
            new Blob([new Uint8Array(await A.save())], {
              type: "application/pdf"
            }),
            "Document.pdf"
          ];
        }
      }
    )
  ] });
}
function _m(s, r, h) {
  const c = [null, bm, Tm, Mm, P1, pm, F1][r], g = $1.createRoot(s);
  return g.render(/* @__PURE__ */ H.jsx(c, { project: h })), () => g.unmount();
}
export {
  Ye as Output,
  _m as mount
};
