var zc = { exports: {} }, Ce = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qo;
function Hh() {
  if (qo) return Ce;
  qo = 1;
  var s = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(c, E, p) {
    var H = null;
    if (p !== void 0 && (H = "" + p), E.key !== void 0 && (H = "" + E.key), "key" in E) {
      p = {};
      for (var R in E)
        R !== "key" && (p[R] = E[R]);
    } else p = E;
    return E = p.ref, {
      $$typeof: s,
      type: c,
      key: H,
      ref: E !== void 0 ? E : null,
      props: p
    };
  }
  return Ce.Fragment = h, Ce.jsx = y, Ce.jsxs = y, Ce;
}
var Yo;
function Nh() {
  return Yo || (Yo = 1, zc.exports = Hh()), zc.exports;
}
var x = Nh(), Tc = { exports: {} }, I = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Go;
function Rh() {
  if (Go) return I;
  Go = 1;
  var s = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), E = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), H = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), B = Symbol.iterator;
  function K(o) {
    return o === null || typeof o != "object" ? null : (o = B && o[B] || o["@@iterator"], typeof o == "function" ? o : null);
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
  }, w = Object.assign, ol = {};
  function ul(o, U, q) {
    this.props = o, this.context = U, this.refs = ol, this.updater = q || j;
  }
  ul.prototype.isReactComponent = {}, ul.prototype.setState = function(o, U) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, U, "setState");
  }, ul.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function dl() {
  }
  dl.prototype = ul.prototype;
  function il(o, U, q) {
    this.props = o, this.context = U, this.refs = ol, this.updater = q || j;
  }
  var G = il.prototype = new dl();
  G.constructor = il, w(G, ul.prototype), G.isPureReactComponent = !0;
  var P = Array.isArray;
  function tl() {
  }
  var Z = { H: null, A: null, T: null, S: null }, $ = Object.prototype.hasOwnProperty;
  function J(o, U, q) {
    var Y = q.ref;
    return {
      $$typeof: s,
      type: o,
      key: U,
      ref: Y !== void 0 ? Y : null,
      props: q
    };
  }
  function Cl(o, U) {
    return J(o.type, U, o.props);
  }
  function Yl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === s;
  }
  function Tl(o) {
    var U = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(q) {
      return U[q];
    });
  }
  var at = /\/+/g;
  function jl(o, U) {
    return typeof o == "object" && o !== null && o.key != null ? Tl("" + o.key) : U.toString(36);
  }
  function Hl(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(tl, tl) : (o.status = "pending", o.then(
          function(U) {
            o.status === "pending" && (o.status = "fulfilled", o.value = U);
          },
          function(U) {
            o.status === "pending" && (o.status = "rejected", o.reason = U);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function A(o, U, q, Y, L) {
    var k = typeof o;
    (k === "undefined" || k === "boolean") && (o = null);
    var rl = !1;
    if (o === null) rl = !0;
    else
      switch (k) {
        case "bigint":
        case "string":
        case "number":
          rl = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case s:
            case h:
              rl = !0;
              break;
            case O:
              return rl = o._init, A(
                rl(o._payload),
                U,
                q,
                Y,
                L
              );
          }
      }
    if (rl)
      return L = L(o), rl = Y === "" ? "." + jl(o, 0) : Y, P(L) ? (q = "", rl != null && (q = rl.replace(at, "$&/") + "/"), A(L, U, q, "", function(ea) {
        return ea;
      })) : L != null && (Yl(L) && (L = Cl(
        L,
        q + (L.key == null || o && o.key === L.key ? "" : ("" + L.key).replace(
          at,
          "$&/"
        ) + "/") + rl
      )), U.push(L)), 1;
    rl = 0;
    var Vl = Y === "" ? "." : Y + ":";
    if (P(o))
      for (var Nl = 0; Nl < o.length; Nl++)
        Y = o[Nl], k = Vl + jl(Y, Nl), rl += A(
          Y,
          U,
          q,
          k,
          L
        );
    else if (Nl = K(o), typeof Nl == "function")
      for (o = Nl.call(o), Nl = 0; !(Y = o.next()).done; )
        Y = Y.value, k = Vl + jl(Y, Nl++), rl += A(
          Y,
          U,
          q,
          k,
          L
        );
    else if (k === "object") {
      if (typeof o.then == "function")
        return A(
          Hl(o),
          U,
          q,
          Y,
          L
        );
      throw U = String(o), Error(
        "Objects are not valid as a React child (found: " + (U === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : U) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return rl;
  }
  function N(o, U, q) {
    if (o == null) return o;
    var Y = [], L = 0;
    return A(o, Y, "", "", function(k) {
      return U.call(q, k, L++);
    }), Y;
  }
  function V(o) {
    if (o._status === -1) {
      var U = o._result;
      U = U(), U.then(
        function(q) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = q);
        },
        function(q) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = q);
        }
      ), o._status === -1 && (o._status = 0, o._result = U);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var el = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var U = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(U)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  }, gl = {
    map: N,
    forEach: function(o, U, q) {
      N(
        o,
        function() {
          U.apply(this, arguments);
        },
        q
      );
    },
    count: function(o) {
      var U = 0;
      return N(o, function() {
        U++;
      }), U;
    },
    toArray: function(o) {
      return N(o, function(U) {
        return U;
      }) || [];
    },
    only: function(o) {
      if (!Yl(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return I.Activity = T, I.Children = gl, I.Component = ul, I.Fragment = y, I.Profiler = E, I.PureComponent = il, I.StrictMode = c, I.Suspense = _, I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z, I.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return Z.H.useMemoCache(o);
    }
  }, I.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, I.cacheSignal = function() {
    return null;
  }, I.cloneElement = function(o, U, q) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var Y = w({}, o.props), L = o.key;
    if (U != null)
      for (k in U.key !== void 0 && (L = "" + U.key), U)
        !$.call(U, k) || k === "key" || k === "__self" || k === "__source" || k === "ref" && U.ref === void 0 || (Y[k] = U[k]);
    var k = arguments.length - 2;
    if (k === 1) Y.children = q;
    else if (1 < k) {
      for (var rl = Array(k), Vl = 0; Vl < k; Vl++)
        rl[Vl] = arguments[Vl + 2];
      Y.children = rl;
    }
    return J(o.type, L, Y);
  }, I.createContext = function(o) {
    return o = {
      $$typeof: H,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: p,
      _context: o
    }, o;
  }, I.createElement = function(o, U, q) {
    var Y, L = {}, k = null;
    if (U != null)
      for (Y in U.key !== void 0 && (k = "" + U.key), U)
        $.call(U, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (L[Y] = U[Y]);
    var rl = arguments.length - 2;
    if (rl === 1) L.children = q;
    else if (1 < rl) {
      for (var Vl = Array(rl), Nl = 0; Nl < rl; Nl++)
        Vl[Nl] = arguments[Nl + 2];
      L.children = Vl;
    }
    if (o && o.defaultProps)
      for (Y in rl = o.defaultProps, rl)
        L[Y] === void 0 && (L[Y] = rl[Y]);
    return J(o, k, L);
  }, I.createRef = function() {
    return { current: null };
  }, I.forwardRef = function(o) {
    return { $$typeof: R, render: o };
  }, I.isValidElement = Yl, I.lazy = function(o) {
    return {
      $$typeof: O,
      _payload: { _status: -1, _result: o },
      _init: V
    };
  }, I.memo = function(o, U) {
    return {
      $$typeof: d,
      type: o,
      compare: U === void 0 ? null : U
    };
  }, I.startTransition = function(o) {
    var U = Z.T, q = {};
    Z.T = q;
    try {
      var Y = o(), L = Z.S;
      L !== null && L(q, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(tl, el);
    } catch (k) {
      el(k);
    } finally {
      U !== null && q.types !== null && (U.types = q.types), Z.T = U;
    }
  }, I.unstable_useCacheRefresh = function() {
    return Z.H.useCacheRefresh();
  }, I.use = function(o) {
    return Z.H.use(o);
  }, I.useActionState = function(o, U, q) {
    return Z.H.useActionState(o, U, q);
  }, I.useCallback = function(o, U) {
    return Z.H.useCallback(o, U);
  }, I.useContext = function(o) {
    return Z.H.useContext(o);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(o, U) {
    return Z.H.useDeferredValue(o, U);
  }, I.useEffect = function(o, U) {
    return Z.H.useEffect(o, U);
  }, I.useEffectEvent = function(o) {
    return Z.H.useEffectEvent(o);
  }, I.useId = function() {
    return Z.H.useId();
  }, I.useImperativeHandle = function(o, U, q) {
    return Z.H.useImperativeHandle(o, U, q);
  }, I.useInsertionEffect = function(o, U) {
    return Z.H.useInsertionEffect(o, U);
  }, I.useLayoutEffect = function(o, U) {
    return Z.H.useLayoutEffect(o, U);
  }, I.useMemo = function(o, U) {
    return Z.H.useMemo(o, U);
  }, I.useOptimistic = function(o, U) {
    return Z.H.useOptimistic(o, U);
  }, I.useReducer = function(o, U, q) {
    return Z.H.useReducer(o, U, q);
  }, I.useRef = function(o) {
    return Z.H.useRef(o);
  }, I.useState = function(o) {
    return Z.H.useState(o);
  }, I.useSyncExternalStore = function(o, U, q) {
    return Z.H.useSyncExternalStore(
      o,
      U,
      q
    );
  }, I.useTransition = function() {
    return Z.H.useTransition();
  }, I.version = "19.2.4", I;
}
var Xo;
function Nc() {
  return Xo || (Xo = 1, Tc.exports = Rh()), Tc.exports;
}
var yl = Nc(), Ec = { exports: {} }, He = {}, Ac = { exports: {} }, pc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qo;
function xh() {
  return Qo || (Qo = 1, (function(s) {
    function h(A, N) {
      var V = A.length;
      A.push(N);
      l: for (; 0 < V; ) {
        var el = V - 1 >>> 1, gl = A[el];
        if (0 < E(gl, N))
          A[el] = N, A[V] = gl, V = el;
        else break l;
      }
    }
    function y(A) {
      return A.length === 0 ? null : A[0];
    }
    function c(A) {
      if (A.length === 0) return null;
      var N = A[0], V = A.pop();
      if (V !== N) {
        A[0] = V;
        l: for (var el = 0, gl = A.length, o = gl >>> 1; el < o; ) {
          var U = 2 * (el + 1) - 1, q = A[U], Y = U + 1, L = A[Y];
          if (0 > E(q, V))
            Y < gl && 0 > E(L, q) ? (A[el] = L, A[Y] = V, el = Y) : (A[el] = q, A[U] = V, el = U);
          else if (Y < gl && 0 > E(L, V))
            A[el] = L, A[Y] = V, el = Y;
          else break l;
        }
      }
      return N;
    }
    function E(A, N) {
      var V = A.sortIndex - N.sortIndex;
      return V !== 0 ? V : A.id - N.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      s.unstable_now = function() {
        return p.now();
      };
    } else {
      var H = Date, R = H.now();
      s.unstable_now = function() {
        return H.now() - R;
      };
    }
    var _ = [], d = [], O = 1, T = null, B = 3, K = !1, j = !1, w = !1, ol = !1, ul = typeof setTimeout == "function" ? setTimeout : null, dl = typeof clearTimeout == "function" ? clearTimeout : null, il = typeof setImmediate < "u" ? setImmediate : null;
    function G(A) {
      for (var N = y(d); N !== null; ) {
        if (N.callback === null) c(d);
        else if (N.startTime <= A)
          c(d), N.sortIndex = N.expirationTime, h(_, N);
        else break;
        N = y(d);
      }
    }
    function P(A) {
      if (w = !1, G(A), !j)
        if (y(_) !== null)
          j = !0, tl || (tl = !0, Tl());
        else {
          var N = y(d);
          N !== null && Hl(P, N.startTime - A);
        }
    }
    var tl = !1, Z = -1, $ = 5, J = -1;
    function Cl() {
      return ol ? !0 : !(s.unstable_now() - J < $);
    }
    function Yl() {
      if (ol = !1, tl) {
        var A = s.unstable_now();
        J = A;
        var N = !0;
        try {
          l: {
            j = !1, w && (w = !1, dl(Z), Z = -1), K = !0;
            var V = B;
            try {
              t: {
                for (G(A), T = y(_); T !== null && !(T.expirationTime > A && Cl()); ) {
                  var el = T.callback;
                  if (typeof el == "function") {
                    T.callback = null, B = T.priorityLevel;
                    var gl = el(
                      T.expirationTime <= A
                    );
                    if (A = s.unstable_now(), typeof gl == "function") {
                      T.callback = gl, G(A), N = !0;
                      break t;
                    }
                    T === y(_) && c(_), G(A);
                  } else c(_);
                  T = y(_);
                }
                if (T !== null) N = !0;
                else {
                  var o = y(d);
                  o !== null && Hl(
                    P,
                    o.startTime - A
                  ), N = !1;
                }
              }
              break l;
            } finally {
              T = null, B = V, K = !1;
            }
            N = void 0;
          }
        } finally {
          N ? Tl() : tl = !1;
        }
      }
    }
    var Tl;
    if (typeof il == "function")
      Tl = function() {
        il(Yl);
      };
    else if (typeof MessageChannel < "u") {
      var at = new MessageChannel(), jl = at.port2;
      at.port1.onmessage = Yl, Tl = function() {
        jl.postMessage(null);
      };
    } else
      Tl = function() {
        ul(Yl, 0);
      };
    function Hl(A, N) {
      Z = ul(function() {
        A(s.unstable_now());
      }, N);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, s.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < A ? Math.floor(1e3 / A) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, s.unstable_next = function(A) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var N = 3;
          break;
        default:
          N = B;
      }
      var V = B;
      B = N;
      try {
        return A();
      } finally {
        B = V;
      }
    }, s.unstable_requestPaint = function() {
      ol = !0;
    }, s.unstable_runWithPriority = function(A, N) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var V = B;
      B = A;
      try {
        return N();
      } finally {
        B = V;
      }
    }, s.unstable_scheduleCallback = function(A, N, V) {
      var el = s.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? el + V : el) : V = el, A) {
        case 1:
          var gl = -1;
          break;
        case 2:
          gl = 250;
          break;
        case 5:
          gl = 1073741823;
          break;
        case 4:
          gl = 1e4;
          break;
        default:
          gl = 5e3;
      }
      return gl = V + gl, A = {
        id: O++,
        callback: N,
        priorityLevel: A,
        startTime: V,
        expirationTime: gl,
        sortIndex: -1
      }, V > el ? (A.sortIndex = V, h(d, A), y(_) === null && A === y(d) && (w ? (dl(Z), Z = -1) : w = !0, Hl(P, V - el))) : (A.sortIndex = gl, h(_, A), j || K || (j = !0, tl || (tl = !0, Tl()))), A;
    }, s.unstable_shouldYield = Cl, s.unstable_wrapCallback = function(A) {
      var N = B;
      return function() {
        var V = B;
        B = N;
        try {
          return A.apply(this, arguments);
        } finally {
          B = V;
        }
      };
    };
  })(pc)), pc;
}
var Zo;
function jh() {
  return Zo || (Zo = 1, Ac.exports = xh()), Ac.exports;
}
var _c = { exports: {} }, Pl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vo;
function Bh() {
  if (Vo) return Pl;
  Vo = 1;
  var s = Nc();
  function h(_) {
    var d = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        d += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + _ + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var c = {
    d: {
      f: y,
      r: function() {
        throw Error(h(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, E = Symbol.for("react.portal");
  function p(_, d, O) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: E,
      key: T == null ? null : "" + T,
      children: _,
      containerInfo: d,
      implementation: O
    };
  }
  var H = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(_, d) {
    if (_ === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return Pl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, Pl.createPortal = function(_, d) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(h(299));
    return p(_, d, null, O);
  }, Pl.flushSync = function(_) {
    var d = H.T, O = c.p;
    try {
      if (H.T = null, c.p = 2, _) return _();
    } finally {
      H.T = d, c.p = O, c.d.f();
    }
  }, Pl.preconnect = function(_, d) {
    typeof _ == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, c.d.C(_, d));
  }, Pl.prefetchDNS = function(_) {
    typeof _ == "string" && c.d.D(_);
  }, Pl.preinit = function(_, d) {
    if (typeof _ == "string" && d && typeof d.as == "string") {
      var O = d.as, T = R(O, d.crossOrigin), B = typeof d.integrity == "string" ? d.integrity : void 0, K = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      O === "style" ? c.d.S(
        _,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: T,
          integrity: B,
          fetchPriority: K
        }
      ) : O === "script" && c.d.X(_, {
        crossOrigin: T,
        integrity: B,
        fetchPriority: K,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, Pl.preinitModule = function(_, d) {
    if (typeof _ == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var O = R(
            d.as,
            d.crossOrigin
          );
          c.d.M(_, {
            crossOrigin: O,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0
          });
        }
      } else d == null && c.d.M(_);
  }, Pl.preload = function(_, d) {
    if (typeof _ == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var O = d.as, T = R(O, d.crossOrigin);
      c.d.L(_, O, {
        crossOrigin: T,
        integrity: typeof d.integrity == "string" ? d.integrity : void 0,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0,
        type: typeof d.type == "string" ? d.type : void 0,
        fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0,
        referrerPolicy: typeof d.referrerPolicy == "string" ? d.referrerPolicy : void 0,
        imageSrcSet: typeof d.imageSrcSet == "string" ? d.imageSrcSet : void 0,
        imageSizes: typeof d.imageSizes == "string" ? d.imageSizes : void 0,
        media: typeof d.media == "string" ? d.media : void 0
      });
    }
  }, Pl.preloadModule = function(_, d) {
    if (typeof _ == "string")
      if (d) {
        var O = R(d.as, d.crossOrigin);
        c.d.m(_, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: O,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0
        });
      } else c.d.m(_);
  }, Pl.requestFormReset = function(_) {
    c.d.r(_);
  }, Pl.unstable_batchedUpdates = function(_, d) {
    return _(d);
  }, Pl.useFormState = function(_, d, O) {
    return H.H.useFormState(_, d, O);
  }, Pl.useFormStatus = function() {
    return H.H.useHostTransitionStatus();
  }, Pl.version = "19.2.4", Pl;
}
var Lo;
function qh() {
  if (Lo) return _c.exports;
  Lo = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (h) {
        console.error(h);
      }
  }
  return s(), _c.exports = Bh(), _c.exports;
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
var Ko;
function Yh() {
  if (Ko) return He;
  Ko = 1;
  var s = jh(), h = Nc(), y = qh();
  function c(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function p(l) {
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
  function H(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function R(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(l) {
    if (p(l) !== l)
      throw Error(c(188));
  }
  function d(l) {
    var t = l.alternate;
    if (!t) {
      if (t = p(l), t === null) throw Error(c(188));
      return t !== l ? null : l;
    }
    for (var a = l, u = t; ; ) {
      var e = a.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (u = e.return, u !== null) {
          a = u;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === a) return _(e), l;
          if (n === u) return _(e), t;
          n = n.sibling;
        }
        throw Error(c(188));
      }
      if (a.return !== u.return) a = e, u = n;
      else {
        for (var f = !1, i = e.child; i; ) {
          if (i === a) {
            f = !0, a = e, u = n;
            break;
          }
          if (i === u) {
            f = !0, u = e, a = n;
            break;
          }
          i = i.sibling;
        }
        if (!f) {
          for (i = n.child; i; ) {
            if (i === a) {
              f = !0, a = n, u = e;
              break;
            }
            if (i === u) {
              f = !0, u = n, a = e;
              break;
            }
            i = i.sibling;
          }
          if (!f) throw Error(c(189));
        }
      }
      if (a.alternate !== u) throw Error(c(190));
    }
    if (a.tag !== 3) throw Error(c(188));
    return a.stateNode.current === a ? l : t;
  }
  function O(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = O(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  var T = Object.assign, B = Symbol.for("react.element"), K = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), w = Symbol.for("react.fragment"), ol = Symbol.for("react.strict_mode"), ul = Symbol.for("react.profiler"), dl = Symbol.for("react.consumer"), il = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), tl = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), J = Symbol.for("react.activity"), Cl = Symbol.for("react.memo_cache_sentinel"), Yl = Symbol.iterator;
  function Tl(l) {
    return l === null || typeof l != "object" ? null : (l = Yl && l[Yl] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var at = Symbol.for("react.client.reference");
  function jl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === at ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case w:
        return "Fragment";
      case ul:
        return "Profiler";
      case ol:
        return "StrictMode";
      case P:
        return "Suspense";
      case tl:
        return "SuspenseList";
      case J:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case j:
          return "Portal";
        case il:
          return l.displayName || "Context";
        case dl:
          return (l._context.displayName || "Context") + ".Consumer";
        case G:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Z:
          return t = l.displayName || null, t !== null ? t : jl(l.type) || "Memo";
        case $:
          t = l._payload, l = l._init;
          try {
            return jl(l(t));
          } catch {
          }
      }
    return null;
  }
  var Hl = Array.isArray, A = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, el = [], gl = -1;
  function o(l) {
    return { current: l };
  }
  function U(l) {
    0 > gl || (l.current = el[gl], el[gl] = null, gl--);
  }
  function q(l, t) {
    gl++, el[gl] = l.current, l.current = t;
  }
  var Y = o(null), L = o(null), k = o(null), rl = o(null);
  function Vl(l, t) {
    switch (q(k, t), q(L, l), q(Y, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? no(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = no(t), l = fo(t, l);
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
    U(Y), q(Y, l);
  }
  function Nl() {
    U(Y), U(L), U(k);
  }
  function ea(l) {
    l.memoizedState !== null && q(rl, l);
    var t = Y.current, a = fo(t, l.type);
    t !== a && (q(L, l), q(Y, a));
  }
  function Ha(l) {
    L.current === l && (U(Y), U(L)), rl.current === l && (U(rl), Me._currentValue = V);
  }
  var ka, Ia;
  function Ht(l) {
    if (ka === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ka = t && t[1] || "", Ia = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ka + l + Ia;
  }
  var af = !1;
  function uf(l, t) {
    if (!l || af) return "";
    af = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (z) {
                  var b = z;
                }
                Reflect.construct(l, [], C);
              } else {
                try {
                  C.call();
                } catch (z) {
                  b = z;
                }
                l.call(C.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                b = z;
              }
              (C = l()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (z) {
            if (z && b && typeof z.stack == "string")
              return [z.stack, b.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = u.DetermineComponentFrameRoot(), f = n[0], i = n[1];
      if (f && i) {
        var v = f.split(`
`), S = i.split(`
`);
        for (e = u = 0; u < v.length && !v[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; e < S.length && !S[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (u === v.length || e === S.length)
          for (u = v.length - 1, e = S.length - 1; 1 <= u && 0 <= e && v[u] !== S[e]; )
            e--;
        for (; 1 <= u && 0 <= e; u--, e--)
          if (v[u] !== S[e]) {
            if (u !== 1 || e !== 1)
              do
                if (u--, e--, 0 > e || v[u] !== S[e]) {
                  var M = `
` + v[u].replace(" at new ", " at ");
                  return l.displayName && M.includes("<anonymous>") && (M = M.replace("<anonymous>", l.displayName)), M;
                }
              while (1 <= u && 0 <= e);
            break;
          }
      }
    } finally {
      af = !1, Error.prepareStackTrace = a;
    }
    return (a = l ? l.displayName || l.name : "") ? Ht(a) : "";
  }
  function cr(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ht(l.type);
      case 16:
        return Ht("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ht("Suspense Fallback") : Ht("Suspense");
      case 19:
        return Ht("SuspenseList");
      case 0:
      case 15:
        return uf(l.type, !1);
      case 11:
        return uf(l.type.render, !1);
      case 1:
        return uf(l.type, !0);
      case 31:
        return Ht("Activity");
      default:
        return "";
    }
  }
  function Bc(l) {
    try {
      var t = "", a = null;
      do
        t += cr(l, a), a = l, l = l.return;
      while (l);
      return t;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var ef = Object.prototype.hasOwnProperty, nf = s.unstable_scheduleCallback, ff = s.unstable_cancelCallback, sr = s.unstable_shouldYield, vr = s.unstable_requestPaint, vt = s.unstable_now, or = s.unstable_getCurrentPriorityLevel, qc = s.unstable_ImmediatePriority, Yc = s.unstable_UserBlockingPriority, Be = s.unstable_NormalPriority, rr = s.unstable_LowPriority, Gc = s.unstable_IdlePriority, hr = s.log, mr = s.unstable_setDisableYieldValue, Yu = null, ot = null;
  function na(l) {
    if (typeof hr == "function" && mr(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(Yu, l);
      } catch {
      }
  }
  var rt = Math.clz32 ? Math.clz32 : gr, yr = Math.log, dr = Math.LN2;
  function gr(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (yr(l) / dr | 0) | 0;
  }
  var qe = 256, Ye = 262144, Ge = 4194304;
  function Na(l) {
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
  function Xe(l, t, a) {
    var u = l.pendingLanes;
    if (u === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var i = u & 134217727;
    return i !== 0 ? (u = i & ~n, u !== 0 ? e = Na(u) : (f &= i, f !== 0 ? e = Na(f) : a || (a = i & ~l, a !== 0 && (e = Na(a))))) : (i = u & ~n, i !== 0 ? e = Na(i) : f !== 0 ? e = Na(f) : a || (a = u & ~l, a !== 0 && (e = Na(a)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : e;
  }
  function Gu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Sr(l, t) {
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
  function Xc() {
    var l = Ge;
    return Ge <<= 1, (Ge & 62914560) === 0 && (Ge = 4194304), l;
  }
  function cf(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function Xu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function br(l, t, a, u, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
    var i = l.entanglements, v = l.expirationTimes, S = l.hiddenUpdates;
    for (a = f & ~a; 0 < a; ) {
      var M = 31 - rt(a), C = 1 << M;
      i[M] = 0, v[M] = -1;
      var b = S[M];
      if (b !== null)
        for (S[M] = null, M = 0; M < b.length; M++) {
          var z = b[M];
          z !== null && (z.lane &= -536870913);
        }
      a &= ~C;
    }
    u !== 0 && Qc(l, u, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function Qc(l, t, a) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var u = 31 - rt(t);
    l.entangledLanes |= t, l.entanglements[u] = l.entanglements[u] | 1073741824 | a & 261930;
  }
  function Zc(l, t) {
    var a = l.entangledLanes |= t;
    for (l = l.entanglements; a; ) {
      var u = 31 - rt(a), e = 1 << u;
      e & t | l[u] & t && (l[u] |= t), a &= ~e;
    }
  }
  function Vc(l, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : sf(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function sf(l) {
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
  function vf(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Lc() {
    var l = N.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Co(l.type));
  }
  function Kc(l, t) {
    var a = N.p;
    try {
      return N.p = l, t();
    } finally {
      N.p = a;
    }
  }
  var fa = Math.random().toString(36).slice(2), wl = "__reactFiber$" + fa, ut = "__reactProps$" + fa, Pa = "__reactContainer$" + fa, of = "__reactEvents$" + fa, zr = "__reactListeners$" + fa, Tr = "__reactHandles$" + fa, Jc = "__reactResources$" + fa, Qu = "__reactMarker$" + fa;
  function rf(l) {
    delete l[wl], delete l[ut], delete l[of], delete l[zr], delete l[Tr];
  }
  function lu(l) {
    var t = l[wl];
    if (t) return t;
    for (var a = l.parentNode; a; ) {
      if (t = a[Pa] || a[wl]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (l = ho(l); l !== null; ) {
            if (a = l[wl]) return a;
            l = ho(l);
          }
        return t;
      }
      l = a, a = l.parentNode;
    }
    return null;
  }
  function tu(l) {
    if (l = l[wl] || l[Pa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Zu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(c(33));
  }
  function au(l) {
    var t = l[Jc];
    return t || (t = l[Jc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Kl(l) {
    l[Qu] = !0;
  }
  var wc = /* @__PURE__ */ new Set(), Wc = {};
  function Ra(l, t) {
    uu(l, t), uu(l + "Capture", t);
  }
  function uu(l, t) {
    for (Wc[l] = t, l = 0; l < t.length; l++)
      wc.add(t[l]);
  }
  var Er = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $c = {}, Fc = {};
  function Ar(l) {
    return ef.call(Fc, l) ? !0 : ef.call($c, l) ? !1 : Er.test(l) ? Fc[l] = !0 : ($c[l] = !0, !1);
  }
  function Qe(l, t, a) {
    if (Ar(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var u = t.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + a);
      }
  }
  function Ze(l, t, a) {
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
  function Gt(l, t, a, u) {
    if (u === null) l.removeAttribute(a);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, "" + u);
    }
  }
  function Tt(l) {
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
  function kc(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function pr(l, t, a) {
    var u = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var e = u.get, n = u.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          a = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(f) {
          a = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function hf(l) {
    if (!l._valueTracker) {
      var t = kc(l) ? "checked" : "value";
      l._valueTracker = pr(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Ic(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), u = "";
    return l && (u = kc(l) ? l.checked ? "true" : "false" : l.value), l = u, l !== a ? (t.setValue(l), !0) : !1;
  }
  function Ve(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var _r = /[\n"\\]/g;
  function Et(l) {
    return l.replace(
      _r,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mf(l, t, a, u, e, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Tt(t)) : l.value !== "" + Tt(t) && (l.value = "" + Tt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? yf(l, f, Tt(t)) : a != null ? yf(l, f, Tt(a)) : u != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + Tt(i) : l.removeAttribute("name");
  }
  function Pc(l, t, a, u, e, n, f, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        hf(l);
        return;
      }
      a = a != null ? "" + Tt(a) : "", t = t != null ? "" + Tt(t) : a, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    u = u ?? e, u = typeof u != "function" && typeof u != "symbol" && !!u, l.checked = i ? l.checked : !!u, l.defaultChecked = !!u, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), hf(l);
  }
  function yf(l, t, a) {
    t === "number" && Ve(l.ownerDocument) === l || l.defaultValue === "" + a || (l.defaultValue = "" + a);
  }
  function eu(l, t, a, u) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < a.length; e++)
        t["$" + a[e]] = !0;
      for (a = 0; a < l.length; a++)
        e = t.hasOwnProperty("$" + l[a].value), l[a].selected !== e && (l[a].selected = e), e && u && (l[a].defaultSelected = !0);
    } else {
      for (a = "" + Tt(a), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === a) {
          l[e].selected = !0, u && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function l0(l, t, a) {
    if (t != null && (t = "" + Tt(t), t !== l.value && (l.value = t), a == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + Tt(a) : "";
  }
  function t0(l, t, a, u) {
    if (t == null) {
      if (u != null) {
        if (a != null) throw Error(c(92));
        if (Hl(u)) {
          if (1 < u.length) throw Error(c(93));
          u = u[0];
        }
        a = u;
      }
      a == null && (a = ""), t = a;
    }
    a = Tt(t), l.defaultValue = a, u = l.textContent, u === a && u !== "" && u !== null && (l.value = u), hf(l);
  }
  function nu(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Mr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function a0(l, t, a) {
    var u = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? u ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : u ? l.setProperty(t, a) : typeof a != "number" || a === 0 || Mr.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px";
  }
  function u0(l, t, a) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (l = l.style, a != null) {
      for (var u in a)
        !a.hasOwnProperty(u) || t != null && t.hasOwnProperty(u) || (u.indexOf("--") === 0 ? l.setProperty(u, "") : u === "float" ? l.cssFloat = "" : l[u] = "");
      for (var e in t)
        u = t[e], t.hasOwnProperty(e) && a[e] !== u && a0(l, e, u);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && a0(l, n, t[n]);
  }
  function df(l) {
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
  var Or = /* @__PURE__ */ new Map([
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
  ]), Dr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Le(l) {
    return Dr.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Xt() {
  }
  var gf = null;
  function Sf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var fu = null, iu = null;
  function e0(l) {
    var t = tu(l);
    if (t && (l = t.stateNode)) {
      var a = l[ut] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (mf(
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
              'input[name="' + Et(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var u = a[t];
              if (u !== l && u.form === l.form) {
                var e = u[ut] || null;
                if (!e) throw Error(c(90));
                mf(
                  u,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              u = a[t], u.form === l.form && Ic(u);
          }
          break l;
        case "textarea":
          l0(l, a.value, a.defaultValue);
          break l;
        case "select":
          t = a.value, t != null && eu(l, !!a.multiple, t, !1);
      }
    }
  }
  var bf = !1;
  function n0(l, t, a) {
    if (bf) return l(t, a);
    bf = !0;
    try {
      var u = l(t);
      return u;
    } finally {
      if (bf = !1, (fu !== null || iu !== null) && (Nn(), fu && (t = fu, l = iu, iu = fu = null, e0(t), l)))
        for (t = 0; t < l.length; t++) e0(l[t]);
    }
  }
  function Vu(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var u = a[ut] || null;
    if (u === null) return null;
    a = u[t];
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
        (u = !u.disabled) || (l = l.type, u = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !u;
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
  var Qt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zf = !1;
  if (Qt)
    try {
      var Lu = {};
      Object.defineProperty(Lu, "passive", {
        get: function() {
          zf = !0;
        }
      }), window.addEventListener("test", Lu, Lu), window.removeEventListener("test", Lu, Lu);
    } catch {
      zf = !1;
    }
  var ia = null, Tf = null, Ke = null;
  function f0() {
    if (Ke) return Ke;
    var l, t = Tf, a = t.length, u, e = "value" in ia ? ia.value : ia.textContent, n = e.length;
    for (l = 0; l < a && t[l] === e[l]; l++) ;
    var f = a - l;
    for (u = 1; u <= f && t[a - u] === e[n - u]; u++) ;
    return Ke = e.slice(l, 1 < u ? 1 - u : void 0);
  }
  function Je(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function we() {
    return !0;
  }
  function i0() {
    return !1;
  }
  function et(l) {
    function t(a, u, e, n, f) {
      this._reactName = a, this._targetInst = e, this.type = u, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (a = l[i], this[i] = a ? a(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? we : i0, this.isPropagationStopped = i0, this;
    }
    return T(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = we);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = we);
      },
      persist: function() {
      },
      isPersistent: we
    }), t;
  }
  var xa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, We = et(xa), Ku = T({}, xa, { view: 0, detail: 0 }), Ur = et(Ku), Ef, Af, Ju, $e = T({}, Ku, {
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
    getModifierState: _f,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ju && (Ju && l.type === "mousemove" ? (Ef = l.screenX - Ju.screenX, Af = l.screenY - Ju.screenY) : Af = Ef = 0, Ju = l), Ef);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : Af;
    }
  }), c0 = et($e), Cr = T({}, $e, { dataTransfer: 0 }), Hr = et(Cr), Nr = T({}, Ku, { relatedTarget: 0 }), pf = et(Nr), Rr = T({}, xa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), xr = et(Rr), jr = T({}, xa, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Br = et(jr), qr = T({}, xa, { data: 0 }), s0 = et(qr), Yr = {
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
  }, Gr = {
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
  }, Xr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Qr(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Xr[l]) ? !!t[l] : !1;
  }
  function _f() {
    return Qr;
  }
  var Zr = T({}, Ku, {
    key: function(l) {
      if (l.key) {
        var t = Yr[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Je(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Gr[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _f,
    charCode: function(l) {
      return l.type === "keypress" ? Je(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Je(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Vr = et(Zr), Lr = T({}, $e, {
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
  }), v0 = et(Lr), Kr = T({}, Ku, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _f
  }), Jr = et(Kr), wr = T({}, xa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wr = et(wr), $r = T({}, $e, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Fr = et($r), kr = T({}, xa, {
    newState: 0,
    oldState: 0
  }), Ir = et(kr), Pr = [9, 13, 27, 32], Mf = Qt && "CompositionEvent" in window, wu = null;
  Qt && "documentMode" in document && (wu = document.documentMode);
  var l1 = Qt && "TextEvent" in window && !wu, o0 = Qt && (!Mf || wu && 8 < wu && 11 >= wu), r0 = " ", h0 = !1;
  function m0(l, t) {
    switch (l) {
      case "keyup":
        return Pr.indexOf(t.keyCode) !== -1;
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
  function y0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var cu = !1;
  function t1(l, t) {
    switch (l) {
      case "compositionend":
        return y0(t);
      case "keypress":
        return t.which !== 32 ? null : (h0 = !0, r0);
      case "textInput":
        return l = t.data, l === r0 && h0 ? null : l;
      default:
        return null;
    }
  }
  function a1(l, t) {
    if (cu)
      return l === "compositionend" || !Mf && m0(l, t) ? (l = f0(), Ke = Tf = ia = null, cu = !1, l) : null;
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
        return o0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var u1 = {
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
  function d0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!u1[l.type] : t === "textarea";
  }
  function g0(l, t, a, u) {
    fu ? iu ? iu.push(u) : iu = [u] : fu = u, t = Gn(t, "onChange"), 0 < t.length && (a = new We(
      "onChange",
      "change",
      null,
      a,
      u
    ), l.push({ event: a, listeners: t }));
  }
  var Wu = null, $u = null;
  function e1(l) {
    Pv(l, 0);
  }
  function Fe(l) {
    var t = Zu(l);
    if (Ic(t)) return l;
  }
  function S0(l, t) {
    if (l === "change") return t;
  }
  var b0 = !1;
  if (Qt) {
    var Of;
    if (Qt) {
      var Df = "oninput" in document;
      if (!Df) {
        var z0 = document.createElement("div");
        z0.setAttribute("oninput", "return;"), Df = typeof z0.oninput == "function";
      }
      Of = Df;
    } else Of = !1;
    b0 = Of && (!document.documentMode || 9 < document.documentMode);
  }
  function T0() {
    Wu && (Wu.detachEvent("onpropertychange", E0), $u = Wu = null);
  }
  function E0(l) {
    if (l.propertyName === "value" && Fe($u)) {
      var t = [];
      g0(
        t,
        $u,
        l,
        Sf(l)
      ), n0(e1, t);
    }
  }
  function n1(l, t, a) {
    l === "focusin" ? (T0(), Wu = t, $u = a, Wu.attachEvent("onpropertychange", E0)) : l === "focusout" && T0();
  }
  function f1(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Fe($u);
  }
  function i1(l, t) {
    if (l === "click") return Fe(t);
  }
  function c1(l, t) {
    if (l === "input" || l === "change")
      return Fe(t);
  }
  function s1(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : s1;
  function Fu(l, t) {
    if (ht(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(l), u = Object.keys(t);
    if (a.length !== u.length) return !1;
    for (u = 0; u < a.length; u++) {
      var e = a[u];
      if (!ef.call(t, e) || !ht(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function A0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function p0(l, t) {
    var a = A0(l);
    l = 0;
    for (var u; a; ) {
      if (a.nodeType === 3) {
        if (u = l + a.textContent.length, l <= t && u >= t)
          return { node: a, offset: t - l };
        l = u;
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
      a = A0(a);
    }
  }
  function _0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function M0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Ve(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = Ve(l.document);
    }
    return t;
  }
  function Uf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var v1 = Qt && "documentMode" in document && 11 >= document.documentMode, su = null, Cf = null, ku = null, Hf = !1;
  function O0(l, t, a) {
    var u = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Hf || su == null || su !== Ve(u) || (u = su, "selectionStart" in u && Uf(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), ku && Fu(ku, u) || (ku = u, u = Gn(Cf, "onSelect"), 0 < u.length && (t = new We(
      "onSelect",
      "select",
      null,
      t,
      a
    ), l.push({ event: t, listeners: u }), t.target = su)));
  }
  function ja(l, t) {
    var a = {};
    return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a;
  }
  var vu = {
    animationend: ja("Animation", "AnimationEnd"),
    animationiteration: ja("Animation", "AnimationIteration"),
    animationstart: ja("Animation", "AnimationStart"),
    transitionrun: ja("Transition", "TransitionRun"),
    transitionstart: ja("Transition", "TransitionStart"),
    transitioncancel: ja("Transition", "TransitionCancel"),
    transitionend: ja("Transition", "TransitionEnd")
  }, Nf = {}, D0 = {};
  Qt && (D0 = document.createElement("div").style, "AnimationEvent" in window || (delete vu.animationend.animation, delete vu.animationiteration.animation, delete vu.animationstart.animation), "TransitionEvent" in window || delete vu.transitionend.transition);
  function Ba(l) {
    if (Nf[l]) return Nf[l];
    if (!vu[l]) return l;
    var t = vu[l], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in D0)
        return Nf[l] = t[a];
    return l;
  }
  var U0 = Ba("animationend"), C0 = Ba("animationiteration"), H0 = Ba("animationstart"), o1 = Ba("transitionrun"), r1 = Ba("transitionstart"), h1 = Ba("transitioncancel"), N0 = Ba("transitionend"), R0 = /* @__PURE__ */ new Map(), Rf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rf.push("scrollEnd");
  function Nt(l, t) {
    R0.set(l, t), Ra(t, [l]);
  }
  var ke = typeof reportError == "function" ? reportError : function(l) {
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
  }, At = [], ou = 0, xf = 0;
  function Ie() {
    for (var l = ou, t = xf = ou = 0; t < l; ) {
      var a = At[t];
      At[t++] = null;
      var u = At[t];
      At[t++] = null;
      var e = At[t];
      At[t++] = null;
      var n = At[t];
      if (At[t++] = null, u !== null && e !== null) {
        var f = u.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), u.pending = e;
      }
      n !== 0 && x0(a, e, n);
    }
  }
  function Pe(l, t, a, u) {
    At[ou++] = l, At[ou++] = t, At[ou++] = a, At[ou++] = u, xf |= u, l.lanes |= u, l = l.alternate, l !== null && (l.lanes |= u);
  }
  function jf(l, t, a, u) {
    return Pe(l, t, a, u), ln(l);
  }
  function qa(l, t) {
    return Pe(l, null, null, t), ln(l);
  }
  function x0(l, t, a) {
    l.lanes |= a;
    var u = l.alternate;
    u !== null && (u.lanes |= a);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= a, u = n.alternate, u !== null && (u.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - rt(a), l = n.hiddenUpdates, u = l[e], u === null ? l[e] = [t] : u.push(t), t.lane = a | 536870912), n) : null;
  }
  function ln(l) {
    if (50 < be)
      throw be = 0, Li = null, Error(c(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ru = {};
  function m1(l, t, a, u) {
    this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mt(l, t, a, u) {
    return new m1(l, t, a, u);
  }
  function Bf(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function Zt(l, t) {
    var a = l.alternate;
    return a === null ? (a = mt(
      l.tag,
      t,
      l.key,
      l.mode
    ), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 65011712, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a;
  }
  function j0(l, t) {
    l.flags &= 65011714;
    var a = l.alternate;
    return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function tn(l, t, a, u, e, n) {
    var f = 0;
    if (u = l, typeof l == "function") Bf(l) && (f = 1);
    else if (typeof l == "string")
      f = bh(
        l,
        a,
        Y.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (l) {
        case J:
          return l = mt(31, a, t, e), l.elementType = J, l.lanes = n, l;
        case w:
          return Ya(a.children, e, n, t);
        case ol:
          f = 8, e |= 24;
          break;
        case ul:
          return l = mt(12, a, t, e | 2), l.elementType = ul, l.lanes = n, l;
        case P:
          return l = mt(13, a, t, e), l.elementType = P, l.lanes = n, l;
        case tl:
          return l = mt(19, a, t, e), l.elementType = tl, l.lanes = n, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case il:
                f = 10;
                break l;
              case dl:
                f = 9;
                break l;
              case G:
                f = 11;
                break l;
              case Z:
                f = 14;
                break l;
              case $:
                f = 16, u = null;
                break l;
            }
          f = 29, a = Error(
            c(130, l === null ? "null" : typeof l, "")
          ), u = null;
      }
    return t = mt(f, a, t, e), t.elementType = l, t.type = u, t.lanes = n, t;
  }
  function Ya(l, t, a, u) {
    return l = mt(7, l, u, t), l.lanes = a, l;
  }
  function qf(l, t, a) {
    return l = mt(6, l, null, t), l.lanes = a, l;
  }
  function B0(l) {
    var t = mt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Yf(l, t, a) {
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
  var q0 = /* @__PURE__ */ new WeakMap();
  function pt(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = q0.get(l);
      return a !== void 0 ? a : (t = {
        value: l,
        source: t,
        stack: Bc(t)
      }, q0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Bc(t)
    };
  }
  var hu = [], mu = 0, an = null, Iu = 0, _t = [], Mt = 0, ca = null, jt = 1, Bt = "";
  function Vt(l, t) {
    hu[mu++] = Iu, hu[mu++] = an, an = l, Iu = t;
  }
  function Y0(l, t, a) {
    _t[Mt++] = jt, _t[Mt++] = Bt, _t[Mt++] = ca, ca = l;
    var u = jt;
    l = Bt;
    var e = 32 - rt(u) - 1;
    u &= ~(1 << e), a += 1;
    var n = 32 - rt(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (u & (1 << f) - 1).toString(32), u >>= f, e -= f, jt = 1 << 32 - rt(t) + e | a << e | u, Bt = n + l;
    } else
      jt = 1 << n | a << e | u, Bt = l;
  }
  function Gf(l) {
    l.return !== null && (Vt(l, 1), Y0(l, 1, 0));
  }
  function Xf(l) {
    for (; l === an; )
      an = hu[--mu], hu[mu] = null, Iu = hu[--mu], hu[mu] = null;
    for (; l === ca; )
      ca = _t[--Mt], _t[Mt] = null, Bt = _t[--Mt], _t[Mt] = null, jt = _t[--Mt], _t[Mt] = null;
  }
  function G0(l, t) {
    _t[Mt++] = jt, _t[Mt++] = Bt, _t[Mt++] = ca, jt = t.id, Bt = t.overflow, ca = l;
  }
  var Wl = null, Ml = null, vl = !1, sa = null, Ot = !1, Qf = Error(c(519));
  function va(l) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Pu(pt(t, l)), Qf;
  }
  function X0(l) {
    var t = l.stateNode, a = l.type, u = l.memoizedProps;
    switch (t[wl] = l, t[ut] = u, a) {
      case "dialog":
        fl("cancel", t), fl("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        fl("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Te.length; a++)
          fl(Te[a], t);
        break;
      case "source":
        fl("error", t);
        break;
      case "img":
      case "image":
      case "link":
        fl("error", t), fl("load", t);
        break;
      case "details":
        fl("toggle", t);
        break;
      case "input":
        fl("invalid", t), Pc(
          t,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        fl("invalid", t);
        break;
      case "textarea":
        fl("invalid", t), t0(t, u.value, u.defaultValue, u.children);
    }
    a = u.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || u.suppressHydrationWarning === !0 || uo(t.textContent, a) ? (u.popover != null && (fl("beforetoggle", t), fl("toggle", t)), u.onScroll != null && fl("scroll", t), u.onScrollEnd != null && fl("scrollend", t), u.onClick != null && (t.onclick = Xt), t = !0) : t = !1, t || va(l, !0);
  }
  function Q0(l) {
    for (Wl = l.return; Wl; )
      switch (Wl.tag) {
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
          Wl = Wl.return;
      }
  }
  function yu(l) {
    if (l !== Wl) return !1;
    if (!vl) return Q0(l), vl = !0, !1;
    var t = l.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || nc(l.type, l.memoizedProps)), a = !a), a && Ml && va(l), Q0(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(317));
      Ml = ro(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(317));
      Ml = ro(l);
    } else
      t === 27 ? (t = Ml, pa(l.type) ? (l = vc, vc = null, Ml = l) : Ml = t) : Ml = Wl ? Ut(l.stateNode.nextSibling) : null;
    return !0;
  }
  function Ga() {
    Ml = Wl = null, vl = !1;
  }
  function Zf() {
    var l = sa;
    return l !== null && (ct === null ? ct = l : ct.push.apply(
      ct,
      l
    ), sa = null), l;
  }
  function Pu(l) {
    sa === null ? sa = [l] : sa.push(l);
  }
  var Vf = o(null), Xa = null, Lt = null;
  function oa(l, t, a) {
    q(Vf, t._currentValue), t._currentValue = a;
  }
  function Kt(l) {
    l._currentValue = Vf.current, U(Vf);
  }
  function Lf(l, t, a) {
    for (; l !== null; ) {
      var u = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, u !== null && (u.childLanes |= t)) : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t), l === a) break;
      l = l.return;
    }
  }
  function Kf(l, t, a, u) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = e;
          for (var v = 0; v < t.length; v++)
            if (i.context === t[v]) {
              n.lanes |= a, i = n.alternate, i !== null && (i.lanes |= a), Lf(
                n.return,
                a,
                l
              ), u || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(c(341));
        f.lanes |= a, n = f.alternate, n !== null && (n.lanes |= a), Lf(f, a, l), f = null;
      } else f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function du(l, t, a, u) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(c(387));
        if (f = f.memoizedProps, f !== null) {
          var i = e.type;
          ht(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (e === rl.current) {
        if (f = e.alternate, f === null) throw Error(c(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(Me) : l = [Me]);
      }
      e = e.return;
    }
    l !== null && Kf(
      t,
      l,
      a,
      u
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
  function Qa(l) {
    Xa = l, Lt = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function $l(l) {
    return Z0(Xa, l);
  }
  function en(l, t) {
    return Xa === null && Qa(l), Z0(l, t);
  }
  function Z0(l, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Lt === null) {
      if (l === null) throw Error(c(308));
      Lt = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else Lt = Lt.next = t;
    return a;
  }
  var y1 = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, u) {
        l.push(u);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(a) {
        return a();
      });
    };
  }, d1 = s.unstable_scheduleCallback, g1 = s.unstable_NormalPriority, Gl = {
    $$typeof: il,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Jf() {
    return {
      controller: new y1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function le(l) {
    l.refCount--, l.refCount === 0 && d1(g1, function() {
      l.controller.abort();
    });
  }
  var te = null, wf = 0, gu = 0, Su = null;
  function S1(l, t) {
    if (te === null) {
      var a = te = [];
      wf = 0, gu = Fi(), Su = {
        status: "pending",
        value: void 0,
        then: function(u) {
          a.push(u);
        }
      };
    }
    return wf++, t.then(V0, V0), t;
  }
  function V0() {
    if (--wf === 0 && te !== null) {
      Su !== null && (Su.status = "fulfilled");
      var l = te;
      te = null, gu = 0, Su = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function b1(l, t) {
    var a = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        a.push(e);
      }
    };
    return l.then(
      function() {
        u.status = "fulfilled", u.value = t;
        for (var e = 0; e < a.length; e++) (0, a[e])(t);
      },
      function(e) {
        for (u.status = "rejected", u.reason = e, e = 0; e < a.length; e++)
          (0, a[e])(void 0);
      }
    ), u;
  }
  var L0 = A.S;
  A.S = function(l, t) {
    Ov = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && S1(l, t), L0 !== null && L0(l, t);
  };
  var Za = o(null);
  function Wf() {
    var l = Za.current;
    return l !== null ? l : _l.pooledCache;
  }
  function nn(l, t) {
    t === null ? q(Za, Za.current) : q(Za, t.pool);
  }
  function K0() {
    var l = Wf();
    return l === null ? null : { parent: Gl._currentValue, pool: l };
  }
  var bu = Error(c(460)), $f = Error(c(474)), fn = Error(c(542)), cn = { then: function() {
  } };
  function J0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function w0(l, t, a) {
    switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(Xt, Xt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $0(l), l;
      default:
        if (typeof t.status == "string") t.then(Xt, Xt);
        else {
          if (l = _l, l !== null && 100 < l.shellSuspendCounter)
            throw Error(c(482));
          l = t, l.status = "pending", l.then(
            function(u) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = u;
              }
            },
            function(u) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = u;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, $0(l), l;
        }
        throw La = t, bu;
    }
  }
  function Va(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (La = a, bu) : a;
    }
  }
  var La = null;
  function W0() {
    if (La === null) throw Error(c(459));
    var l = La;
    return La = null, l;
  }
  function $0(l) {
    if (l === bu || l === fn)
      throw Error(c(483));
  }
  var zu = null, ae = 0;
  function sn(l) {
    var t = ae;
    return ae += 1, zu === null && (zu = []), w0(zu, l, t);
  }
  function ue(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function vn(l, t) {
    throw t.$$typeof === B ? Error(c(525)) : (l = Object.prototype.toString.call(t), Error(
      c(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function F0(l) {
    function t(m, r) {
      if (l) {
        var g = m.deletions;
        g === null ? (m.deletions = [r], m.flags |= 16) : g.push(r);
      }
    }
    function a(m, r) {
      if (!l) return null;
      for (; r !== null; )
        t(m, r), r = r.sibling;
      return null;
    }
    function u(m) {
      for (var r = /* @__PURE__ */ new Map(); m !== null; )
        m.key !== null ? r.set(m.key, m) : r.set(m.index, m), m = m.sibling;
      return r;
    }
    function e(m, r) {
      return m = Zt(m, r), m.index = 0, m.sibling = null, m;
    }
    function n(m, r, g) {
      return m.index = g, l ? (g = m.alternate, g !== null ? (g = g.index, g < r ? (m.flags |= 67108866, r) : g) : (m.flags |= 67108866, r)) : (m.flags |= 1048576, r);
    }
    function f(m) {
      return l && m.alternate === null && (m.flags |= 67108866), m;
    }
    function i(m, r, g, D) {
      return r === null || r.tag !== 6 ? (r = qf(g, m.mode, D), r.return = m, r) : (r = e(r, g), r.return = m, r);
    }
    function v(m, r, g, D) {
      var W = g.type;
      return W === w ? M(
        m,
        r,
        g.props.children,
        D,
        g.key
      ) : r !== null && (r.elementType === W || typeof W == "object" && W !== null && W.$$typeof === $ && Va(W) === r.type) ? (r = e(r, g.props), ue(r, g), r.return = m, r) : (r = tn(
        g.type,
        g.key,
        g.props,
        null,
        m.mode,
        D
      ), ue(r, g), r.return = m, r);
    }
    function S(m, r, g, D) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== g.containerInfo || r.stateNode.implementation !== g.implementation ? (r = Yf(g, m.mode, D), r.return = m, r) : (r = e(r, g.children || []), r.return = m, r);
    }
    function M(m, r, g, D, W) {
      return r === null || r.tag !== 7 ? (r = Ya(
        g,
        m.mode,
        D,
        W
      ), r.return = m, r) : (r = e(r, g), r.return = m, r);
    }
    function C(m, r, g) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = qf(
          "" + r,
          m.mode,
          g
        ), r.return = m, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case K:
            return g = tn(
              r.type,
              r.key,
              r.props,
              null,
              m.mode,
              g
            ), ue(g, r), g.return = m, g;
          case j:
            return r = Yf(
              r,
              m.mode,
              g
            ), r.return = m, r;
          case $:
            return r = Va(r), C(m, r, g);
        }
        if (Hl(r) || Tl(r))
          return r = Ya(
            r,
            m.mode,
            g,
            null
          ), r.return = m, r;
        if (typeof r.then == "function")
          return C(m, sn(r), g);
        if (r.$$typeof === il)
          return C(
            m,
            en(m, r),
            g
          );
        vn(m, r);
      }
      return null;
    }
    function b(m, r, g, D) {
      var W = r !== null ? r.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return W !== null ? null : i(m, r, "" + g, D);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case K:
            return g.key === W ? v(m, r, g, D) : null;
          case j:
            return g.key === W ? S(m, r, g, D) : null;
          case $:
            return g = Va(g), b(m, r, g, D);
        }
        if (Hl(g) || Tl(g))
          return W !== null ? null : M(m, r, g, D, null);
        if (typeof g.then == "function")
          return b(
            m,
            r,
            sn(g),
            D
          );
        if (g.$$typeof === il)
          return b(
            m,
            r,
            en(m, g),
            D
          );
        vn(m, g);
      }
      return null;
    }
    function z(m, r, g, D, W) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return m = m.get(g) || null, i(r, m, "" + D, W);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case K:
            return m = m.get(
              D.key === null ? g : D.key
            ) || null, v(r, m, D, W);
          case j:
            return m = m.get(
              D.key === null ? g : D.key
            ) || null, S(r, m, D, W);
          case $:
            return D = Va(D), z(
              m,
              r,
              g,
              D,
              W
            );
        }
        if (Hl(D) || Tl(D))
          return m = m.get(g) || null, M(r, m, D, W, null);
        if (typeof D.then == "function")
          return z(
            m,
            r,
            g,
            sn(D),
            W
          );
        if (D.$$typeof === il)
          return z(
            m,
            r,
            g,
            en(r, D),
            W
          );
        vn(r, D);
      }
      return null;
    }
    function X(m, r, g, D) {
      for (var W = null, hl = null, Q = r, al = r = 0, sl = null; Q !== null && al < g.length; al++) {
        Q.index > al ? (sl = Q, Q = null) : sl = Q.sibling;
        var ml = b(
          m,
          Q,
          g[al],
          D
        );
        if (ml === null) {
          Q === null && (Q = sl);
          break;
        }
        l && Q && ml.alternate === null && t(m, Q), r = n(ml, r, al), hl === null ? W = ml : hl.sibling = ml, hl = ml, Q = sl;
      }
      if (al === g.length)
        return a(m, Q), vl && Vt(m, al), W;
      if (Q === null) {
        for (; al < g.length; al++)
          Q = C(m, g[al], D), Q !== null && (r = n(
            Q,
            r,
            al
          ), hl === null ? W = Q : hl.sibling = Q, hl = Q);
        return vl && Vt(m, al), W;
      }
      for (Q = u(Q); al < g.length; al++)
        sl = z(
          Q,
          m,
          al,
          g[al],
          D
        ), sl !== null && (l && sl.alternate !== null && Q.delete(
          sl.key === null ? al : sl.key
        ), r = n(
          sl,
          r,
          al
        ), hl === null ? W = sl : hl.sibling = sl, hl = sl);
      return l && Q.forEach(function(Ua) {
        return t(m, Ua);
      }), vl && Vt(m, al), W;
    }
    function F(m, r, g, D) {
      if (g == null) throw Error(c(151));
      for (var W = null, hl = null, Q = r, al = r = 0, sl = null, ml = g.next(); Q !== null && !ml.done; al++, ml = g.next()) {
        Q.index > al ? (sl = Q, Q = null) : sl = Q.sibling;
        var Ua = b(m, Q, ml.value, D);
        if (Ua === null) {
          Q === null && (Q = sl);
          break;
        }
        l && Q && Ua.alternate === null && t(m, Q), r = n(Ua, r, al), hl === null ? W = Ua : hl.sibling = Ua, hl = Ua, Q = sl;
      }
      if (ml.done)
        return a(m, Q), vl && Vt(m, al), W;
      if (Q === null) {
        for (; !ml.done; al++, ml = g.next())
          ml = C(m, ml.value, D), ml !== null && (r = n(ml, r, al), hl === null ? W = ml : hl.sibling = ml, hl = ml);
        return vl && Vt(m, al), W;
      }
      for (Q = u(Q); !ml.done; al++, ml = g.next())
        ml = z(Q, m, al, ml.value, D), ml !== null && (l && ml.alternate !== null && Q.delete(ml.key === null ? al : ml.key), r = n(ml, r, al), hl === null ? W = ml : hl.sibling = ml, hl = ml);
      return l && Q.forEach(function(Ch) {
        return t(m, Ch);
      }), vl && Vt(m, al), W;
    }
    function pl(m, r, g, D) {
      if (typeof g == "object" && g !== null && g.type === w && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case K:
            l: {
              for (var W = g.key; r !== null; ) {
                if (r.key === W) {
                  if (W = g.type, W === w) {
                    if (r.tag === 7) {
                      a(
                        m,
                        r.sibling
                      ), D = e(
                        r,
                        g.props.children
                      ), D.return = m, m = D;
                      break l;
                    }
                  } else if (r.elementType === W || typeof W == "object" && W !== null && W.$$typeof === $ && Va(W) === r.type) {
                    a(
                      m,
                      r.sibling
                    ), D = e(r, g.props), ue(D, g), D.return = m, m = D;
                    break l;
                  }
                  a(m, r);
                  break;
                } else t(m, r);
                r = r.sibling;
              }
              g.type === w ? (D = Ya(
                g.props.children,
                m.mode,
                D,
                g.key
              ), D.return = m, m = D) : (D = tn(
                g.type,
                g.key,
                g.props,
                null,
                m.mode,
                D
              ), ue(D, g), D.return = m, m = D);
            }
            return f(m);
          case j:
            l: {
              for (W = g.key; r !== null; ) {
                if (r.key === W)
                  if (r.tag === 4 && r.stateNode.containerInfo === g.containerInfo && r.stateNode.implementation === g.implementation) {
                    a(
                      m,
                      r.sibling
                    ), D = e(r, g.children || []), D.return = m, m = D;
                    break l;
                  } else {
                    a(m, r);
                    break;
                  }
                else t(m, r);
                r = r.sibling;
              }
              D = Yf(g, m.mode, D), D.return = m, m = D;
            }
            return f(m);
          case $:
            return g = Va(g), pl(
              m,
              r,
              g,
              D
            );
        }
        if (Hl(g))
          return X(
            m,
            r,
            g,
            D
          );
        if (Tl(g)) {
          if (W = Tl(g), typeof W != "function") throw Error(c(150));
          return g = W.call(g), F(
            m,
            r,
            g,
            D
          );
        }
        if (typeof g.then == "function")
          return pl(
            m,
            r,
            sn(g),
            D
          );
        if (g.$$typeof === il)
          return pl(
            m,
            r,
            en(m, g),
            D
          );
        vn(m, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, r !== null && r.tag === 6 ? (a(m, r.sibling), D = e(r, g), D.return = m, m = D) : (a(m, r), D = qf(g, m.mode, D), D.return = m, m = D), f(m)) : a(m, r);
    }
    return function(m, r, g, D) {
      try {
        ae = 0;
        var W = pl(
          m,
          r,
          g,
          D
        );
        return zu = null, W;
      } catch (Q) {
        if (Q === bu || Q === fn) throw Q;
        var hl = mt(29, Q, null, m.mode);
        return hl.lanes = D, hl.return = m, hl;
      } finally {
      }
    };
  }
  var Ka = F0(!0), k0 = F0(!1), ra = !1;
  function Ff(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function kf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function ha(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function ma(l, t, a) {
    var u = l.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (Sl & 2) !== 0) {
      var e = u.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), u.pending = t, t = ln(l), x0(l, null, a), t;
    }
    return Pe(l, u, t, a), ln(l);
  }
  function ee(l, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var u = t.lanes;
      u &= l.pendingLanes, a |= u, t.lanes = a, Zc(l, a);
    }
  }
  function If(l, t) {
    var a = l.updateQueue, u = l.alternate;
    if (u !== null && (u = u.updateQueue, a === u)) {
      var e = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var f = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, a = a.next;
        } while (a !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      a = {
        baseState: u.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks
      }, l.updateQueue = a;
      return;
    }
    l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t;
  }
  var Pf = !1;
  function ne() {
    if (Pf) {
      var l = Su;
      if (l !== null) throw l;
    }
  }
  function fe(l, t, a, u) {
    Pf = !1;
    var e = l.updateQueue;
    ra = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var v = i, S = v.next;
      v.next = null, f === null ? n = S : f.next = S, f = v;
      var M = l.alternate;
      M !== null && (M = M.updateQueue, i = M.lastBaseUpdate, i !== f && (i === null ? M.firstBaseUpdate = S : i.next = S, M.lastBaseUpdate = v));
    }
    if (n !== null) {
      var C = e.baseState;
      f = 0, M = S = v = null, i = n;
      do {
        var b = i.lane & -536870913, z = b !== i.lane;
        if (z ? (cl & b) === b : (u & b) === b) {
          b !== 0 && b === gu && (Pf = !0), M !== null && (M = M.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var X = l, F = i;
            b = t;
            var pl = a;
            switch (F.tag) {
              case 1:
                if (X = F.payload, typeof X == "function") {
                  C = X.call(pl, C, b);
                  break l;
                }
                C = X;
                break l;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = F.payload, b = typeof X == "function" ? X.call(pl, C, b) : X, b == null) break l;
                C = T({}, C, b);
                break l;
              case 2:
                ra = !0;
            }
          }
          b = i.callback, b !== null && (l.flags |= 64, z && (l.flags |= 8192), z = e.callbacks, z === null ? e.callbacks = [b] : z.push(b));
        } else
          z = {
            lane: b,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, M === null ? (S = M = z, v = C) : M = M.next = z, f |= b;
        if (i = i.next, i === null) {
          if (i = e.shared.pending, i === null)
            break;
          z = i, i = z.next, z.next = null, e.lastBaseUpdate = z, e.shared.pending = null;
        }
      } while (!0);
      M === null && (v = C), e.baseState = v, e.firstBaseUpdate = S, e.lastBaseUpdate = M, n === null && (e.shared.lanes = 0), ba |= f, l.lanes = f, l.memoizedState = C;
    }
  }
  function I0(l, t) {
    if (typeof l != "function")
      throw Error(c(191, l));
    l.call(t);
  }
  function P0(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++)
        I0(a[l], t);
  }
  var Tu = o(null), on = o(0);
  function ls(l, t) {
    l = la, q(on, l), q(Tu, t), la = l | t.baseLanes;
  }
  function li() {
    q(on, la), q(Tu, Tu.current);
  }
  function ti() {
    la = on.current, U(Tu), U(on);
  }
  var yt = o(null), Dt = null;
  function ya(l) {
    var t = l.alternate;
    q(Bl, Bl.current & 1), q(yt, l), Dt === null && (t === null || Tu.current !== null || t.memoizedState !== null) && (Dt = l);
  }
  function ai(l) {
    q(Bl, Bl.current), q(yt, l), Dt === null && (Dt = l);
  }
  function ts(l) {
    l.tag === 22 ? (q(Bl, Bl.current), q(yt, l), Dt === null && (Dt = l)) : da();
  }
  function da() {
    q(Bl, Bl.current), q(yt, yt.current);
  }
  function dt(l) {
    U(yt), Dt === l && (Dt = null), U(Bl);
  }
  var Bl = o(0);
  function rn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || cc(a) || sc(a)))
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
  var Jt = 0, ll = null, El = null, Xl = null, hn = !1, Eu = !1, Ja = !1, mn = 0, ie = 0, Au = null, z1 = 0;
  function Rl() {
    throw Error(c(321));
  }
  function ui(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!ht(l[a], t[a])) return !1;
    return !0;
  }
  function ei(l, t, a, u, e, n) {
    return Jt = n, ll = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, A.H = l === null || l.memoizedState === null ? Ys : bi, Ja = !1, n = a(u, e), Ja = !1, Eu && (n = us(
      t,
      a,
      u,
      e
    )), as(l), n;
  }
  function as(l) {
    A.H = ve;
    var t = El !== null && El.next !== null;
    if (Jt = 0, Xl = El = ll = null, hn = !1, ie = 0, Au = null, t) throw Error(c(300));
    l === null || Ql || (l = l.dependencies, l !== null && un(l) && (Ql = !0));
  }
  function us(l, t, a, u) {
    ll = l;
    var e = 0;
    do {
      if (Eu && (Au = null), ie = 0, Eu = !1, 25 <= e) throw Error(c(301));
      if (e += 1, Xl = El = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      A.H = Gs, n = t(a, u);
    } while (Eu);
    return n;
  }
  function T1() {
    var l = A.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? ce(t) : t, l = l.useState()[0], (El !== null ? El.memoizedState : null) !== l && (ll.flags |= 1024), t;
  }
  function ni() {
    var l = mn !== 0;
    return mn = 0, l;
  }
  function fi(l, t, a) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a;
  }
  function ii(l) {
    if (hn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      hn = !1;
    }
    Jt = 0, Xl = El = ll = null, Eu = !1, ie = mn = 0, Au = null;
  }
  function tt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xl === null ? ll.memoizedState = Xl = l : Xl = Xl.next = l, Xl;
  }
  function ql() {
    if (El === null) {
      var l = ll.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = El.next;
    var t = Xl === null ? ll.memoizedState : Xl.next;
    if (t !== null)
      Xl = t, El = l;
    else {
      if (l === null)
        throw ll.alternate === null ? Error(c(467)) : Error(c(310));
      El = l, l = {
        memoizedState: El.memoizedState,
        baseState: El.baseState,
        baseQueue: El.baseQueue,
        queue: El.queue,
        next: null
      }, Xl === null ? ll.memoizedState = Xl = l : Xl = Xl.next = l;
    }
    return Xl;
  }
  function yn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ce(l) {
    var t = ie;
    return ie += 1, Au === null && (Au = []), l = w0(Au, l, t), t = ll, (Xl === null ? t.memoizedState : Xl.next) === null && (t = t.alternate, A.H = t === null || t.memoizedState === null ? Ys : bi), l;
  }
  function dn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return ce(l);
      if (l.$$typeof === il) return $l(l);
    }
    throw Error(c(438, String(l)));
  }
  function ci(l) {
    var t = null, a = ll.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var u = ll.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (t = {
        data: u.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = yn(), ll.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(l), u = 0; u < l; u++)
        a[u] = Cl;
    return t.index++, a;
  }
  function wt(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function gn(l) {
    var t = ql();
    return si(t, El, l);
  }
  function si(l, t, a) {
    var u = l.queue;
    if (u === null) throw Error(c(311));
    u.lastRenderedReducer = a;
    var e = l.baseQueue, n = u.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, u.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var i = f = null, v = null, S = t, M = !1;
      do {
        var C = S.lane & -536870913;
        if (C !== S.lane ? (cl & C) === C : (Jt & C) === C) {
          var b = S.revertLane;
          if (b === 0)
            v !== null && (v = v.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), C === gu && (M = !0);
          else if ((Jt & b) === b) {
            S = S.next, b === gu && (M = !0);
            continue;
          } else
            C = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }, v === null ? (i = v = C, f = n) : v = v.next = C, ll.lanes |= b, ba |= b;
          C = S.action, Ja && a(n, C), n = S.hasEagerState ? S.eagerState : a(n, C);
        } else
          b = {
            lane: C,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, v === null ? (i = v = b, f = n) : v = v.next = b, ll.lanes |= C, ba |= C;
        S = S.next;
      } while (S !== null && S !== t);
      if (v === null ? f = n : v.next = i, !ht(n, l.memoizedState) && (Ql = !0, M && (a = Su, a !== null)))
        throw a;
      l.memoizedState = n, l.baseState = f, l.baseQueue = v, u.lastRenderedState = n;
    }
    return e === null && (u.lanes = 0), [l.memoizedState, u.dispatch];
  }
  function vi(l) {
    var t = ql(), a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var u = a.dispatch, e = a.pending, n = t.memoizedState;
    if (e !== null) {
      a.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      ht(n, t.memoizedState) || (Ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, u];
  }
  function es(l, t, a) {
    var u = ll, e = ql(), n = vl;
    if (n) {
      if (a === void 0) throw Error(c(407));
      a = a();
    } else a = t();
    var f = !ht(
      (El || e).memoizedState,
      a
    );
    if (f && (e.memoizedState = a, Ql = !0), e = e.queue, hi(is.bind(null, u, e, l), [
      l
    ]), e.getSnapshot !== t || f || Xl !== null && Xl.memoizedState.tag & 1) {
      if (u.flags |= 2048, pu(
        9,
        { destroy: void 0 },
        fs.bind(
          null,
          u,
          e,
          a,
          t
        ),
        null
      ), _l === null) throw Error(c(349));
      n || (Jt & 127) !== 0 || ns(u, t, a);
    }
    return a;
  }
  function ns(l, t, a) {
    l.flags |= 16384, l = { getSnapshot: t, value: a }, t = ll.updateQueue, t === null ? (t = yn(), ll.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l));
  }
  function fs(l, t, a, u) {
    t.value = a, t.getSnapshot = u, cs(t) && ss(l);
  }
  function is(l, t, a) {
    return a(function() {
      cs(t) && ss(l);
    });
  }
  function cs(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !ht(l, a);
    } catch {
      return !0;
    }
  }
  function ss(l) {
    var t = qa(l, 2);
    t !== null && st(t, l, 2);
  }
  function oi(l) {
    var t = tt();
    if (typeof l == "function") {
      var a = l;
      if (l = a(), Ja) {
        na(!0);
        try {
          a();
        } finally {
          na(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wt,
      lastRenderedState: l
    }, t;
  }
  function vs(l, t, a, u) {
    return l.baseState = a, si(
      l,
      El,
      typeof u == "function" ? u : wt
    );
  }
  function E1(l, t, a, u, e) {
    if (zn(l)) throw Error(c(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      A.T !== null ? a(!0) : n.isTransition = !1, u(n), a = t.pending, a === null ? (n.next = t.pending = n, os(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function os(l, t) {
    var a = t.action, u = t.payload, e = l.state;
    if (t.isTransition) {
      var n = A.T, f = {};
      A.T = f;
      try {
        var i = a(e, u), v = A.S;
        v !== null && v(f, i), rs(l, t, i);
      } catch (S) {
        ri(l, t, S);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), A.T = n;
      }
    } else
      try {
        n = a(e, u), rs(l, t, n);
      } catch (S) {
        ri(l, t, S);
      }
  }
  function rs(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(u) {
        hs(l, t, u);
      },
      function(u) {
        return ri(l, t, u);
      }
    ) : hs(l, t, a);
  }
  function hs(l, t, a) {
    t.status = "fulfilled", t.value = a, ms(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, os(l, a)));
  }
  function ri(l, t, a) {
    var u = l.pending;
    if (l.pending = null, u !== null) {
      u = u.next;
      do
        t.status = "rejected", t.reason = a, ms(t), t = t.next;
      while (t !== u);
    }
    l.action = null;
  }
  function ms(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function ys(l, t) {
    return t;
  }
  function ds(l, t) {
    if (vl) {
      var a = _l.formState;
      if (a !== null) {
        l: {
          var u = ll;
          if (vl) {
            if (Ml) {
              t: {
                for (var e = Ml, n = Ot; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Ut(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                Ml = Ut(
                  e.nextSibling
                ), u = e.data === "F!";
                break l;
              }
            }
            va(u);
          }
          u = !1;
        }
        u && (t = a[0]);
      }
    }
    return a = tt(), a.memoizedState = a.baseState = t, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ys,
      lastRenderedState: t
    }, a.queue = u, a = js.bind(
      null,
      ll,
      u
    ), u.dispatch = a, u = oi(!1), n = Si.bind(
      null,
      ll,
      !1,
      u.queue
    ), u = tt(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, u.queue = e, a = E1.bind(
      null,
      ll,
      e,
      n,
      a
    ), e.dispatch = a, u.memoizedState = l, [t, a, !1];
  }
  function gs(l) {
    var t = ql();
    return Ss(t, El, l);
  }
  function Ss(l, t, a) {
    if (t = si(
      l,
      t,
      ys
    )[0], l = gn(wt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var u = ce(t);
      } catch (f) {
        throw f === bu ? fn : f;
      }
    else u = t;
    t = ql();
    var e = t.queue, n = e.dispatch;
    return a !== t.memoizedState && (ll.flags |= 2048, pu(
      9,
      { destroy: void 0 },
      A1.bind(null, e, a),
      null
    )), [u, n, l];
  }
  function A1(l, t) {
    l.action = t;
  }
  function bs(l) {
    var t = ql(), a = El;
    if (a !== null)
      return Ss(t, a, l);
    ql(), t = t.memoizedState, a = ql();
    var u = a.queue.dispatch;
    return a.memoizedState = l, [t, u, !1];
  }
  function pu(l, t, a, u) {
    return l = { tag: l, create: a, deps: u, inst: t, next: null }, t = ll.updateQueue, t === null && (t = yn(), ll.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (u = a.next, a.next = l, l.next = u, t.lastEffect = l), l;
  }
  function zs() {
    return ql().memoizedState;
  }
  function Sn(l, t, a, u) {
    var e = tt();
    ll.flags |= l, e.memoizedState = pu(
      1 | t,
      { destroy: void 0 },
      a,
      u === void 0 ? null : u
    );
  }
  function bn(l, t, a, u) {
    var e = ql();
    u = u === void 0 ? null : u;
    var n = e.memoizedState.inst;
    El !== null && u !== null && ui(u, El.memoizedState.deps) ? e.memoizedState = pu(t, n, a, u) : (ll.flags |= l, e.memoizedState = pu(
      1 | t,
      n,
      a,
      u
    ));
  }
  function Ts(l, t) {
    Sn(8390656, 8, l, t);
  }
  function hi(l, t) {
    bn(2048, 8, l, t);
  }
  function p1(l) {
    ll.flags |= 4;
    var t = ll.updateQueue;
    if (t === null)
      t = yn(), ll.updateQueue = t, t.events = [l];
    else {
      var a = t.events;
      a === null ? t.events = [l] : a.push(l);
    }
  }
  function Es(l) {
    var t = ql().memoizedState;
    return p1({ ref: t, nextImpl: l }), function() {
      if ((Sl & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function As(l, t) {
    return bn(4, 2, l, t);
  }
  function ps(l, t) {
    return bn(4, 4, l, t);
  }
  function _s(l, t) {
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
  function Ms(l, t, a) {
    a = a != null ? a.concat([l]) : null, bn(4, 4, _s.bind(null, t, l), a);
  }
  function mi() {
  }
  function Os(l, t) {
    var a = ql();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    return t !== null && ui(t, u[1]) ? u[0] : (a.memoizedState = [l, t], l);
  }
  function Ds(l, t) {
    var a = ql();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    if (t !== null && ui(t, u[1]))
      return u[0];
    if (u = l(), Ja) {
      na(!0);
      try {
        l();
      } finally {
        na(!1);
      }
    }
    return a.memoizedState = [u, t], u;
  }
  function yi(l, t, a) {
    return a === void 0 || (Jt & 1073741824) !== 0 && (cl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = Uv(), ll.lanes |= l, ba |= l, a);
  }
  function Us(l, t, a, u) {
    return ht(a, t) ? a : Tu.current !== null ? (l = yi(l, a, u), ht(l, t) || (Ql = !0), l) : (Jt & 42) === 0 || (Jt & 1073741824) !== 0 && (cl & 261930) === 0 ? (Ql = !0, l.memoizedState = a) : (l = Uv(), ll.lanes |= l, ba |= l, t);
  }
  function Cs(l, t, a, u, e) {
    var n = N.p;
    N.p = n !== 0 && 8 > n ? n : 8;
    var f = A.T, i = {};
    A.T = i, Si(l, !1, t, a);
    try {
      var v = e(), S = A.S;
      if (S !== null && S(i, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var M = b1(
          v,
          u
        );
        se(
          l,
          t,
          M,
          bt(l)
        );
      } else
        se(
          l,
          t,
          u,
          bt(l)
        );
    } catch (C) {
      se(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: C },
        bt()
      );
    } finally {
      N.p = n, f !== null && i.types !== null && (f.types = i.types), A.T = f;
    }
  }
  function _1() {
  }
  function di(l, t, a, u) {
    if (l.tag !== 5) throw Error(c(476));
    var e = Hs(l).queue;
    Cs(
      l,
      e,
      t,
      V,
      a === null ? _1 : function() {
        return Ns(l), a(u);
      }
    );
  }
  function Hs(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: V,
      baseState: V,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wt,
        lastRenderedState: V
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
        lastRenderedReducer: wt,
        lastRenderedState: a
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Ns(l) {
    var t = Hs(l);
    t.next === null && (t = l.alternate.memoizedState), se(
      l,
      t.next.queue,
      {},
      bt()
    );
  }
  function gi() {
    return $l(Me);
  }
  function Rs() {
    return ql().memoizedState;
  }
  function xs() {
    return ql().memoizedState;
  }
  function M1(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = bt();
          l = ha(a);
          var u = ma(t, l, a);
          u !== null && (st(u, t, a), ee(u, t, a)), t = { cache: Jf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function O1(l, t, a) {
    var u = bt();
    a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zn(l) ? Bs(t, a) : (a = jf(l, t, a, u), a !== null && (st(a, l, u), qs(a, t, u)));
  }
  function js(l, t, a) {
    var u = bt();
    se(l, t, a, u);
  }
  function se(l, t, a, u) {
    var e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (zn(l)) Bs(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, a);
          if (e.hasEagerState = !0, e.eagerState = i, ht(i, f))
            return Pe(l, t, e, 0), _l === null && Ie(), !1;
        } catch {
        } finally {
        }
      if (a = jf(l, t, e, u), a !== null)
        return st(a, l, u), qs(a, t, u), !0;
    }
    return !1;
  }
  function Si(l, t, a, u) {
    if (u = {
      lane: 2,
      revertLane: Fi(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zn(l)) {
      if (t) throw Error(c(479));
    } else
      t = jf(
        l,
        a,
        u,
        2
      ), t !== null && st(t, l, 2);
  }
  function zn(l) {
    var t = l.alternate;
    return l === ll || t !== null && t === ll;
  }
  function Bs(l, t) {
    Eu = hn = !0;
    var a = l.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t;
  }
  function qs(l, t, a) {
    if ((a & 4194048) !== 0) {
      var u = t.lanes;
      u &= l.pendingLanes, a |= u, t.lanes = a, Zc(l, a);
    }
  }
  var ve = {
    readContext: $l,
    use: dn,
    useCallback: Rl,
    useContext: Rl,
    useEffect: Rl,
    useImperativeHandle: Rl,
    useLayoutEffect: Rl,
    useInsertionEffect: Rl,
    useMemo: Rl,
    useReducer: Rl,
    useRef: Rl,
    useState: Rl,
    useDebugValue: Rl,
    useDeferredValue: Rl,
    useTransition: Rl,
    useSyncExternalStore: Rl,
    useId: Rl,
    useHostTransitionStatus: Rl,
    useFormState: Rl,
    useActionState: Rl,
    useOptimistic: Rl,
    useMemoCache: Rl,
    useCacheRefresh: Rl
  };
  ve.useEffectEvent = Rl;
  var Ys = {
    readContext: $l,
    use: dn,
    useCallback: function(l, t) {
      return tt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: $l,
    useEffect: Ts,
    useImperativeHandle: function(l, t, a) {
      a = a != null ? a.concat([l]) : null, Sn(
        4194308,
        4,
        _s.bind(null, t, l),
        a
      );
    },
    useLayoutEffect: function(l, t) {
      return Sn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Sn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var a = tt();
      t = t === void 0 ? null : t;
      var u = l();
      if (Ja) {
        na(!0);
        try {
          l();
        } finally {
          na(!1);
        }
      }
      return a.memoizedState = [u, t], u;
    },
    useReducer: function(l, t, a) {
      var u = tt();
      if (a !== void 0) {
        var e = a(t);
        if (Ja) {
          na(!0);
          try {
            a(t);
          } finally {
            na(!1);
          }
        }
      } else e = t;
      return u.memoizedState = u.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, u.queue = l, l = l.dispatch = O1.bind(
        null,
        ll,
        l
      ), [u.memoizedState, l];
    },
    useRef: function(l) {
      var t = tt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = oi(l);
      var t = l.queue, a = js.bind(null, ll, t);
      return t.dispatch = a, [l.memoizedState, a];
    },
    useDebugValue: mi,
    useDeferredValue: function(l, t) {
      var a = tt();
      return yi(a, l, t);
    },
    useTransition: function() {
      var l = oi(!1);
      return l = Cs.bind(
        null,
        ll,
        l.queue,
        !0,
        !1
      ), tt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, a) {
      var u = ll, e = tt();
      if (vl) {
        if (a === void 0)
          throw Error(c(407));
        a = a();
      } else {
        if (a = t(), _l === null)
          throw Error(c(349));
        (cl & 127) !== 0 || ns(u, t, a);
      }
      e.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return e.queue = n, Ts(is.bind(null, u, n, l), [
        l
      ]), u.flags |= 2048, pu(
        9,
        { destroy: void 0 },
        fs.bind(
          null,
          u,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var l = tt(), t = _l.identifierPrefix;
      if (vl) {
        var a = Bt, u = jt;
        a = (u & ~(1 << 32 - rt(u) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = mn++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = z1++, t = "_" + t + "r_" + a.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: gi,
    useFormState: ds,
    useActionState: ds,
    useOptimistic: function(l) {
      var t = tt();
      t.memoizedState = t.baseState = l;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Si.bind(
        null,
        ll,
        !0,
        a
      ), a.dispatch = t, [l, t];
    },
    useMemoCache: ci,
    useCacheRefresh: function() {
      return tt().memoizedState = M1.bind(
        null,
        ll
      );
    },
    useEffectEvent: function(l) {
      var t = tt(), a = { impl: l };
      return t.memoizedState = a, function() {
        if ((Sl & 2) !== 0)
          throw Error(c(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, bi = {
    readContext: $l,
    use: dn,
    useCallback: Os,
    useContext: $l,
    useEffect: hi,
    useImperativeHandle: Ms,
    useInsertionEffect: As,
    useLayoutEffect: ps,
    useMemo: Ds,
    useReducer: gn,
    useRef: zs,
    useState: function() {
      return gn(wt);
    },
    useDebugValue: mi,
    useDeferredValue: function(l, t) {
      var a = ql();
      return Us(
        a,
        El.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = gn(wt)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : ce(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: Rs,
    useHostTransitionStatus: gi,
    useFormState: gs,
    useActionState: gs,
    useOptimistic: function(l, t) {
      var a = ql();
      return vs(a, El, l, t);
    },
    useMemoCache: ci,
    useCacheRefresh: xs
  };
  bi.useEffectEvent = Es;
  var Gs = {
    readContext: $l,
    use: dn,
    useCallback: Os,
    useContext: $l,
    useEffect: hi,
    useImperativeHandle: Ms,
    useInsertionEffect: As,
    useLayoutEffect: ps,
    useMemo: Ds,
    useReducer: vi,
    useRef: zs,
    useState: function() {
      return vi(wt);
    },
    useDebugValue: mi,
    useDeferredValue: function(l, t) {
      var a = ql();
      return El === null ? yi(a, l, t) : Us(
        a,
        El.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = vi(wt)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : ce(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: Rs,
    useHostTransitionStatus: gi,
    useFormState: bs,
    useActionState: bs,
    useOptimistic: function(l, t) {
      var a = ql();
      return El !== null ? vs(a, El, l, t) : (a.baseState = l, [l, a.queue.dispatch]);
    },
    useMemoCache: ci,
    useCacheRefresh: xs
  };
  Gs.useEffectEvent = Es;
  function zi(l, t, a, u) {
    t = l.memoizedState, a = a(u, t), a = a == null ? t : T({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a);
  }
  var Ti = {
    enqueueSetState: function(l, t, a) {
      l = l._reactInternals;
      var u = bt(), e = ha(u);
      e.payload = t, a != null && (e.callback = a), t = ma(l, e, u), t !== null && (st(t, l, u), ee(t, l, u));
    },
    enqueueReplaceState: function(l, t, a) {
      l = l._reactInternals;
      var u = bt(), e = ha(u);
      e.tag = 1, e.payload = t, a != null && (e.callback = a), t = ma(l, e, u), t !== null && (st(t, l, u), ee(t, l, u));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var a = bt(), u = ha(a);
      u.tag = 2, t != null && (u.callback = t), t = ma(l, u, a), t !== null && (st(t, l, a), ee(t, l, a));
    }
  };
  function Xs(l, t, a, u, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(u, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Fu(a, u) || !Fu(e, n) : !0;
  }
  function Qs(l, t, a, u) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, u), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, u), t.state !== l && Ti.enqueueReplaceState(t, t.state, null);
  }
  function wa(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var u in t)
        u !== "ref" && (a[u] = t[u]);
    }
    if (l = l.defaultProps) {
      a === t && (a = T({}, a));
      for (var e in l)
        a[e] === void 0 && (a[e] = l[e]);
    }
    return a;
  }
  function Zs(l) {
    ke(l);
  }
  function Vs(l) {
    console.error(l);
  }
  function Ls(l) {
    ke(l);
  }
  function Tn(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Ks(l, t, a) {
    try {
      var u = l.onCaughtError;
      u(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Ei(l, t, a) {
    return a = ha(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Tn(l, t);
    }, a;
  }
  function Js(l) {
    return l = ha(l), l.tag = 3, l;
  }
  function ws(l, t, a, u) {
    var e = a.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = u.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Ks(t, a, u);
      };
    }
    var f = a.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Ks(t, a, u), typeof e != "function" && (za === null ? za = /* @__PURE__ */ new Set([this]) : za.add(this));
      var i = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function D1(l, t, a, u, e) {
    if (a.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (t = a.alternate, t !== null && du(
        t,
        a,
        e,
        !0
      ), a = yt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return Dt === null ? Rn() : a.alternate === null && xl === 0 && (xl = 3), a.flags &= -257, a.flags |= 65536, a.lanes = e, u === cn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([u]) : t.add(u), wi(l, u, e)), !1;
          case 22:
            return a.flags |= 65536, u === cn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([u]) : a.add(u)), wi(l, u, e)), !1;
        }
        throw Error(c(435, a.tag));
      }
      return wi(l, u, e), Rn(), !1;
    }
    if (vl)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, u !== Qf && (l = Error(c(422), { cause: u }), Pu(pt(l, a)))) : (u !== Qf && (t = Error(c(423), {
        cause: u
      }), Pu(
        pt(t, a)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, u = pt(u, a), e = Ei(
        l.stateNode,
        u,
        e
      ), If(l, e), xl !== 4 && (xl = 2)), !1;
    var n = Error(c(520), { cause: u });
    if (n = pt(n, a), Se === null ? Se = [n] : Se.push(n), xl !== 4 && (xl = 2), t === null) return !0;
    u = pt(u, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, l = e & -e, a.lanes |= l, l = Ei(a.stateNode, u, l), If(a, l), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (za === null || !za.has(n))))
            return a.flags |= 65536, e &= -e, a.lanes |= e, e = Js(e), ws(
              e,
              l,
              a,
              u
            ), If(a, e), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ai = Error(c(461)), Ql = !1;
  function Fl(l, t, a, u) {
    t.child = l === null ? k0(t, null, a, u) : Ka(
      t,
      l.child,
      a,
      u
    );
  }
  function Ws(l, t, a, u, e) {
    a = a.render;
    var n = t.ref;
    if ("ref" in u) {
      var f = {};
      for (var i in u)
        i !== "ref" && (f[i] = u[i]);
    } else f = u;
    return Qa(t), u = ei(
      l,
      t,
      a,
      f,
      n,
      e
    ), i = ni(), l !== null && !Ql ? (fi(l, t, e), Wt(l, t, e)) : (vl && i && Gf(t), t.flags |= 1, Fl(l, t, u, e), t.child);
  }
  function $s(l, t, a, u, e) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" && !Bf(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, Fs(
        l,
        t,
        n,
        u,
        e
      )) : (l = tn(
        a.type,
        null,
        u,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !Hi(l, e)) {
      var f = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Fu, a(f, u) && l.ref === t.ref)
        return Wt(l, t, e);
    }
    return t.flags |= 1, l = Zt(n, u), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fs(l, t, a, u, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Fu(n, u) && l.ref === t.ref)
        if (Ql = !1, t.pendingProps = u = n, Hi(l, e))
          (l.flags & 131072) !== 0 && (Ql = !0);
        else
          return t.lanes = l.lanes, Wt(l, t, e);
    }
    return pi(
      l,
      t,
      a,
      u,
      e
    );
  }
  function ks(l, t, a, u) {
    var e = u.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, l !== null) {
          for (u = t.child = l.child, e = 0; u !== null; )
            e = e | u.lanes | u.childLanes, u = u.sibling;
          u = e & ~n;
        } else u = 0, t.child = null;
        return Is(
          l,
          t,
          n,
          a,
          u
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && nn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ls(t, n) : li(), ts(t);
      else
        return u = t.lanes = 536870912, Is(
          l,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          u
        );
    } else
      n !== null ? (nn(t, n.cachePool), ls(t, n), da(), t.memoizedState = null) : (l !== null && nn(t, null), li(), da());
    return Fl(l, t, e, a), t.child;
  }
  function oe(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Is(l, t, a, u, e) {
    var n = Wf();
    return n = n === null ? null : { parent: Gl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, l !== null && nn(t, null), li(), ts(t), l !== null && du(l, t, u, !0), t.childLanes = e, null;
  }
  function En(l, t) {
    return t = pn(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Ps(l, t, a) {
    return Ka(t, l.child, null, a), l = En(t, t.pendingProps), l.flags |= 2, dt(t), t.memoizedState = null, l;
  }
  function U1(l, t, a) {
    var u = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (vl) {
        if (u.mode === "hidden")
          return l = En(t, u), t.lanes = 536870912, oe(null, l);
        if (ai(t), (l = Ml) ? (l = oo(
          l,
          Ot
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ca !== null ? { id: jt, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = B0(l), a.return = t, t.child = a, Wl = t, Ml = null)) : l = null, l === null) throw va(t);
        return t.lanes = 536870912, null;
      }
      return En(t, u);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (ai(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = Ps(
            l,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (Ql || du(l, t, a, !1), e = (a & l.childLanes) !== 0, Ql || e) {
        if (u = _l, u !== null && (f = Vc(u, a), f !== 0 && f !== n.retryLane))
          throw n.retryLane = f, qa(l, f), st(u, l, f), Ai;
        Rn(), t = Ps(
          l,
          t,
          a
        );
      } else
        l = n.treeContext, Ml = Ut(f.nextSibling), Wl = t, vl = !0, sa = null, Ot = !1, l !== null && G0(t, l), t = En(t, u), t.flags |= 4096;
      return t;
    }
    return l = Zt(l.child, {
      mode: u.mode,
      children: u.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function An(l, t) {
    var a = t.ref;
    if (a === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(c(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function pi(l, t, a, u, e) {
    return Qa(t), a = ei(
      l,
      t,
      a,
      u,
      void 0,
      e
    ), u = ni(), l !== null && !Ql ? (fi(l, t, e), Wt(l, t, e)) : (vl && u && Gf(t), t.flags |= 1, Fl(l, t, a, e), t.child);
  }
  function lv(l, t, a, u, e, n) {
    return Qa(t), t.updateQueue = null, a = us(
      t,
      u,
      a,
      e
    ), as(l), u = ni(), l !== null && !Ql ? (fi(l, t, n), Wt(l, t, n)) : (vl && u && Gf(t), t.flags |= 1, Fl(l, t, a, n), t.child);
  }
  function tv(l, t, a, u, e) {
    if (Qa(t), t.stateNode === null) {
      var n = ru, f = a.contextType;
      typeof f == "object" && f !== null && (n = $l(f)), n = new a(u, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Ti, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = u, n.state = t.memoizedState, n.refs = {}, Ff(t), f = a.contextType, n.context = typeof f == "object" && f !== null ? $l(f) : ru, n.state = t.memoizedState, f = a.getDerivedStateFromProps, typeof f == "function" && (zi(
        t,
        a,
        f,
        u
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && Ti.enqueueReplaceState(n, n.state, null), fe(t, u, n, e), ne(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, v = wa(a, i);
      n.props = v;
      var S = n.context, M = a.contextType;
      f = ru, typeof M == "object" && M !== null && (f = $l(M));
      var C = a.getDerivedStateFromProps;
      M = typeof C == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, M || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || S !== f) && Qs(
        t,
        n,
        u,
        f
      ), ra = !1;
      var b = t.memoizedState;
      n.state = b, fe(t, u, n, e), ne(), S = t.memoizedState, i || b !== S || ra ? (typeof C == "function" && (zi(
        t,
        a,
        C,
        u
      ), S = t.memoizedState), (v = ra || Xs(
        t,
        a,
        v,
        u,
        b,
        S,
        f
      )) ? (M || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = u, t.memoizedState = S), n.props = u, n.state = S, n.context = f, u = v) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !1);
    } else {
      n = t.stateNode, kf(l, t), f = t.memoizedProps, M = wa(a, f), n.props = M, C = t.pendingProps, b = n.context, S = a.contextType, v = ru, typeof S == "object" && S !== null && (v = $l(S)), i = a.getDerivedStateFromProps, (S = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== C || b !== v) && Qs(
        t,
        n,
        u,
        v
      ), ra = !1, b = t.memoizedState, n.state = b, fe(t, u, n, e), ne();
      var z = t.memoizedState;
      f !== C || b !== z || ra || l !== null && l.dependencies !== null && un(l.dependencies) ? (typeof i == "function" && (zi(
        t,
        a,
        i,
        u
      ), z = t.memoizedState), (M = ra || Xs(
        t,
        a,
        M,
        u,
        b,
        z,
        v
      ) || l !== null && l.dependencies !== null && un(l.dependencies)) ? (S || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(u, z, v), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        u,
        z,
        v
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && b === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && b === l.memoizedState || (t.flags |= 1024), t.memoizedProps = u, t.memoizedState = z), n.props = u, n.state = z, n.context = v, u = M) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && b === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && b === l.memoizedState || (t.flags |= 1024), u = !1);
    }
    return n = u, An(l, t), u = (t.flags & 128) !== 0, n || u ? (n = t.stateNode, a = u && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && u ? (t.child = Ka(
      t,
      l.child,
      null,
      e
    ), t.child = Ka(
      t,
      null,
      a,
      e
    )) : Fl(l, t, a, e), t.memoizedState = n.state, l = t.child) : l = Wt(
      l,
      t,
      e
    ), l;
  }
  function av(l, t, a, u) {
    return Ga(), t.flags |= 256, Fl(l, t, a, u), t.child;
  }
  var _i = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Mi(l) {
    return { baseLanes: l, cachePool: K0() };
  }
  function Oi(l, t, a) {
    return l = l !== null ? l.childLanes & ~a : 0, t && (l |= St), l;
  }
  function uv(l, t, a) {
    var u = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Bl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (vl) {
        if (e ? ya(t) : da(), (l = Ml) ? (l = oo(
          l,
          Ot
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ca !== null ? { id: jt, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = B0(l), a.return = t, t.child = a, Wl = t, Ml = null)) : l = null, l === null) throw va(t);
        return sc(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var i = u.children;
      return u = u.fallback, e ? (da(), e = t.mode, i = pn(
        { mode: "hidden", children: i },
        e
      ), u = Ya(
        u,
        e,
        a,
        null
      ), i.return = t, u.return = t, i.sibling = u, t.child = i, u = t.child, u.memoizedState = Mi(a), u.childLanes = Oi(
        l,
        f,
        a
      ), t.memoizedState = _i, oe(null, u)) : (ya(t), Di(t, i));
    }
    var v = l.memoizedState;
    if (v !== null && (i = v.dehydrated, i !== null)) {
      if (n)
        t.flags & 256 ? (ya(t), t.flags &= -257, t = Ui(
          l,
          t,
          a
        )) : t.memoizedState !== null ? (da(), t.child = l.child, t.flags |= 128, t = null) : (da(), i = u.fallback, e = t.mode, u = pn(
          { mode: "visible", children: u.children },
          e
        ), i = Ya(
          i,
          e,
          a,
          null
        ), i.flags |= 2, u.return = t, i.return = t, u.sibling = i, t.child = u, Ka(
          t,
          l.child,
          null,
          a
        ), u = t.child, u.memoizedState = Mi(a), u.childLanes = Oi(
          l,
          f,
          a
        ), t.memoizedState = _i, t = oe(null, u));
      else if (ya(t), sc(i)) {
        if (f = i.nextSibling && i.nextSibling.dataset, f) var S = f.dgst;
        f = S, u = Error(c(419)), u.stack = "", u.digest = f, Pu({ value: u, source: null, stack: null }), t = Ui(
          l,
          t,
          a
        );
      } else if (Ql || du(l, t, a, !1), f = (a & l.childLanes) !== 0, Ql || f) {
        if (f = _l, f !== null && (u = Vc(f, a), u !== 0 && u !== v.retryLane))
          throw v.retryLane = u, qa(l, u), st(f, l, u), Ai;
        cc(i) || Rn(), t = Ui(
          l,
          t,
          a
        );
      } else
        cc(i) ? (t.flags |= 192, t.child = l.child, t = null) : (l = v.treeContext, Ml = Ut(
          i.nextSibling
        ), Wl = t, vl = !0, sa = null, Ot = !1, l !== null && G0(t, l), t = Di(
          t,
          u.children
        ), t.flags |= 4096);
      return t;
    }
    return e ? (da(), i = u.fallback, e = t.mode, v = l.child, S = v.sibling, u = Zt(v, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = v.subtreeFlags & 65011712, S !== null ? i = Zt(
      S,
      i
    ) : (i = Ya(
      i,
      e,
      a,
      null
    ), i.flags |= 2), i.return = t, u.return = t, u.sibling = i, t.child = u, oe(null, u), u = t.child, i = l.child.memoizedState, i === null ? i = Mi(a) : (e = i.cachePool, e !== null ? (v = Gl._currentValue, e = e.parent !== v ? { parent: v, pool: v } : e) : e = K0(), i = {
      baseLanes: i.baseLanes | a,
      cachePool: e
    }), u.memoizedState = i, u.childLanes = Oi(
      l,
      f,
      a
    ), t.memoizedState = _i, oe(l.child, u)) : (ya(t), a = l.child, l = a.sibling, a = Zt(a, {
      mode: "visible",
      children: u.children
    }), a.return = t, a.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = a, t.memoizedState = null, a);
  }
  function Di(l, t) {
    return t = pn(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function pn(l, t) {
    return l = mt(22, l, null, t), l.lanes = 0, l;
  }
  function Ui(l, t, a) {
    return Ka(t, l.child, null, a), l = Di(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function ev(l, t, a) {
    l.lanes |= t;
    var u = l.alternate;
    u !== null && (u.lanes |= t), Lf(l.return, t, a);
  }
  function Ci(l, t, a, u, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: a,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = u, f.tail = a, f.tailMode = e, f.treeForkCount = n);
  }
  function nv(l, t, a) {
    var u = t.pendingProps, e = u.revealOrder, n = u.tail;
    u = u.children;
    var f = Bl.current, i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, q(Bl, f), Fl(l, t, u, a), u = vl ? Iu : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ev(l, a, t);
        else if (l.tag === 19)
          ev(l, a, t);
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
    switch (e) {
      case "forwards":
        for (a = t.child, e = null; a !== null; )
          l = a.alternate, l !== null && rn(l) === null && (e = a), a = a.sibling;
        a = e, a === null ? (e = t.child, t.child = null) : (e = a.sibling, a.sibling = null), Ci(
          t,
          !1,
          e,
          a,
          n,
          u
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && rn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = a, a = e, e = l;
        }
        Ci(
          t,
          !0,
          a,
          null,
          n,
          u
        );
        break;
      case "together":
        Ci(
          t,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Wt(l, t, a) {
    if (l !== null && (t.dependencies = l.dependencies), ba |= t.lanes, (a & t.childLanes) === 0)
      if (l !== null) {
        if (du(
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
      for (l = t.child, a = Zt(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null; )
        l = l.sibling, a = a.sibling = Zt(l, l.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Hi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && un(l)));
  }
  function C1(l, t, a) {
    switch (t.tag) {
      case 3:
        Vl(t, t.stateNode.containerInfo), oa(t, Gl, l.memoizedState.cache), Ga();
        break;
      case 27:
      case 5:
        ea(t);
        break;
      case 4:
        Vl(t, t.stateNode.containerInfo);
        break;
      case 10:
        oa(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ai(t), null;
        break;
      case 13:
        var u = t.memoizedState;
        if (u !== null)
          return u.dehydrated !== null ? (ya(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? uv(l, t, a) : (ya(t), l = Wt(
            l,
            t,
            a
          ), l !== null ? l.sibling : null);
        ya(t);
        break;
      case 19:
        var e = (l.flags & 128) !== 0;
        if (u = (a & t.childLanes) !== 0, u || (du(
          l,
          t,
          a,
          !1
        ), u = (a & t.childLanes) !== 0), e) {
          if (u)
            return nv(
              l,
              t,
              a
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), q(Bl, Bl.current), u) break;
        return null;
      case 22:
        return t.lanes = 0, ks(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        oa(t, Gl, l.memoizedState.cache);
    }
    return Wt(l, t, a);
  }
  function fv(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ql = !0;
      else {
        if (!Hi(l, a) && (t.flags & 128) === 0)
          return Ql = !1, C1(
            l,
            t,
            a
          );
        Ql = (l.flags & 131072) !== 0;
      }
    else
      Ql = !1, vl && (t.flags & 1048576) !== 0 && Y0(t, Iu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var u = t.pendingProps;
          if (l = Va(t.elementType), t.type = l, typeof l == "function")
            Bf(l) ? (u = wa(l, u), t.tag = 1, t = tv(
              null,
              t,
              l,
              u,
              a
            )) : (t.tag = 0, t = pi(
              null,
              t,
              l,
              u,
              a
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === G) {
                t.tag = 11, t = Ws(
                  null,
                  t,
                  l,
                  u,
                  a
                );
                break l;
              } else if (e === Z) {
                t.tag = 14, t = $s(
                  null,
                  t,
                  l,
                  u,
                  a
                );
                break l;
              }
            }
            throw t = jl(l) || l, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return pi(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return u = t.type, e = wa(
          u,
          t.pendingProps
        ), tv(
          l,
          t,
          u,
          e,
          a
        );
      case 3:
        l: {
          if (Vl(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(c(387));
          u = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, kf(l, t), fe(t, u, null, a);
          var f = t.memoizedState;
          if (u = f.cache, oa(t, Gl, u), u !== n.cache && Kf(
            t,
            [Gl],
            a,
            !0
          ), ne(), u = f.element, n.isDehydrated)
            if (n = {
              element: u,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = av(
                l,
                t,
                u,
                a
              );
              break l;
            } else if (u !== e) {
              e = pt(
                Error(c(424)),
                t
              ), Pu(e), t = av(
                l,
                t,
                u,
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
              for (Ml = Ut(l.firstChild), Wl = t, vl = !0, sa = null, Ot = !0, a = k0(
                t,
                null,
                u,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (Ga(), u === e) {
              t = Wt(
                l,
                t,
                a
              );
              break l;
            }
            Fl(l, t, u, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return An(l, t), l === null ? (a = So(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : vl || (a = t.type, l = t.pendingProps, u = Xn(
          k.current
        ).createElement(a), u[wl] = t, u[ut] = l, kl(u, a, l), Kl(u), t.stateNode = u) : t.memoizedState = So(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return ea(t), l === null && vl && (u = t.stateNode = mo(
          t.type,
          t.pendingProps,
          k.current
        ), Wl = t, Ot = !0, e = Ml, pa(t.type) ? (vc = e, Ml = Ut(u.firstChild)) : Ml = e), Fl(
          l,
          t,
          t.pendingProps.children,
          a
        ), An(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && vl && ((e = u = Ml) && (u = fh(
          u,
          t.type,
          t.pendingProps,
          Ot
        ), u !== null ? (t.stateNode = u, Wl = t, Ml = Ut(u.firstChild), Ot = !1, e = !0) : e = !1), e || va(t)), ea(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, u = n.children, nc(e, n) ? u = null : f !== null && nc(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = ei(
          l,
          t,
          T1,
          null,
          null,
          a
        ), Me._currentValue = e), An(l, t), Fl(l, t, u, a), t.child;
      case 6:
        return l === null && vl && ((l = a = Ml) && (a = ih(
          a,
          t.pendingProps,
          Ot
        ), a !== null ? (t.stateNode = a, Wl = t, Ml = null, l = !0) : l = !1), l || va(t)), null;
      case 13:
        return uv(l, t, a);
      case 4:
        return Vl(
          t,
          t.stateNode.containerInfo
        ), u = t.pendingProps, l === null ? t.child = Ka(
          t,
          null,
          u,
          a
        ) : Fl(l, t, u, a), t.child;
      case 11:
        return Ws(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Fl(
          l,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Fl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Fl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return u = t.pendingProps, oa(t, t.type, u.value), Fl(l, t, u.children, a), t.child;
      case 9:
        return e = t.type._context, u = t.pendingProps.children, Qa(t), e = $l(e), u = u(e), t.flags |= 1, Fl(l, t, u, a), t.child;
      case 14:
        return $s(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Fs(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return nv(l, t, a);
      case 31:
        return U1(l, t, a);
      case 22:
        return ks(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Qa(t), u = $l(Gl), l === null ? (e = Wf(), e === null && (e = _l, n = Jf(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= a), e = n), t.memoizedState = { parent: u, cache: e }, Ff(t), oa(t, Gl, e)) : ((l.lanes & a) !== 0 && (kf(l, t), fe(t, null, null, a), ne()), e = l.memoizedState, n = t.memoizedState, e.parent !== u ? (e = { parent: u, cache: u }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), oa(t, Gl, u)) : (u = n.cache, oa(t, Gl, u), u !== e.cache && Kf(
          t,
          [Gl],
          a,
          !0
        ))), Fl(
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
  function $t(l) {
    l.flags |= 4;
  }
  function Ni(l, t, a, u, e) {
    if ((t = (l.mode & 32) !== 0) && (t = !1), t) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Rv()) l.flags |= 8192;
        else
          throw La = cn, $f;
    } else l.flags &= -16777217;
  }
  function iv(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Ao(t))
      if (Rv()) l.flags |= 8192;
      else
        throw La = cn, $f;
  }
  function _n(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Xc() : 536870912, l.lanes |= t, Du |= t);
  }
  function re(l, t) {
    if (!vl)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? l.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = l.tail;
          for (var u = null; a !== null; )
            a.alternate !== null && (u = a), a = a.sibling;
          u === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : u.sibling = null;
      }
  }
  function Ol(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, a = 0, u = 0;
    if (t)
      for (var e = l.child; e !== null; )
        a |= e.lanes | e.childLanes, u |= e.subtreeFlags & 65011712, u |= e.flags & 65011712, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        a |= e.lanes | e.childLanes, u |= e.subtreeFlags, u |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= u, l.childLanes = a, t;
  }
  function H1(l, t, a) {
    var u = t.pendingProps;
    switch (Xf(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ol(t), null;
      case 1:
        return Ol(t), null;
      case 3:
        return a = t.stateNode, u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), Kt(Gl), Nl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (yu(t) ? $t(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Zf())), Ol(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? ($t(t), n !== null ? (Ol(t), iv(t, n)) : (Ol(t), Ni(
          t,
          e,
          null,
          u,
          a
        ))) : n ? n !== l.memoizedState ? ($t(t), Ol(t), iv(t, n)) : (Ol(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== u && $t(t), Ol(t), Ni(
          t,
          e,
          l,
          u,
          a
        )), null;
      case 27:
        if (Ha(t), a = k.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && $t(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ol(t), null;
          }
          l = Y.current, yu(t) ? X0(t) : (l = mo(e, u, a), t.stateNode = l, $t(t));
        }
        return Ol(t), null;
      case 5:
        if (Ha(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && $t(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ol(t), null;
          }
          if (n = Y.current, yu(t))
            X0(t);
          else {
            var f = Xn(
              k.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof u.is == "string" ? f.createElement("select", {
                      is: u.is
                    }) : f.createElement("select"), u.multiple ? n.multiple = !0 : u.size && (n.size = u.size);
                    break;
                  default:
                    n = typeof u.is == "string" ? f.createElement(e, { is: u.is }) : f.createElement(e);
                }
            }
            n[wl] = t, n[ut] = u;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (kl(n, e, u), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break l;
              case "img":
                u = !0;
                break l;
              default:
                u = !1;
            }
            u && $t(t);
          }
        }
        return Ol(t), Ni(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== u && $t(t);
        else {
          if (typeof u != "string" && t.stateNode === null)
            throw Error(c(166));
          if (l = k.current, yu(t)) {
            if (l = t.stateNode, a = t.memoizedProps, u = null, e = Wl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  u = e.memoizedProps;
              }
            l[wl] = t, l = !!(l.nodeValue === a || u !== null && u.suppressHydrationWarning === !0 || uo(l.nodeValue, a)), l || va(t, !0);
          } else
            l = Xn(l).createTextNode(
              u
            ), l[wl] = t, t.stateNode = l;
        }
        return Ol(t), null;
      case 31:
        if (a = t.memoizedState, l === null || l.memoizedState !== null) {
          if (u = yu(t), a !== null) {
            if (l === null) {
              if (!u) throw Error(c(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(c(557));
              l[wl] = t;
            } else
              Ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ol(t), l = !1;
          } else
            a = Zf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
          if (!l)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Ol(t), null;
      case 13:
        if (u = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = yu(t), u !== null && u.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
              e[wl] = t;
            } else
              Ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ol(t), e = !1;
          } else
            e = Zf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = u !== null, l = l !== null && l.memoizedState !== null, a && (u = t.child, e = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (e = u.alternate.memoizedState.cachePool.pool), n = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (n = u.memoizedState.cachePool.pool), n !== e && (u.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), _n(t, t.updateQueue), Ol(t), null);
      case 4:
        return Nl(), l === null && lc(t.stateNode.containerInfo), Ol(t), null;
      case 10:
        return Kt(t.type), Ol(t), null;
      case 19:
        if (U(Bl), u = t.memoizedState, u === null) return Ol(t), null;
        if (e = (t.flags & 128) !== 0, n = u.rendering, n === null)
          if (e) re(u, !1);
          else {
            if (xl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = rn(l), n !== null) {
                  for (t.flags |= 128, re(u, !1), l = n.updateQueue, t.updateQueue = l, _n(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null; )
                    j0(a, l), a = a.sibling;
                  return q(
                    Bl,
                    Bl.current & 1 | 2
                  ), vl && Vt(t, u.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            u.tail !== null && vt() > Cn && (t.flags |= 128, e = !0, re(u, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = rn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, _n(t, l), re(u, !0), u.tail === null && u.tailMode === "hidden" && !n.alternate && !vl)
                return Ol(t), null;
            } else
              2 * vt() - u.renderingStartTime > Cn && a !== 536870912 && (t.flags |= 128, e = !0, re(u, !1), t.lanes = 4194304);
          u.isBackwards ? (n.sibling = t.child, t.child = n) : (l = u.last, l !== null ? l.sibling = n : t.child = n, u.last = n);
        }
        return u.tail !== null ? (l = u.tail, u.rendering = l, u.tail = l.sibling, u.renderingStartTime = vt(), l.sibling = null, a = Bl.current, q(
          Bl,
          e ? a & 1 | 2 : a & 1
        ), vl && Vt(t, u.treeForkCount), l) : (Ol(t), null);
      case 22:
      case 23:
        return dt(t), ti(), u = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== u && (t.flags |= 8192) : u && (t.flags |= 8192), u ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ol(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ol(t), a = t.updateQueue, a !== null && _n(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), u = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (u = t.memoizedState.cachePool.pool), u !== a && (t.flags |= 2048), l !== null && U(Za), null;
      case 24:
        return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Kt(Gl), Ol(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function N1(l, t) {
    switch (Xf(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return Kt(Gl), Nl(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ha(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(c(340));
          Ga();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (dt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Ga();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return U(Bl), null;
      case 4:
        return Nl(), null;
      case 10:
        return Kt(t.type), null;
      case 22:
      case 23:
        return dt(t), ti(), l !== null && U(Za), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return Kt(Gl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cv(l, t) {
    switch (Xf(t), t.tag) {
      case 3:
        Kt(Gl), Nl();
        break;
      case 26:
      case 27:
      case 5:
        Ha(t);
        break;
      case 4:
        Nl();
        break;
      case 31:
        t.memoizedState !== null && dt(t);
        break;
      case 13:
        dt(t);
        break;
      case 19:
        U(Bl);
        break;
      case 10:
        Kt(t.type);
        break;
      case 22:
      case 23:
        dt(t), ti(), l !== null && U(Za);
        break;
      case 24:
        Kt(Gl);
    }
  }
  function he(l, t) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var e = u.next;
        a = e;
        do {
          if ((a.tag & l) === l) {
            u = void 0;
            var n = a.create, f = a.inst;
            u = n(), f.destroy = u;
          }
          a = a.next;
        } while (a !== e);
      }
    } catch (i) {
      zl(t, t.return, i);
    }
  }
  function ga(l, t, a) {
    try {
      var u = t.updateQueue, e = u !== null ? u.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        u = n;
        do {
          if ((u.tag & l) === l) {
            var f = u.inst, i = f.destroy;
            if (i !== void 0) {
              f.destroy = void 0, e = t;
              var v = a, S = i;
              try {
                S();
              } catch (M) {
                zl(
                  e,
                  v,
                  M
                );
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (M) {
      zl(t, t.return, M);
    }
  }
  function sv(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        P0(t, a);
      } catch (u) {
        zl(l, l.return, u);
      }
    }
  }
  function vv(l, t, a) {
    a.props = wa(
      l.type,
      l.memoizedProps
    ), a.state = l.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (u) {
      zl(l, t, u);
    }
  }
  function me(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var u = l.stateNode;
            break;
          case 30:
            u = l.stateNode;
            break;
          default:
            u = l.stateNode;
        }
        typeof a == "function" ? l.refCleanup = a(u) : a.current = u;
      }
    } catch (e) {
      zl(l, t, e);
    }
  }
  function qt(l, t) {
    var a = l.ref, u = l.refCleanup;
    if (a !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (e) {
          zl(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (e) {
          zl(l, t, e);
        }
      else a.current = null;
  }
  function ov(l) {
    var t = l.type, a = l.memoizedProps, u = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && u.focus();
          break l;
        case "img":
          a.src ? u.src = a.src : a.srcSet && (u.srcset = a.srcSet);
      }
    } catch (e) {
      zl(l, l.return, e);
    }
  }
  function Ri(l, t, a) {
    try {
      var u = l.stateNode;
      lh(u, l.type, a, t), u[ut] = t;
    } catch (e) {
      zl(l, l.return, e);
    }
  }
  function rv(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && pa(l.type) || l.tag === 4;
  }
  function xi(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || rv(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && pa(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function ji(l, t, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      l = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(l, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(l), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Xt));
    else if (u !== 4 && (u === 27 && pa(l.type) && (a = l.stateNode, t = null), l = l.child, l !== null))
      for (ji(l, t, a), l = l.sibling; l !== null; )
        ji(l, t, a), l = l.sibling;
  }
  function Mn(l, t, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      l = l.stateNode, t ? a.insertBefore(l, t) : a.appendChild(l);
    else if (u !== 4 && (u === 27 && pa(l.type) && (a = l.stateNode), l = l.child, l !== null))
      for (Mn(l, t, a), l = l.sibling; l !== null; )
        Mn(l, t, a), l = l.sibling;
  }
  function hv(l) {
    var t = l.stateNode, a = l.memoizedProps;
    try {
      for (var u = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      kl(t, u, a), t[wl] = l, t[ut] = a;
    } catch (n) {
      zl(l, l.return, n);
    }
  }
  var Ft = !1, Zl = !1, Bi = !1, mv = typeof WeakSet == "function" ? WeakSet : Set, Jl = null;
  function R1(l, t) {
    if (l = l.containerInfo, uc = wn, l = M0(l), Uf(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var e = u.anchorOffset, n = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, i = -1, v = -1, S = 0, M = 0, C = l, b = null;
            t: for (; ; ) {
              for (var z; C !== a || e !== 0 && C.nodeType !== 3 || (i = f + e), C !== n || u !== 0 && C.nodeType !== 3 || (v = f + u), C.nodeType === 3 && (f += C.nodeValue.length), (z = C.firstChild) !== null; )
                b = C, C = z;
              for (; ; ) {
                if (C === l) break t;
                if (b === a && ++S === e && (i = f), b === n && ++M === u && (v = f), (z = C.nextSibling) !== null) break;
                C = b, b = C.parentNode;
              }
              C = z;
            }
            a = i === -1 || v === -1 ? null : { start: i, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ec = { focusedElem: l, selectionRange: a }, wn = !1, Jl = t; Jl !== null; )
      if (t = Jl, l = t.child, (t.subtreeFlags & 1028) !== 0 && l !== null)
        l.return = t, Jl = l;
      else
        for (; Jl !== null; ) {
          switch (t = Jl, n = t.alternate, l = t.flags, t.tag) {
            case 0:
              if ((l & 4) !== 0 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
                for (a = 0; a < l.length; a++)
                  e = l[a], e.ref.impl = e.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                l = void 0, a = t, e = n.memoizedProps, n = n.memoizedState, u = a.stateNode;
                try {
                  var X = wa(
                    a.type,
                    e
                  );
                  l = u.getSnapshotBeforeUpdate(
                    X,
                    n
                  ), u.__reactInternalSnapshotBeforeUpdate = l;
                } catch (F) {
                  zl(
                    a,
                    a.return,
                    F
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
                  ic(l);
                else if (a === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      ic(l);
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
            l.return = t.return, Jl = l;
            break;
          }
          Jl = t.return;
        }
  }
  function yv(l, t, a) {
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        It(l, a), u & 4 && he(5, a);
        break;
      case 1:
        if (It(l, a), u & 4)
          if (l = a.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              zl(a, a.return, f);
            }
          else {
            var e = wa(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              zl(
                a,
                a.return,
                f
              );
            }
          }
        u & 64 && sv(a), u & 512 && me(a, a.return);
        break;
      case 3:
        if (It(l, a), u & 64 && (l = a.updateQueue, l !== null)) {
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
            P0(l, t);
          } catch (f) {
            zl(a, a.return, f);
          }
        }
        break;
      case 27:
        t === null && u & 4 && hv(a);
      case 26:
      case 5:
        It(l, a), t === null && u & 4 && ov(a), u & 512 && me(a, a.return);
        break;
      case 12:
        It(l, a);
        break;
      case 31:
        It(l, a), u & 4 && Sv(l, a);
        break;
      case 13:
        It(l, a), u & 4 && bv(l, a), u & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = Z1.bind(
          null,
          a
        ), ch(l, a))));
        break;
      case 22:
        if (u = a.memoizedState !== null || Ft, !u) {
          t = t !== null && t.memoizedState !== null || Zl, e = Ft;
          var n = Zl;
          Ft = u, (Zl = t) && !n ? Pt(
            l,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : It(l, a), Ft = e, Zl = n;
        }
        break;
      case 30:
        break;
      default:
        It(l, a);
    }
  }
  function dv(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, dv(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && rf(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ul = null, nt = !1;
  function kt(l, t, a) {
    for (a = a.child; a !== null; )
      gv(l, t, a), a = a.sibling;
  }
  function gv(l, t, a) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(Yu, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Zl || qt(a, t), kt(
          l,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Zl || qt(a, t);
        var u = Ul, e = nt;
        pa(a.type) && (Ul = a.stateNode, nt = !1), kt(
          l,
          t,
          a
        ), Ae(a.stateNode), Ul = u, nt = e;
        break;
      case 5:
        Zl || qt(a, t);
      case 6:
        if (u = Ul, e = nt, Ul = null, kt(
          l,
          t,
          a
        ), Ul = u, nt = e, Ul !== null)
          if (nt)
            try {
              (Ul.nodeType === 9 ? Ul.body : Ul.nodeName === "HTML" ? Ul.ownerDocument.body : Ul).removeChild(a.stateNode);
            } catch (n) {
              zl(
                a,
                t,
                n
              );
            }
          else
            try {
              Ul.removeChild(a.stateNode);
            } catch (n) {
              zl(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        Ul !== null && (nt ? (l = Ul, so(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          a.stateNode
        ), Bu(l)) : so(Ul, a.stateNode));
        break;
      case 4:
        u = Ul, e = nt, Ul = a.stateNode.containerInfo, nt = !0, kt(
          l,
          t,
          a
        ), Ul = u, nt = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ga(2, a, t), Zl || ga(4, a, t), kt(
          l,
          t,
          a
        );
        break;
      case 1:
        Zl || (qt(a, t), u = a.stateNode, typeof u.componentWillUnmount == "function" && vv(
          a,
          t,
          u
        )), kt(
          l,
          t,
          a
        );
        break;
      case 21:
        kt(
          l,
          t,
          a
        );
        break;
      case 22:
        Zl = (u = Zl) || a.memoizedState !== null, kt(
          l,
          t,
          a
        ), Zl = u;
        break;
      default:
        kt(
          l,
          t,
          a
        );
    }
  }
  function Sv(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        Bu(l);
      } catch (a) {
        zl(t, t.return, a);
      }
    }
  }
  function bv(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        Bu(l);
      } catch (a) {
        zl(t, t.return, a);
      }
  }
  function x1(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new mv()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new mv()), t;
      default:
        throw Error(c(435, l.tag));
    }
  }
  function On(l, t) {
    var a = x1(l);
    t.forEach(function(u) {
      if (!a.has(u)) {
        a.add(u);
        var e = V1.bind(null, l, u);
        u.then(e, e);
      }
    });
  }
  function ft(l, t) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var e = a[u], n = l, f = t, i = f;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (pa(i.type)) {
                Ul = i.stateNode, nt = !1;
                break l;
              }
              break;
            case 5:
              Ul = i.stateNode, nt = !1;
              break l;
            case 3:
            case 4:
              Ul = i.stateNode.containerInfo, nt = !0;
              break l;
          }
          i = i.return;
        }
        if (Ul === null) throw Error(c(160));
        gv(n, f, e), Ul = null, nt = !1, n = e.alternate, n !== null && (n.return = null), e.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        zv(t, l), t = t.sibling;
  }
  var Rt = null;
  function zv(l, t) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ft(t, l), it(l), u & 4 && (ga(3, l, l.return), he(3, l), ga(5, l, l.return));
        break;
      case 1:
        ft(t, l), it(l), u & 512 && (Zl || a === null || qt(a, a.return)), u & 64 && Ft && (l = l.updateQueue, l !== null && (u = l.callbacks, u !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? u : a.concat(u))));
        break;
      case 26:
        var e = Rt;
        if (ft(t, l), it(l), u & 512 && (Zl || a === null || qt(a, a.return)), u & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null) {
                l: {
                  u = l.type, a = l.memoizedProps, e = e.ownerDocument || e;
                  t: switch (u) {
                    case "title":
                      n = e.getElementsByTagName("title")[0], (!n || n[Qu] || n[wl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = e.createElement(u), e.head.insertBefore(
                        n,
                        e.querySelector("head > title")
                      )), kl(n, u, a), n[wl] = l, Kl(n), u = n;
                      break l;
                    case "link":
                      var f = To(
                        "link",
                        "href",
                        e
                      ).get(u + (a.href || ""));
                      if (f) {
                        for (var i = 0; i < f.length; i++)
                          if (n = f[i], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            f.splice(i, 1);
                            break t;
                          }
                      }
                      n = e.createElement(u), kl(n, u, a), e.head.appendChild(n);
                      break;
                    case "meta":
                      if (f = To(
                        "meta",
                        "content",
                        e
                      ).get(u + (a.content || ""))) {
                        for (i = 0; i < f.length; i++)
                          if (n = f[i], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            f.splice(i, 1);
                            break t;
                          }
                      }
                      n = e.createElement(u), kl(n, u, a), e.head.appendChild(n);
                      break;
                    default:
                      throw Error(c(468, u));
                  }
                  n[wl] = l, Kl(n), u = n;
                }
                l.stateNode = u;
              } else
                Eo(
                  e,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = zo(
                e,
                u,
                l.memoizedProps
              );
          else
            n !== u ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, u === null ? Eo(
              e,
              l.type,
              l.stateNode
            ) : zo(
              e,
              u,
              l.memoizedProps
            )) : u === null && l.stateNode !== null && Ri(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        ft(t, l), it(l), u & 512 && (Zl || a === null || qt(a, a.return)), a !== null && u & 4 && Ri(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (ft(t, l), it(l), u & 512 && (Zl || a === null || qt(a, a.return)), l.flags & 32) {
          e = l.stateNode;
          try {
            nu(e, "");
          } catch (X) {
            zl(l, l.return, X);
          }
        }
        u & 4 && l.stateNode != null && (e = l.memoizedProps, Ri(
          l,
          e,
          a !== null ? a.memoizedProps : e
        )), u & 1024 && (Bi = !0);
        break;
      case 6:
        if (ft(t, l), it(l), u & 4) {
          if (l.stateNode === null)
            throw Error(c(162));
          u = l.memoizedProps, a = l.stateNode;
          try {
            a.nodeValue = u;
          } catch (X) {
            zl(l, l.return, X);
          }
        }
        break;
      case 3:
        if (Vn = null, e = Rt, Rt = Qn(t.containerInfo), ft(t, l), Rt = e, it(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Bu(t.containerInfo);
          } catch (X) {
            zl(l, l.return, X);
          }
        Bi && (Bi = !1, Tv(l));
        break;
      case 4:
        u = Rt, Rt = Qn(
          l.stateNode.containerInfo
        ), ft(t, l), it(l), Rt = u;
        break;
      case 12:
        ft(t, l), it(l);
        break;
      case 31:
        ft(t, l), it(l), u & 4 && (u = l.updateQueue, u !== null && (l.updateQueue = null, On(l, u)));
        break;
      case 13:
        ft(t, l), it(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Un = vt()), u & 4 && (u = l.updateQueue, u !== null && (l.updateQueue = null, On(l, u)));
        break;
      case 22:
        e = l.memoizedState !== null;
        var v = a !== null && a.memoizedState !== null, S = Ft, M = Zl;
        if (Ft = S || e, Zl = M || v, ft(t, l), Zl = M, Ft = S, it(l), u & 8192)
          l: for (t = l.stateNode, t._visibility = e ? t._visibility & -2 : t._visibility | 1, e && (a === null || v || Ft || Zl || Wa(l)), a = null, t = l; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                v = a = t;
                try {
                  if (n = v.stateNode, e)
                    f = n.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    i = v.stateNode;
                    var C = v.memoizedProps.style, b = C != null && C.hasOwnProperty("display") ? C.display : null;
                    i.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim();
                  }
                } catch (X) {
                  zl(v, v.return, X);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = e ? "" : v.memoizedProps;
                } catch (X) {
                  zl(v, v.return, X);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                v = t;
                try {
                  var z = v.stateNode;
                  e ? vo(z, !0) : vo(v.stateNode, !1);
                } catch (X) {
                  zl(v, v.return, X);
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
        u & 4 && (u = l.updateQueue, u !== null && (a = u.retryQueue, a !== null && (u.retryQueue = null, On(l, a))));
        break;
      case 19:
        ft(t, l), it(l), u & 4 && (u = l.updateQueue, u !== null && (l.updateQueue = null, On(l, u)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ft(t, l), it(l);
    }
  }
  function it(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, u = l.return; u !== null; ) {
          if (rv(u)) {
            a = u;
            break;
          }
          u = u.return;
        }
        if (a == null) throw Error(c(160));
        switch (a.tag) {
          case 27:
            var e = a.stateNode, n = xi(l);
            Mn(l, n, e);
            break;
          case 5:
            var f = a.stateNode;
            a.flags & 32 && (nu(f, ""), a.flags &= -33);
            var i = xi(l);
            Mn(l, i, f);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo, S = xi(l);
            ji(
              l,
              S,
              v
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (M) {
        zl(l, l.return, M);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Tv(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Tv(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), l = l.sibling;
      }
  }
  function It(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        yv(l, t.alternate, t), t = t.sibling;
  }
  function Wa(l) {
    for (l = l.child; l !== null; ) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ga(4, t, t.return), Wa(t);
          break;
        case 1:
          qt(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && vv(
            t,
            t.return,
            a
          ), Wa(t);
          break;
        case 27:
          Ae(t.stateNode);
        case 26:
        case 5:
          qt(t, t.return), Wa(t);
          break;
        case 22:
          t.memoizedState === null && Wa(t);
          break;
        case 30:
          Wa(t);
          break;
        default:
          Wa(t);
      }
      l = l.sibling;
    }
  }
  function Pt(l, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var u = t.alternate, e = l, n = t, f = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Pt(
            e,
            n,
            a
          ), he(4, n);
          break;
        case 1:
          if (Pt(
            e,
            n,
            a
          ), u = n, e = u.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (S) {
              zl(u, u.return, S);
            }
          if (u = n, e = u.updateQueue, e !== null) {
            var i = u.stateNode;
            try {
              var v = e.shared.hiddenCallbacks;
              if (v !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < v.length; e++)
                  I0(v[e], i);
            } catch (S) {
              zl(u, u.return, S);
            }
          }
          a && f & 64 && sv(n), me(n, n.return);
          break;
        case 27:
          hv(n);
        case 26:
        case 5:
          Pt(
            e,
            n,
            a
          ), a && u === null && f & 4 && ov(n), me(n, n.return);
          break;
        case 12:
          Pt(
            e,
            n,
            a
          );
          break;
        case 31:
          Pt(
            e,
            n,
            a
          ), a && f & 4 && Sv(e, n);
          break;
        case 13:
          Pt(
            e,
            n,
            a
          ), a && f & 4 && bv(e, n);
          break;
        case 22:
          n.memoizedState === null && Pt(
            e,
            n,
            a
          ), me(n, n.return);
          break;
        case 30:
          break;
        default:
          Pt(
            e,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function qi(l, t) {
    var a = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && le(a));
  }
  function Yi(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && le(l));
  }
  function xt(l, t, a, u) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Ev(
          l,
          t,
          a,
          u
        ), t = t.sibling;
  }
  function Ev(l, t, a, u) {
    var e = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xt(
          l,
          t,
          a,
          u
        ), e & 2048 && he(9, t);
        break;
      case 1:
        xt(
          l,
          t,
          a,
          u
        );
        break;
      case 3:
        xt(
          l,
          t,
          a,
          u
        ), e & 2048 && (l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && le(l)));
        break;
      case 12:
        if (e & 2048) {
          xt(
            l,
            t,
            a,
            u
          ), l = t.stateNode;
          try {
            var n = t.memoizedProps, f = n.id, i = n.onPostCommit;
            typeof i == "function" && i(
              f,
              t.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (v) {
            zl(t, t.return, v);
          }
        } else
          xt(
            l,
            t,
            a,
            u
          );
        break;
      case 31:
        xt(
          l,
          t,
          a,
          u
        );
        break;
      case 13:
        xt(
          l,
          t,
          a,
          u
        );
        break;
      case 23:
        break;
      case 22:
        n = t.stateNode, f = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? xt(
          l,
          t,
          a,
          u
        ) : ye(l, t) : n._visibility & 2 ? xt(
          l,
          t,
          a,
          u
        ) : (n._visibility |= 2, _u(
          l,
          t,
          a,
          u,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), e & 2048 && qi(f, t);
        break;
      case 24:
        xt(
          l,
          t,
          a,
          u
        ), e & 2048 && Yi(t.alternate, t);
        break;
      default:
        xt(
          l,
          t,
          a,
          u
        );
    }
  }
  function _u(l, t, a, u, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = a, v = u, S = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          _u(
            n,
            f,
            i,
            v,
            e
          ), he(8, f);
          break;
        case 23:
          break;
        case 22:
          var M = f.stateNode;
          f.memoizedState !== null ? M._visibility & 2 ? _u(
            n,
            f,
            i,
            v,
            e
          ) : ye(
            n,
            f
          ) : (M._visibility |= 2, _u(
            n,
            f,
            i,
            v,
            e
          )), e && S & 2048 && qi(
            f.alternate,
            f
          );
          break;
        case 24:
          _u(
            n,
            f,
            i,
            v,
            e
          ), e && S & 2048 && Yi(f.alternate, f);
          break;
        default:
          _u(
            n,
            f,
            i,
            v,
            e
          );
      }
      t = t.sibling;
    }
  }
  function ye(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = l, u = t, e = u.flags;
        switch (u.tag) {
          case 22:
            ye(a, u), e & 2048 && qi(
              u.alternate,
              u
            );
            break;
          case 24:
            ye(a, u), e & 2048 && Yi(u.alternate, u);
            break;
          default:
            ye(a, u);
        }
        t = t.sibling;
      }
  }
  var de = 8192;
  function Mu(l, t, a) {
    if (l.subtreeFlags & de)
      for (l = l.child; l !== null; )
        Av(
          l,
          t,
          a
        ), l = l.sibling;
  }
  function Av(l, t, a) {
    switch (l.tag) {
      case 26:
        Mu(
          l,
          t,
          a
        ), l.flags & de && l.memoizedState !== null && zh(
          a,
          Rt,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        Mu(
          l,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var u = Rt;
        Rt = Qn(l.stateNode.containerInfo), Mu(
          l,
          t,
          a
        ), Rt = u;
        break;
      case 22:
        l.memoizedState === null && (u = l.alternate, u !== null && u.memoizedState !== null ? (u = de, de = 16777216, Mu(
          l,
          t,
          a
        ), de = u) : Mu(
          l,
          t,
          a
        ));
        break;
      default:
        Mu(
          l,
          t,
          a
        );
    }
  }
  function pv(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function ge(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          Jl = u, Mv(
            u,
            l
          );
        }
      pv(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        _v(l), l = l.sibling;
  }
  function _v(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ge(l), l.flags & 2048 && ga(9, l, l.return);
        break;
      case 3:
        ge(l);
        break;
      case 12:
        ge(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Dn(l)) : ge(l);
        break;
      default:
        ge(l);
    }
  }
  function Dn(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          Jl = u, Mv(
            u,
            l
          );
        }
      pv(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          ga(8, t, t.return), Dn(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Dn(t));
          break;
        default:
          Dn(t);
      }
      l = l.sibling;
    }
  }
  function Mv(l, t) {
    for (; Jl !== null; ) {
      var a = Jl;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ga(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var u = a.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          le(a.memoizedState.cache);
      }
      if (u = a.child, u !== null) u.return = a, Jl = u;
      else
        l: for (a = l; Jl !== null; ) {
          u = Jl;
          var e = u.sibling, n = u.return;
          if (dv(u), u === a) {
            Jl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Jl = e;
            break l;
          }
          Jl = n;
        }
    }
  }
  var j1 = {
    getCacheForType: function(l) {
      var t = $l(Gl), a = t.data.get(l);
      return a === void 0 && (a = l(), t.data.set(l, a)), a;
    },
    cacheSignal: function() {
      return $l(Gl).controller.signal;
    }
  }, B1 = typeof WeakMap == "function" ? WeakMap : Map, Sl = 0, _l = null, nl = null, cl = 0, bl = 0, gt = null, Sa = !1, Ou = !1, Gi = !1, la = 0, xl = 0, ba = 0, $a = 0, Xi = 0, St = 0, Du = 0, Se = null, ct = null, Qi = !1, Un = 0, Ov = 0, Cn = 1 / 0, Hn = null, za = null, Ll = 0, Ta = null, Uu = null, ta = 0, Zi = 0, Vi = null, Dv = null, be = 0, Li = null;
  function bt() {
    return (Sl & 2) !== 0 && cl !== 0 ? cl & -cl : A.T !== null ? Fi() : Lc();
  }
  function Uv() {
    if (St === 0)
      if ((cl & 536870912) === 0 || vl) {
        var l = Ye;
        Ye <<= 1, (Ye & 3932160) === 0 && (Ye = 262144), St = l;
      } else St = 536870912;
    return l = yt.current, l !== null && (l.flags |= 32), St;
  }
  function st(l, t, a) {
    (l === _l && (bl === 2 || bl === 9) || l.cancelPendingCommit !== null) && (Cu(l, 0), Ea(
      l,
      cl,
      St,
      !1
    )), Xu(l, a), ((Sl & 2) === 0 || l !== _l) && (l === _l && ((Sl & 2) === 0 && ($a |= a), xl === 4 && Ea(
      l,
      cl,
      St,
      !1
    )), Yt(l));
  }
  function Cv(l, t, a) {
    if ((Sl & 6) !== 0) throw Error(c(327));
    var u = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || Gu(l, t), e = u ? G1(l, t) : Ji(l, t, !0), n = u;
    do {
      if (e === 0) {
        Ou && !u && Ea(l, t, 0, !1);
        break;
      } else {
        if (a = l.current.alternate, n && !q1(a)) {
          e = Ji(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var i = l;
              e = Se;
              var v = i.current.memoizedState.isDehydrated;
              if (v && (Cu(i, f).flags |= 256), f = Ji(
                i,
                f,
                !1
              ), f !== 2) {
                if (Gi && !v) {
                  i.errorRecoveryDisabledLanes |= n, $a |= n, e = 4;
                  break l;
                }
                n = ct, ct = e, n !== null && (ct === null ? ct = n : ct.push.apply(
                  ct,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          Cu(l, 0), Ea(l, t, 0, !0);
          break;
        }
        l: {
          switch (u = l, n = e, n) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ea(
                u,
                t,
                St,
                !Sa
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
          if ((t & 62914560) === t && (e = Un + 300 - vt(), 10 < e)) {
            if (Ea(
              u,
              t,
              St,
              !Sa
            ), Xe(u, 0, !0) !== 0) break l;
            ta = t, u.timeoutHandle = io(
              Hv.bind(
                null,
                u,
                a,
                ct,
                Hn,
                Qi,
                t,
                St,
                $a,
                Du,
                Sa,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Hv(
            u,
            a,
            ct,
            Hn,
            Qi,
            t,
            St,
            $a,
            Du,
            Sa,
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
  function Hv(l, t, a, u, e, n, f, i, v, S, M, C, b, z) {
    if (l.timeoutHandle = -1, C = t.subtreeFlags, C & 8192 || (C & 16785408) === 16785408) {
      C = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Xt
      }, Av(
        t,
        n,
        C
      );
      var X = (n & 62914560) === n ? Un - vt() : (n & 4194048) === n ? Ov - vt() : 0;
      if (X = Th(
        C,
        X
      ), X !== null) {
        ta = n, l.cancelPendingCommit = X(
          Gv.bind(
            null,
            l,
            t,
            n,
            a,
            u,
            e,
            f,
            i,
            v,
            M,
            C,
            null,
            b,
            z
          )
        ), Ea(l, n, f, !S);
        return;
      }
    }
    Gv(
      l,
      t,
      n,
      a,
      u,
      e,
      f,
      i,
      v
    );
  }
  function q1(l) {
    for (var t = l; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var u = 0; u < a.length; u++) {
          var e = a[u], n = e.getSnapshot;
          e = e.value;
          try {
            if (!ht(n(), e)) return !1;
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
  function Ea(l, t, a, u) {
    t &= ~Xi, t &= ~$a, l.suspendedLanes |= t, l.pingedLanes &= ~t, u && (l.warmLanes |= t), u = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - rt(e), f = 1 << n;
      u[n] = -1, e &= ~f;
    }
    a !== 0 && Qc(l, a, t);
  }
  function Nn() {
    return (Sl & 6) === 0 ? (ze(0), !1) : !0;
  }
  function Ki() {
    if (nl !== null) {
      if (bl === 0)
        var l = nl.return;
      else
        l = nl, Lt = Xa = null, ii(l), zu = null, ae = 0, l = nl;
      for (; l !== null; )
        cv(l.alternate, l), l = l.return;
      nl = null;
    }
  }
  function Cu(l, t) {
    var a = l.timeoutHandle;
    a !== -1 && (l.timeoutHandle = -1, uh(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), ta = 0, Ki(), _l = l, nl = a = Zt(l.current, null), cl = t, bl = 0, gt = null, Sa = !1, Ou = Gu(l, t), Gi = !1, Du = St = Xi = $a = ba = xl = 0, ct = Se = null, Qi = !1, (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var e = 31 - rt(u), n = 1 << e;
        t |= l[e], u &= ~n;
      }
    return la = t, Ie(), a;
  }
  function Nv(l, t) {
    ll = null, A.H = ve, t === bu || t === fn ? (t = W0(), bl = 3) : t === $f ? (t = W0(), bl = 4) : bl = t === Ai ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, nl === null && (xl = 1, Tn(
      l,
      pt(t, l.current)
    ));
  }
  function Rv() {
    var l = yt.current;
    return l === null ? !0 : (cl & 4194048) === cl ? Dt === null : (cl & 62914560) === cl || (cl & 536870912) !== 0 ? l === Dt : !1;
  }
  function xv() {
    var l = A.H;
    return A.H = ve, l === null ? ve : l;
  }
  function jv() {
    var l = A.A;
    return A.A = j1, l;
  }
  function Rn() {
    xl = 4, Sa || (cl & 4194048) !== cl && yt.current !== null || (Ou = !0), (ba & 134217727) === 0 && ($a & 134217727) === 0 || _l === null || Ea(
      _l,
      cl,
      St,
      !1
    );
  }
  function Ji(l, t, a) {
    var u = Sl;
    Sl |= 2;
    var e = xv(), n = jv();
    (_l !== l || cl !== t) && (Hn = null, Cu(l, t)), t = !1;
    var f = xl;
    l: do
      try {
        if (bl !== 0 && nl !== null) {
          var i = nl, v = gt;
          switch (bl) {
            case 8:
              Ki(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var S = bl;
              if (bl = 0, gt = null, Hu(l, i, v, S), a && Ou) {
                f = 0;
                break l;
              }
              break;
            default:
              S = bl, bl = 0, gt = null, Hu(l, i, v, S);
          }
        }
        Y1(), f = xl;
        break;
      } catch (M) {
        Nv(l, M);
      }
    while (!0);
    return t && l.shellSuspendCounter++, Lt = Xa = null, Sl = u, A.H = e, A.A = n, nl === null && (_l = null, cl = 0, Ie()), f;
  }
  function Y1() {
    for (; nl !== null; ) Bv(nl);
  }
  function G1(l, t) {
    var a = Sl;
    Sl |= 2;
    var u = xv(), e = jv();
    _l !== l || cl !== t ? (Hn = null, Cn = vt() + 500, Cu(l, t)) : Ou = Gu(
      l,
      t
    );
    l: do
      try {
        if (bl !== 0 && nl !== null) {
          t = nl;
          var n = gt;
          t: switch (bl) {
            case 1:
              bl = 0, gt = null, Hu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (J0(n)) {
                bl = 0, gt = null, qv(t);
                break;
              }
              t = function() {
                bl !== 2 && bl !== 9 || _l !== l || (bl = 7), Yt(l);
              }, n.then(t, t);
              break l;
            case 3:
              bl = 7;
              break l;
            case 4:
              bl = 5;
              break l;
            case 7:
              J0(n) ? (bl = 0, gt = null, qv(t)) : (bl = 0, gt = null, Hu(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (nl.tag) {
                case 26:
                  f = nl.memoizedState;
                case 5:
                case 27:
                  var i = nl;
                  if (f ? Ao(f) : i.stateNode.complete) {
                    bl = 0, gt = null;
                    var v = i.sibling;
                    if (v !== null) nl = v;
                    else {
                      var S = i.return;
                      S !== null ? (nl = S, xn(S)) : nl = null;
                    }
                    break t;
                  }
              }
              bl = 0, gt = null, Hu(l, t, n, 5);
              break;
            case 6:
              bl = 0, gt = null, Hu(l, t, n, 6);
              break;
            case 8:
              Ki(), xl = 6;
              break l;
            default:
              throw Error(c(462));
          }
        }
        X1();
        break;
      } catch (M) {
        Nv(l, M);
      }
    while (!0);
    return Lt = Xa = null, A.H = u, A.A = e, Sl = a, nl !== null ? 0 : (_l = null, cl = 0, Ie(), xl);
  }
  function X1() {
    for (; nl !== null && !sr(); )
      Bv(nl);
  }
  function Bv(l) {
    var t = fv(l.alternate, l, la);
    l.memoizedProps = l.pendingProps, t === null ? xn(l) : nl = t;
  }
  function qv(l) {
    var t = l, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = lv(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          cl
        );
        break;
      case 11:
        t = lv(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          cl
        );
        break;
      case 5:
        ii(t);
      default:
        cv(a, t), t = nl = j0(t, la), t = fv(a, t, la);
    }
    l.memoizedProps = l.pendingProps, t === null ? xn(l) : nl = t;
  }
  function Hu(l, t, a, u) {
    Lt = Xa = null, ii(t), zu = null, ae = 0;
    var e = t.return;
    try {
      if (D1(
        l,
        e,
        t,
        a,
        cl
      )) {
        xl = 1, Tn(
          l,
          pt(a, l.current)
        ), nl = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw nl = e, n;
      xl = 1, Tn(
        l,
        pt(a, l.current)
      ), nl = null;
      return;
    }
    t.flags & 32768 ? (vl || u === 1 ? l = !0 : Ou || (cl & 536870912) !== 0 ? l = !1 : (Sa = l = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = yt.current, u !== null && u.tag === 13 && (u.flags |= 16384))), Yv(t, l)) : xn(t);
  }
  function xn(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Yv(
          t,
          Sa
        );
        return;
      }
      l = t.return;
      var a = H1(
        t.alternate,
        t,
        la
      );
      if (a !== null) {
        nl = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        nl = t;
        return;
      }
      nl = t = l;
    } while (t !== null);
    xl === 0 && (xl = 5);
  }
  function Yv(l, t) {
    do {
      var a = N1(l.alternate, l);
      if (a !== null) {
        a.flags &= 32767, nl = a;
        return;
      }
      if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
        nl = l;
        return;
      }
      nl = l = a;
    } while (l !== null);
    xl = 6, nl = null;
  }
  function Gv(l, t, a, u, e, n, f, i, v) {
    l.cancelPendingCommit = null;
    do
      jn();
    while (Ll !== 0);
    if ((Sl & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === l.current) throw Error(c(177));
      if (n = t.lanes | t.childLanes, n |= xf, br(
        l,
        a,
        n,
        f,
        i,
        v
      ), l === _l && (nl = _l = null, cl = 0), Uu = t, Ta = l, ta = a, Zi = n, Vi = e, Dv = u, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, L1(Be, function() {
        return Lv(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), u = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || u) {
        u = A.T, A.T = null, e = N.p, N.p = 2, f = Sl, Sl |= 4;
        try {
          R1(l, t, a);
        } finally {
          Sl = f, N.p = e, A.T = u;
        }
      }
      Ll = 1, Xv(), Qv(), Zv();
    }
  }
  function Xv() {
    if (Ll === 1) {
      Ll = 0;
      var l = Ta, t = Uu, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = A.T, A.T = null;
        var u = N.p;
        N.p = 2;
        var e = Sl;
        Sl |= 4;
        try {
          zv(t, l);
          var n = ec, f = M0(l.containerInfo), i = n.focusedElem, v = n.selectionRange;
          if (f !== i && i && i.ownerDocument && _0(
            i.ownerDocument.documentElement,
            i
          )) {
            if (v !== null && Uf(i)) {
              var S = v.start, M = v.end;
              if (M === void 0 && (M = S), "selectionStart" in i)
                i.selectionStart = S, i.selectionEnd = Math.min(
                  M,
                  i.value.length
                );
              else {
                var C = i.ownerDocument || document, b = C && C.defaultView || window;
                if (b.getSelection) {
                  var z = b.getSelection(), X = i.textContent.length, F = Math.min(v.start, X), pl = v.end === void 0 ? F : Math.min(v.end, X);
                  !z.extend && F > pl && (f = pl, pl = F, F = f);
                  var m = p0(
                    i,
                    F
                  ), r = p0(
                    i,
                    pl
                  );
                  if (m && r && (z.rangeCount !== 1 || z.anchorNode !== m.node || z.anchorOffset !== m.offset || z.focusNode !== r.node || z.focusOffset !== r.offset)) {
                    var g = C.createRange();
                    g.setStart(m.node, m.offset), z.removeAllRanges(), F > pl ? (z.addRange(g), z.extend(r.node, r.offset)) : (g.setEnd(r.node, r.offset), z.addRange(g));
                  }
                }
              }
            }
            for (C = [], z = i; z = z.parentNode; )
              z.nodeType === 1 && C.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < C.length; i++) {
              var D = C[i];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          wn = !!uc, ec = uc = null;
        } finally {
          Sl = e, N.p = u, A.T = a;
        }
      }
      l.current = t, Ll = 2;
    }
  }
  function Qv() {
    if (Ll === 2) {
      Ll = 0;
      var l = Ta, t = Uu, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = A.T, A.T = null;
        var u = N.p;
        N.p = 2;
        var e = Sl;
        Sl |= 4;
        try {
          yv(l, t.alternate, t);
        } finally {
          Sl = e, N.p = u, A.T = a;
        }
      }
      Ll = 3;
    }
  }
  function Zv() {
    if (Ll === 4 || Ll === 3) {
      Ll = 0, vr();
      var l = Ta, t = Uu, a = ta, u = Dv;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ll = 5 : (Ll = 0, Uu = Ta = null, Vv(l, l.pendingLanes));
      var e = l.pendingLanes;
      if (e === 0 && (za = null), vf(a), t = t.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            Yu,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        t = A.T, e = N.p, N.p = 2, A.T = null;
        try {
          for (var n = l.onRecoverableError, f = 0; f < u.length; f++) {
            var i = u[f];
            n(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          A.T = t, N.p = e;
        }
      }
      (ta & 3) !== 0 && jn(), Yt(l), e = l.pendingLanes, (a & 261930) !== 0 && (e & 42) !== 0 ? l === Li ? be++ : (be = 0, Li = l) : be = 0, ze(0);
    }
  }
  function Vv(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, le(t)));
  }
  function jn() {
    return Xv(), Qv(), Zv(), Lv();
  }
  function Lv() {
    if (Ll !== 5) return !1;
    var l = Ta, t = Zi;
    Zi = 0;
    var a = vf(ta), u = A.T, e = N.p;
    try {
      N.p = 32 > a ? 32 : a, A.T = null, a = Vi, Vi = null;
      var n = Ta, f = ta;
      if (Ll = 0, Uu = Ta = null, ta = 0, (Sl & 6) !== 0) throw Error(c(331));
      var i = Sl;
      if (Sl |= 4, _v(n.current), Ev(
        n,
        n.current,
        f,
        a
      ), Sl = i, ze(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(Yu, n);
        } catch {
        }
      return !0;
    } finally {
      N.p = e, A.T = u, Vv(l, t);
    }
  }
  function Kv(l, t, a) {
    t = pt(a, t), t = Ei(l.stateNode, t, 2), l = ma(l, t, 2), l !== null && (Xu(l, 2), Yt(l));
  }
  function zl(l, t, a) {
    if (l.tag === 3)
      Kv(l, l, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Kv(
            t,
            l,
            a
          );
          break;
        } else if (t.tag === 1) {
          var u = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (za === null || !za.has(u))) {
            l = pt(a, l), a = Js(2), u = ma(t, a, 2), u !== null && (ws(
              a,
              u,
              t,
              l
            ), Xu(u, 2), Yt(u));
            break;
          }
        }
        t = t.return;
      }
  }
  function wi(l, t, a) {
    var u = l.pingCache;
    if (u === null) {
      u = l.pingCache = new B1();
      var e = /* @__PURE__ */ new Set();
      u.set(t, e);
    } else
      e = u.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), u.set(t, e));
    e.has(a) || (Gi = !0, e.add(a), l = Q1.bind(null, l, t, a), t.then(l, l));
  }
  function Q1(l, t, a) {
    var u = l.pingCache;
    u !== null && u.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, _l === l && (cl & a) === a && (xl === 4 || xl === 3 && (cl & 62914560) === cl && 300 > vt() - Un ? (Sl & 2) === 0 && Cu(l, 0) : Xi |= a, Du === cl && (Du = 0)), Yt(l);
  }
  function Jv(l, t) {
    t === 0 && (t = Xc()), l = qa(l, t), l !== null && (Xu(l, t), Yt(l));
  }
  function Z1(l) {
    var t = l.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Jv(l, a);
  }
  function V1(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var u = l.stateNode, e = l.memoizedState;
        e !== null && (a = e.retryLane);
        break;
      case 19:
        u = l.stateNode;
        break;
      case 22:
        u = l.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    u !== null && u.delete(t), Jv(l, a);
  }
  function L1(l, t) {
    return nf(l, t);
  }
  var Bn = null, Nu = null, Wi = !1, qn = !1, $i = !1, Aa = 0;
  function Yt(l) {
    l !== Nu && l.next === null && (Nu === null ? Bn = Nu = l : Nu = Nu.next = l), qn = !0, Wi || (Wi = !0, J1());
  }
  function ze(l, t) {
    if (!$i && qn) {
      $i = !0;
      do
        for (var a = !1, u = Bn; u !== null; ) {
          if (l !== 0) {
            var e = u.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = u.suspendedLanes, i = u.pingedLanes;
              n = (1 << 31 - rt(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Fv(u, n));
          } else
            n = cl, n = Xe(
              u,
              u === _l ? n : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (n & 3) === 0 || Gu(u, n) || (a = !0, Fv(u, n));
          u = u.next;
        }
      while (a);
      $i = !1;
    }
  }
  function K1() {
    wv();
  }
  function wv() {
    qn = Wi = !1;
    var l = 0;
    Aa !== 0 && ah() && (l = Aa);
    for (var t = vt(), a = null, u = Bn; u !== null; ) {
      var e = u.next, n = Wv(u, t);
      n === 0 ? (u.next = null, a === null ? Bn = e : a.next = e, e === null && (Nu = a)) : (a = u, (l !== 0 || (n & 3) !== 0) && (qn = !0)), u = e;
    }
    Ll !== 0 && Ll !== 5 || ze(l), Aa !== 0 && (Aa = 0);
  }
  function Wv(l, t) {
    for (var a = l.suspendedLanes, u = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - rt(n), i = 1 << f, v = e[f];
      v === -1 ? ((i & a) === 0 || (i & u) !== 0) && (e[f] = Sr(i, t)) : v <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = _l, a = cl, a = Xe(
      l,
      l === t ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u = l.callbackNode, a === 0 || l === t && (bl === 2 || bl === 9) || l.cancelPendingCommit !== null)
      return u !== null && u !== null && ff(u), l.callbackNode = null, l.callbackPriority = 0;
    if ((a & 3) === 0 || Gu(l, a)) {
      if (t = a & -a, t === l.callbackPriority) return t;
      switch (u !== null && ff(u), vf(a)) {
        case 2:
        case 8:
          a = Yc;
          break;
        case 32:
          a = Be;
          break;
        case 268435456:
          a = Gc;
          break;
        default:
          a = Be;
      }
      return u = $v.bind(null, l), a = nf(a, u), l.callbackPriority = t, l.callbackNode = a, t;
    }
    return u !== null && u !== null && ff(u), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function $v(l, t) {
    if (Ll !== 0 && Ll !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var a = l.callbackNode;
    if (jn() && l.callbackNode !== a)
      return null;
    var u = cl;
    return u = Xe(
      l,
      l === _l ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u === 0 ? null : (Cv(l, u, t), Wv(l, vt()), l.callbackNode != null && l.callbackNode === a ? $v.bind(null, l) : null);
  }
  function Fv(l, t) {
    if (jn()) return null;
    Cv(l, t, !0);
  }
  function J1() {
    eh(function() {
      (Sl & 6) !== 0 ? nf(
        qc,
        K1
      ) : wv();
    });
  }
  function Fi() {
    if (Aa === 0) {
      var l = gu;
      l === 0 && (l = qe, qe <<= 1, (qe & 261888) === 0 && (qe = 256)), Aa = l;
    }
    return Aa;
  }
  function kv(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Le("" + l);
  }
  function Iv(l, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, l.id && a.setAttribute("form", l.id), t.parentNode.insertBefore(a, t), l = new FormData(l), a.parentNode.removeChild(a), l;
  }
  function w1(l, t, a, u, e) {
    if (t === "submit" && a && a.stateNode === e) {
      var n = kv(
        (e[ut] || null).action
      ), f = u.submitter;
      f && (t = (t = f[ut] || null) ? kv(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new We(
        "action",
        "action",
        null,
        u,
        e
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (Aa !== 0) {
                  var v = f ? Iv(e, f) : new FormData(e);
                  di(
                    a,
                    {
                      pending: !0,
                      data: v,
                      method: e.method,
                      action: n
                    },
                    null,
                    v
                  );
                }
              } else
                typeof n == "function" && (i.preventDefault(), v = f ? Iv(e, f) : new FormData(e), di(
                  a,
                  {
                    pending: !0,
                    data: v,
                    method: e.method,
                    action: n
                  },
                  n,
                  v
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var ki = 0; ki < Rf.length; ki++) {
    var Ii = Rf[ki], W1 = Ii.toLowerCase(), $1 = Ii[0].toUpperCase() + Ii.slice(1);
    Nt(
      W1,
      "on" + $1
    );
  }
  Nt(U0, "onAnimationEnd"), Nt(C0, "onAnimationIteration"), Nt(H0, "onAnimationStart"), Nt("dblclick", "onDoubleClick"), Nt("focusin", "onFocus"), Nt("focusout", "onBlur"), Nt(o1, "onTransitionRun"), Nt(r1, "onTransitionStart"), Nt(h1, "onTransitionCancel"), Nt(N0, "onTransitionEnd"), uu("onMouseEnter", ["mouseout", "mouseover"]), uu("onMouseLeave", ["mouseout", "mouseover"]), uu("onPointerEnter", ["pointerout", "pointerover"]), uu("onPointerLeave", ["pointerout", "pointerover"]), Ra(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ra(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ra("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ra(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ra(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ra(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Te = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), F1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Te)
  );
  function Pv(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var u = l[a], e = u.event;
      u = u.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = u.length - 1; 0 <= f; f--) {
            var i = u[f], v = i.instance, S = i.currentTarget;
            if (i = i.listener, v !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = S;
            try {
              n(e);
            } catch (M) {
              ke(M);
            }
            e.currentTarget = null, n = v;
          }
        else
          for (f = 0; f < u.length; f++) {
            if (i = u[f], v = i.instance, S = i.currentTarget, i = i.listener, v !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = S;
            try {
              n(e);
            } catch (M) {
              ke(M);
            }
            e.currentTarget = null, n = v;
          }
      }
    }
  }
  function fl(l, t) {
    var a = t[of];
    a === void 0 && (a = t[of] = /* @__PURE__ */ new Set());
    var u = l + "__bubble";
    a.has(u) || (lo(t, l, 2, !1), a.add(u));
  }
  function Pi(l, t, a) {
    var u = 0;
    t && (u |= 4), lo(
      a,
      l,
      u,
      t
    );
  }
  var Yn = "_reactListening" + Math.random().toString(36).slice(2);
  function lc(l) {
    if (!l[Yn]) {
      l[Yn] = !0, wc.forEach(function(a) {
        a !== "selectionchange" && (F1.has(a) || Pi(a, !1, l), Pi(a, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Yn] || (t[Yn] = !0, Pi("selectionchange", !1, t));
    }
  }
  function lo(l, t, a, u) {
    switch (Co(t)) {
      case 2:
        var e = ph;
        break;
      case 8:
        e = _h;
        break;
      default:
        e = yc;
    }
    a = e.bind(
      null,
      t,
      a,
      l
    ), e = void 0, !zf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), u ? e !== void 0 ? l.addEventListener(t, a, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, a, !0) : e !== void 0 ? l.addEventListener(t, a, {
      passive: e
    }) : l.addEventListener(t, a, !1);
  }
  function tc(l, t, a, u, e) {
    var n = u;
    if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
      l: for (; ; ) {
        if (u === null) return;
        var f = u.tag;
        if (f === 3 || f === 4) {
          var i = u.stateNode.containerInfo;
          if (i === e) break;
          if (f === 4)
            for (f = u.return; f !== null; ) {
              var v = f.tag;
              if ((v === 3 || v === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; i !== null; ) {
            if (f = lu(i), f === null) return;
            if (v = f.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              u = n = f;
              continue l;
            }
            i = i.parentNode;
          }
        }
        u = u.return;
      }
    n0(function() {
      var S = n, M = Sf(a), C = [];
      l: {
        var b = R0.get(l);
        if (b !== void 0) {
          var z = We, X = l;
          switch (l) {
            case "keypress":
              if (Je(a) === 0) break l;
            case "keydown":
            case "keyup":
              z = Vr;
              break;
            case "focusin":
              X = "focus", z = pf;
              break;
            case "focusout":
              X = "blur", z = pf;
              break;
            case "beforeblur":
            case "afterblur":
              z = pf;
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
              z = c0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Hr;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Jr;
              break;
            case U0:
            case C0:
            case H0:
              z = xr;
              break;
            case N0:
              z = Wr;
              break;
            case "scroll":
            case "scrollend":
              z = Ur;
              break;
            case "wheel":
              z = Fr;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Br;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = v0;
              break;
            case "toggle":
            case "beforetoggle":
              z = Ir;
          }
          var F = (t & 4) !== 0, pl = !F && (l === "scroll" || l === "scrollend"), m = F ? b !== null ? b + "Capture" : null : b;
          F = [];
          for (var r = S, g; r !== null; ) {
            var D = r;
            if (g = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || g === null || m === null || (D = Vu(r, m), D != null && F.push(
              Ee(r, D, g)
            )), pl) break;
            r = r.return;
          }
          0 < F.length && (b = new z(
            b,
            X,
            null,
            a,
            M
          ), C.push({ event: b, listeners: F }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", z = l === "mouseout" || l === "pointerout", b && a !== gf && (X = a.relatedTarget || a.fromElement) && (lu(X) || X[Pa]))
            break l;
          if ((z || b) && (b = M.window === M ? M : (b = M.ownerDocument) ? b.defaultView || b.parentWindow : window, z ? (X = a.relatedTarget || a.toElement, z = S, X = X ? lu(X) : null, X !== null && (pl = p(X), F = X.tag, X !== pl || F !== 5 && F !== 27 && F !== 6) && (X = null)) : (z = null, X = S), z !== X)) {
            if (F = c0, D = "onMouseLeave", m = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (F = v0, D = "onPointerLeave", m = "onPointerEnter", r = "pointer"), pl = z == null ? b : Zu(z), g = X == null ? b : Zu(X), b = new F(
              D,
              r + "leave",
              z,
              a,
              M
            ), b.target = pl, b.relatedTarget = g, D = null, lu(M) === S && (F = new F(
              m,
              r + "enter",
              X,
              a,
              M
            ), F.target = g, F.relatedTarget = pl, D = F), pl = D, z && X)
              t: {
                for (F = k1, m = z, r = X, g = 0, D = m; D; D = F(D))
                  g++;
                D = 0;
                for (var W = r; W; W = F(W))
                  D++;
                for (; 0 < g - D; )
                  m = F(m), g--;
                for (; 0 < D - g; )
                  r = F(r), D--;
                for (; g--; ) {
                  if (m === r || r !== null && m === r.alternate) {
                    F = m;
                    break t;
                  }
                  m = F(m), r = F(r);
                }
                F = null;
              }
            else F = null;
            z !== null && to(
              C,
              b,
              z,
              F,
              !1
            ), X !== null && pl !== null && to(
              C,
              pl,
              X,
              F,
              !0
            );
          }
        }
        l: {
          if (b = S ? Zu(S) : window, z = b.nodeName && b.nodeName.toLowerCase(), z === "select" || z === "input" && b.type === "file")
            var hl = S0;
          else if (d0(b))
            if (b0)
              hl = c1;
            else {
              hl = f1;
              var Q = n1;
            }
          else
            z = b.nodeName, !z || z.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? S && df(S.elementType) && (hl = S0) : hl = i1;
          if (hl && (hl = hl(l, S))) {
            g0(
              C,
              hl,
              a,
              M
            );
            break l;
          }
          Q && Q(l, b, S), l === "focusout" && S && b.type === "number" && S.memoizedProps.value != null && yf(b, "number", b.value);
        }
        switch (Q = S ? Zu(S) : window, l) {
          case "focusin":
            (d0(Q) || Q.contentEditable === "true") && (su = Q, Cf = S, ku = null);
            break;
          case "focusout":
            ku = Cf = su = null;
            break;
          case "mousedown":
            Hf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hf = !1, O0(C, a, M);
            break;
          case "selectionchange":
            if (v1) break;
          case "keydown":
          case "keyup":
            O0(C, a, M);
        }
        var al;
        if (Mf)
          l: {
            switch (l) {
              case "compositionstart":
                var sl = "onCompositionStart";
                break l;
              case "compositionend":
                sl = "onCompositionEnd";
                break l;
              case "compositionupdate":
                sl = "onCompositionUpdate";
                break l;
            }
            sl = void 0;
          }
        else
          cu ? m0(l, a) && (sl = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (sl = "onCompositionStart");
        sl && (o0 && a.locale !== "ko" && (cu || sl !== "onCompositionStart" ? sl === "onCompositionEnd" && cu && (al = f0()) : (ia = M, Tf = "value" in ia ? ia.value : ia.textContent, cu = !0)), Q = Gn(S, sl), 0 < Q.length && (sl = new s0(
          sl,
          l,
          null,
          a,
          M
        ), C.push({ event: sl, listeners: Q }), al ? sl.data = al : (al = y0(a), al !== null && (sl.data = al)))), (al = l1 ? t1(l, a) : a1(l, a)) && (sl = Gn(S, "onBeforeInput"), 0 < sl.length && (Q = new s0(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          M
        ), C.push({
          event: Q,
          listeners: sl
        }), Q.data = al)), w1(
          C,
          l,
          S,
          a,
          M
        );
      }
      Pv(C, t);
    });
  }
  function Ee(l, t, a) {
    return {
      instance: l,
      listener: t,
      currentTarget: a
    };
  }
  function Gn(l, t) {
    for (var a = t + "Capture", u = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = Vu(l, a), e != null && u.unshift(
        Ee(l, e, n)
      ), e = Vu(l, t), e != null && u.push(
        Ee(l, e, n)
      )), l.tag === 3) return u;
      l = l.return;
    }
    return [];
  }
  function k1(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function to(l, t, a, u, e) {
    for (var n = t._reactName, f = []; a !== null && a !== u; ) {
      var i = a, v = i.alternate, S = i.stateNode;
      if (i = i.tag, v !== null && v === u) break;
      i !== 5 && i !== 26 && i !== 27 || S === null || (v = S, e ? (S = Vu(a, n), S != null && f.unshift(
        Ee(a, S, v)
      )) : e || (S = Vu(a, n), S != null && f.push(
        Ee(a, S, v)
      ))), a = a.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var I1 = /\r\n?/g, P1 = /\u0000|\uFFFD/g;
  function ao(l) {
    return (typeof l == "string" ? l : "" + l).replace(I1, `
`).replace(P1, "");
  }
  function uo(l, t) {
    return t = ao(t), ao(l) === t;
  }
  function Al(l, t, a, u, e, n) {
    switch (a) {
      case "children":
        typeof u == "string" ? t === "body" || t === "textarea" && u === "" || nu(l, u) : (typeof u == "number" || typeof u == "bigint") && t !== "body" && nu(l, "" + u);
        break;
      case "className":
        Ze(l, "class", u);
        break;
      case "tabIndex":
        Ze(l, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ze(l, a, u);
        break;
      case "style":
        u0(l, u, n);
        break;
      case "data":
        if (t !== "object") {
          Ze(l, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(a);
          break;
        }
        u = Le("" + u), l.setAttribute(a, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && Al(l, t, "name", e.name, e, null), Al(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), Al(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), Al(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (Al(l, t, "encType", e.encType, e, null), Al(l, t, "method", e.method, e, null), Al(l, t, "target", e.target, e, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(a);
          break;
        }
        u = Le("" + u), l.setAttribute(a, u);
        break;
      case "onClick":
        u != null && (l.onclick = Xt);
        break;
      case "onScroll":
        u != null && fl("scroll", l);
        break;
      case "onScrollEnd":
        u != null && fl("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(c(61));
          if (a = u.__html, a != null) {
            if (e.children != null) throw Error(c(60));
            l.innerHTML = a;
          }
        }
        break;
      case "multiple":
        l.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        l.muted = u && typeof u != "function" && typeof u != "symbol";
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
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        a = Le("" + u), l.setAttributeNS(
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
        u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, "" + u) : l.removeAttribute(a);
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
        u && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        u === !0 ? l.setAttribute(a, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, u) : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? l.setAttribute(a, u) : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? l.removeAttribute(a) : l.setAttribute(a, u);
        break;
      case "popover":
        fl("beforetoggle", l), fl("toggle", l), Qe(l, "popover", u);
        break;
      case "xlinkActuate":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        Gt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        Gt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        Gt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        Gt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        Qe(l, "is", u);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Or.get(a) || a, Qe(l, a, u));
    }
  }
  function ac(l, t, a, u, e, n) {
    switch (a) {
      case "style":
        u0(l, u, n);
        break;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(c(61));
          if (a = u.__html, a != null) {
            if (e.children != null) throw Error(c(60));
            l.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof u == "string" ? nu(l, u) : (typeof u == "number" || typeof u == "bigint") && nu(l, "" + u);
        break;
      case "onScroll":
        u != null && fl("scroll", l);
        break;
      case "onScrollEnd":
        u != null && fl("scrollend", l);
        break;
      case "onClick":
        u != null && (l.onclick = Xt);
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
        if (!Wc.hasOwnProperty(a))
          l: {
            if (a[0] === "o" && a[1] === "n" && (e = a.endsWith("Capture"), t = a.slice(2, e ? a.length - 7 : void 0), n = l[ut] || null, n = n != null ? n[a] : null, typeof n == "function" && l.removeEventListener(t, n, e), typeof u == "function")) {
              typeof n != "function" && n !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(t, u, e);
              break l;
            }
            a in l ? l[a] = u : u === !0 ? l.setAttribute(a, "") : Qe(l, a, u);
          }
    }
  }
  function kl(l, t, a) {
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
        fl("error", l), fl("load", l);
        var u = !1, e = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var f = a[n];
            if (f != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Al(l, t, n, f, a, null);
              }
          }
        e && Al(l, t, "srcSet", a.srcSet, a, null), u && Al(l, t, "src", a.src, a, null);
        return;
      case "input":
        fl("invalid", l);
        var i = n = f = e = null, v = null, S = null;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var M = a[u];
            if (M != null)
              switch (u) {
                case "name":
                  e = M;
                  break;
                case "type":
                  f = M;
                  break;
                case "checked":
                  v = M;
                  break;
                case "defaultChecked":
                  S = M;
                  break;
                case "value":
                  n = M;
                  break;
                case "defaultValue":
                  i = M;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (M != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Al(l, t, u, M, a, null);
              }
          }
        Pc(
          l,
          n,
          i,
          v,
          S,
          f,
          e,
          !1
        );
        return;
      case "select":
        fl("invalid", l), u = f = n = null;
        for (e in a)
          if (a.hasOwnProperty(e) && (i = a[e], i != null))
            switch (e) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                u = i;
              default:
                Al(l, t, e, i, a, null);
            }
        t = n, a = f, l.multiple = !!u, t != null ? eu(l, !!u, t, !1) : a != null && eu(l, !!u, a, !0);
        return;
      case "textarea":
        fl("invalid", l), n = e = u = null;
        for (f in a)
          if (a.hasOwnProperty(f) && (i = a[f], i != null))
            switch (f) {
              case "value":
                u = i;
                break;
              case "defaultValue":
                e = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(c(91));
                break;
              default:
                Al(l, t, f, i, a, null);
            }
        t0(l, u, e, n);
        return;
      case "option":
        for (v in a)
          if (a.hasOwnProperty(v) && (u = a[v], u != null))
            switch (v) {
              case "selected":
                l.selected = u && typeof u != "function" && typeof u != "symbol";
                break;
              default:
                Al(l, t, v, u, a, null);
            }
        return;
      case "dialog":
        fl("beforetoggle", l), fl("toggle", l), fl("cancel", l), fl("close", l);
        break;
      case "iframe":
      case "object":
        fl("load", l);
        break;
      case "video":
      case "audio":
        for (u = 0; u < Te.length; u++)
          fl(Te[u], l);
        break;
      case "image":
        fl("error", l), fl("load", l);
        break;
      case "details":
        fl("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        fl("error", l), fl("load", l);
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
        for (S in a)
          if (a.hasOwnProperty(S) && (u = a[S], u != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Al(l, t, S, u, a, null);
            }
        return;
      default:
        if (df(t)) {
          for (M in a)
            a.hasOwnProperty(M) && (u = a[M], u !== void 0 && ac(
              l,
              t,
              M,
              u,
              a,
              void 0
            ));
          return;
        }
    }
    for (i in a)
      a.hasOwnProperty(i) && (u = a[i], u != null && Al(l, t, i, u, a, null));
  }
  function lh(l, t, a, u) {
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
        var e = null, n = null, f = null, i = null, v = null, S = null, M = null;
        for (z in a) {
          var C = a[z];
          if (a.hasOwnProperty(z) && C != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = C;
              default:
                u.hasOwnProperty(z) || Al(l, t, z, null, u, C);
            }
        }
        for (var b in u) {
          var z = u[b];
          if (C = a[b], u.hasOwnProperty(b) && (z != null || C != null))
            switch (b) {
              case "type":
                n = z;
                break;
              case "name":
                e = z;
                break;
              case "checked":
                S = z;
                break;
              case "defaultChecked":
                M = z;
                break;
              case "value":
                f = z;
                break;
              case "defaultValue":
                i = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(c(137, t));
                break;
              default:
                z !== C && Al(
                  l,
                  t,
                  b,
                  z,
                  u,
                  C
                );
            }
        }
        mf(
          l,
          f,
          i,
          v,
          S,
          M,
          n,
          e
        );
        return;
      case "select":
        z = f = i = b = null;
        for (n in a)
          if (v = a[n], a.hasOwnProperty(n) && v != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                z = v;
              default:
                u.hasOwnProperty(n) || Al(
                  l,
                  t,
                  n,
                  null,
                  u,
                  v
                );
            }
        for (e in u)
          if (n = u[e], v = a[e], u.hasOwnProperty(e) && (n != null || v != null))
            switch (e) {
              case "value":
                b = n;
                break;
              case "defaultValue":
                i = n;
                break;
              case "multiple":
                f = n;
              default:
                n !== v && Al(
                  l,
                  t,
                  e,
                  n,
                  u,
                  v
                );
            }
        t = i, a = f, u = z, b != null ? eu(l, !!a, b, !1) : !!u != !!a && (t != null ? eu(l, !!a, t, !0) : eu(l, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        z = b = null;
        for (i in a)
          if (e = a[i], a.hasOwnProperty(i) && e != null && !u.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                Al(l, t, i, null, u, e);
            }
        for (f in u)
          if (e = u[f], n = a[f], u.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                b = e;
                break;
              case "defaultValue":
                z = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(c(91));
                break;
              default:
                e !== n && Al(l, t, f, e, u, n);
            }
        l0(l, b, z);
        return;
      case "option":
        for (var X in a)
          if (b = a[X], a.hasOwnProperty(X) && b != null && !u.hasOwnProperty(X))
            switch (X) {
              case "selected":
                l.selected = !1;
                break;
              default:
                Al(
                  l,
                  t,
                  X,
                  null,
                  u,
                  b
                );
            }
        for (v in u)
          if (b = u[v], z = a[v], u.hasOwnProperty(v) && b !== z && (b != null || z != null))
            switch (v) {
              case "selected":
                l.selected = b && typeof b != "function" && typeof b != "symbol";
                break;
              default:
                Al(
                  l,
                  t,
                  v,
                  b,
                  u,
                  z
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
        for (var F in a)
          b = a[F], a.hasOwnProperty(F) && b != null && !u.hasOwnProperty(F) && Al(l, t, F, null, u, b);
        for (S in u)
          if (b = u[S], z = a[S], u.hasOwnProperty(S) && b !== z && (b != null || z != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(c(137, t));
                break;
              default:
                Al(
                  l,
                  t,
                  S,
                  b,
                  u,
                  z
                );
            }
        return;
      default:
        if (df(t)) {
          for (var pl in a)
            b = a[pl], a.hasOwnProperty(pl) && b !== void 0 && !u.hasOwnProperty(pl) && ac(
              l,
              t,
              pl,
              void 0,
              u,
              b
            );
          for (M in u)
            b = u[M], z = a[M], !u.hasOwnProperty(M) || b === z || b === void 0 && z === void 0 || ac(
              l,
              t,
              M,
              b,
              u,
              z
            );
          return;
        }
    }
    for (var m in a)
      b = a[m], a.hasOwnProperty(m) && b != null && !u.hasOwnProperty(m) && Al(l, t, m, null, u, b);
    for (C in u)
      b = u[C], z = a[C], !u.hasOwnProperty(C) || b === z || b == null && z == null || Al(l, t, C, b, u, z);
  }
  function eo(l) {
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
  function th() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), u = 0; u < a.length; u++) {
        var e = a[u], n = e.transferSize, f = e.initiatorType, i = e.duration;
        if (n && i && eo(f)) {
          for (f = 0, i = e.responseEnd, u += 1; u < a.length; u++) {
            var v = a[u], S = v.startTime;
            if (S > i) break;
            var M = v.transferSize, C = v.initiatorType;
            M && eo(C) && (v = v.responseEnd, f += M * (v < i ? 1 : (i - S) / (v - S)));
          }
          if (--u, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var uc = null, ec = null;
  function Xn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function no(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fo(l, t) {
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
  function nc(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fc = null;
  function ah() {
    var l = window.event;
    return l && l.type === "popstate" ? l === fc ? !1 : (fc = l, !0) : (fc = null, !1);
  }
  var io = typeof setTimeout == "function" ? setTimeout : void 0, uh = typeof clearTimeout == "function" ? clearTimeout : void 0, co = typeof Promise == "function" ? Promise : void 0, eh = typeof queueMicrotask == "function" ? queueMicrotask : typeof co < "u" ? function(l) {
    return co.resolve(null).then(l).catch(nh);
  } : io;
  function nh(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function pa(l) {
    return l === "head";
  }
  function so(l, t) {
    var a = t, u = 0;
    do {
      var e = a.nextSibling;
      if (l.removeChild(a), e && e.nodeType === 8)
        if (a = e.data, a === "/$" || a === "/&") {
          if (u === 0) {
            l.removeChild(e), Bu(t);
            return;
          }
          u--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          u++;
        else if (a === "html")
          Ae(l.ownerDocument.documentElement);
        else if (a === "head") {
          a = l.ownerDocument.head, Ae(a);
          for (var n = a.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[Qu] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = f;
          }
        } else
          a === "body" && Ae(l.ownerDocument.body);
      a = e;
    } while (a);
    Bu(t);
  }
  function vo(l, t) {
    var a = l;
    l = 0;
    do {
      var u = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), u && u.nodeType === 8)
        if (a = u.data, a === "/$") {
          if (l === 0) break;
          l--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
      a = u;
    } while (a);
  }
  function ic(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ic(a), rf(a);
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
  function fh(l, t, a, u) {
    for (; l.nodeType === 1; ) {
      var e = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (u) {
        if (!l[Qu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ut(l.nextSibling), l === null) break;
    }
    return null;
  }
  function ih(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function oo(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function cc(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function sc(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function ch(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var u = function() {
        t(), a.removeEventListener("DOMContentLoaded", u);
      };
      a.addEventListener("DOMContentLoaded", u), l._reactRetry = u;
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
  function ro(l) {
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
  function ho(l) {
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
  function mo(l, t, a) {
    switch (t = Xn(a), l) {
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
  function Ae(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    rf(l);
  }
  var Ct = /* @__PURE__ */ new Map(), yo = /* @__PURE__ */ new Set();
  function Qn(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var aa = N.d;
  N.d = {
    f: sh,
    r: vh,
    D: oh,
    C: rh,
    L: hh,
    m: mh,
    X: dh,
    S: yh,
    M: gh
  };
  function sh() {
    var l = aa.f(), t = Nn();
    return l || t;
  }
  function vh(l) {
    var t = tu(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ns(t) : aa.r(l);
  }
  var Ru = typeof document > "u" ? null : document;
  function go(l, t, a) {
    var u = Ru;
    if (u && typeof t == "string" && t) {
      var e = Et(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof a == "string" && (e += '[crossorigin="' + a + '"]'), yo.has(e) || (yo.add(e), l = { rel: l, crossOrigin: a, href: t }, u.querySelector(e) === null && (t = u.createElement("link"), kl(t, "link", l), Kl(t), u.head.appendChild(t)));
    }
  }
  function oh(l) {
    aa.D(l), go("dns-prefetch", l, null);
  }
  function rh(l, t) {
    aa.C(l, t), go("preconnect", l, t);
  }
  function hh(l, t, a) {
    aa.L(l, t, a);
    var u = Ru;
    if (u && l && t) {
      var e = 'link[rel="preload"][as="' + Et(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (e += '[imagesrcset="' + Et(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (e += '[imagesizes="' + Et(
        a.imageSizes
      ) + '"]')) : e += '[href="' + Et(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = xu(l);
          break;
        case "script":
          n = ju(l);
      }
      Ct.has(n) || (l = T(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : l,
          as: t
        },
        a
      ), Ct.set(n, l), u.querySelector(e) !== null || t === "style" && u.querySelector(pe(n)) || t === "script" && u.querySelector(_e(n)) || (t = u.createElement("link"), kl(t, "link", l), Kl(t), u.head.appendChild(t)));
    }
  }
  function mh(l, t) {
    aa.m(l, t);
    var a = Ru;
    if (a && l) {
      var u = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + Et(u) + '"][href="' + Et(l) + '"]', n = e;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ju(l);
      }
      if (!Ct.has(n) && (l = T({ rel: "modulepreload", href: l }, t), Ct.set(n, l), a.querySelector(e) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(_e(n)))
              return;
        }
        u = a.createElement("link"), kl(u, "link", l), Kl(u), a.head.appendChild(u);
      }
    }
  }
  function yh(l, t, a) {
    aa.S(l, t, a);
    var u = Ru;
    if (u && l) {
      var e = au(u).hoistableStyles, n = xu(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var i = { loading: 0, preload: null };
        if (f = u.querySelector(
          pe(n)
        ))
          i.loading = 5;
        else {
          l = T(
            { rel: "stylesheet", href: l, "data-precedence": t },
            a
          ), (a = Ct.get(n)) && oc(l, a);
          var v = f = u.createElement("link");
          Kl(v), kl(v, "link", l), v._p = new Promise(function(S, M) {
            v.onload = S, v.onerror = M;
          }), v.addEventListener("load", function() {
            i.loading |= 1;
          }), v.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Zn(f, t, u);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: i
        }, e.set(n, f);
      }
    }
  }
  function dh(l, t) {
    aa.X(l, t);
    var a = Ru;
    if (a && l) {
      var u = au(a).hoistableScripts, e = ju(l), n = u.get(e);
      n || (n = a.querySelector(_e(e)), n || (l = T({ src: l, async: !0 }, t), (t = Ct.get(e)) && rc(l, t), n = a.createElement("script"), Kl(n), kl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(e, n));
    }
  }
  function gh(l, t) {
    aa.M(l, t);
    var a = Ru;
    if (a && l) {
      var u = au(a).hoistableScripts, e = ju(l), n = u.get(e);
      n || (n = a.querySelector(_e(e)), n || (l = T({ src: l, async: !0, type: "module" }, t), (t = Ct.get(e)) && rc(l, t), n = a.createElement("script"), Kl(n), kl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(e, n));
    }
  }
  function So(l, t, a, u) {
    var e = (e = k.current) ? Qn(e) : null;
    if (!e) throw Error(c(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = xu(a.href), a = au(
          e
        ).hoistableStyles, u = a.get(t), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          l = xu(a.href);
          var n = au(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            pe(l)
          )) && !n._p && (f.instance = n, f.state.loading = 5), Ct.has(l) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Ct.set(l, a), n || Sh(
            e,
            l,
            a,
            f.state
          ))), t && u === null)
            throw Error(c(528, ""));
          return f;
        }
        if (t && u !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ju(a), a = au(
          e
        ).hoistableScripts, u = a.get(t), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, l));
    }
  }
  function xu(l) {
    return 'href="' + Et(l) + '"';
  }
  function pe(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function bo(l) {
    return T({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Sh(l, t, a, u) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? u.loading = 1 : (t = l.createElement("link"), u.preload = t, t.addEventListener("load", function() {
      return u.loading |= 1;
    }), t.addEventListener("error", function() {
      return u.loading |= 2;
    }), kl(t, "link", a), Kl(t), l.head.appendChild(t));
  }
  function ju(l) {
    return '[src="' + Et(l) + '"]';
  }
  function _e(l) {
    return "script[async]" + l;
  }
  function zo(l, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var u = l.querySelector(
            'style[data-href~="' + Et(a.href) + '"]'
          );
          if (u)
            return t.instance = u, Kl(u), u;
          var e = T({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return u = (l.ownerDocument || l).createElement(
            "style"
          ), Kl(u), kl(u, "style", e), Zn(u, a.precedence, l), t.instance = u;
        case "stylesheet":
          e = xu(a.href);
          var n = l.querySelector(
            pe(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Kl(n), n;
          u = bo(a), (e = Ct.get(e)) && oc(u, e), n = (l.ownerDocument || l).createElement("link"), Kl(n);
          var f = n;
          return f._p = new Promise(function(i, v) {
            f.onload = i, f.onerror = v;
          }), kl(n, "link", u), t.state.loading |= 4, Zn(n, a.precedence, l), t.instance = n;
        case "script":
          return n = ju(a.src), (e = l.querySelector(
            _e(n)
          )) ? (t.instance = e, Kl(e), e) : (u = a, (e = Ct.get(n)) && (u = T({}, a), rc(u, e)), l = l.ownerDocument || l, e = l.createElement("script"), Kl(e), kl(e, "link", u), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (u = t.instance, t.state.loading |= 4, Zn(u, a.precedence, l));
    return t.instance;
  }
  function Zn(l, t, a) {
    for (var u = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = u.length ? u[u.length - 1] : null, n = e, f = 0; f < u.length; f++) {
      var i = u[f];
      if (i.dataset.precedence === t) n = i;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild));
  }
  function oc(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function rc(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Vn = null;
  function To(l, t, a) {
    if (Vn === null) {
      var u = /* @__PURE__ */ new Map(), e = Vn = /* @__PURE__ */ new Map();
      e.set(a, u);
    } else
      e = Vn, u = e.get(a), u || (u = /* @__PURE__ */ new Map(), e.set(a, u));
    if (u.has(l)) return u;
    for (u.set(l, null), a = a.getElementsByTagName(l), e = 0; e < a.length; e++) {
      var n = a[e];
      if (!(n[Qu] || n[wl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = u.get(f);
        i ? i.push(n) : u.set(f, [n]);
      }
    }
    return u;
  }
  function Eo(l, t, a) {
    l = l.ownerDocument || l, l.head.insertBefore(
      a,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function bh(l, t, a) {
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
  function Ao(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function zh(l, t, a, u) {
    if (a.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var e = xu(u.href), n = t.querySelector(
          pe(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Ln.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, Kl(n);
          return;
        }
        n = t.ownerDocument || t, u = bo(u), (e = Ct.get(e)) && oc(u, e), n = n.createElement("link"), Kl(n);
        var f = n;
        f._p = new Promise(function(i, v) {
          f.onload = i, f.onerror = v;
        }), kl(n, "link", u), a.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = Ln.bind(l), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var hc = 0;
  function Th(l, t) {
    return l.stylesheets && l.count === 0 && Jn(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
      var u = setTimeout(function() {
        if (l.stylesheets && Jn(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && hc === 0 && (hc = 62500 * th());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Jn(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > hc ? 50 : 800) + t
      );
      return l.unsuspend = a, function() {
        l.unsuspend = null, clearTimeout(u), clearTimeout(e);
      };
    } : null;
  }
  function Ln() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Jn(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var Kn = null;
  function Jn(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Kn = /* @__PURE__ */ new Map(), t.forEach(Eh, l), Kn = null, Ln.call(l));
  }
  function Eh(l, t) {
    if (!(t.state.loading & 4)) {
      var a = Kn.get(l);
      if (a) var u = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Kn.set(l, a);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (a.set(f.dataset.precedence, f), u = f);
        }
        u && a.set(null, u);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = a.get(f) || u, n === u && a.set(null, e), a.set(f, e), this.count++, u = Ln.bind(this), e.addEventListener("load", u), e.addEventListener("error", u), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var Me = {
    $$typeof: il,
    Provider: null,
    Consumer: null,
    _currentValue: V,
    _currentValue2: V,
    _threadCount: 0
  };
  function Ah(l, t, a, u, e, n, f, i, v) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cf(0), this.hiddenUpdates = cf(null), this.identifierPrefix = u, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function po(l, t, a, u, e, n, f, i, v, S, M, C) {
    return l = new Ah(
      l,
      t,
      a,
      f,
      v,
      S,
      M,
      C,
      i
    ), t = 1, n === !0 && (t |= 24), n = mt(3, null, null, t), l.current = n, n.stateNode = l, t = Jf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: u,
      isDehydrated: a,
      cache: t
    }, Ff(n), l;
  }
  function _o(l) {
    return l ? (l = ru, l) : ru;
  }
  function Mo(l, t, a, u, e, n) {
    e = _o(e), u.context === null ? u.context = e : u.pendingContext = e, u = ha(t), u.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (u.callback = n), a = ma(l, u, t), a !== null && (st(a, l, t), ee(a, l, t));
  }
  function Oo(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function mc(l, t) {
    Oo(l, t), (l = l.alternate) && Oo(l, t);
  }
  function Do(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = qa(l, 67108864);
      t !== null && st(t, l, 67108864), mc(l, 67108864);
    }
  }
  function Uo(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = bt();
      t = sf(t);
      var a = qa(l, t);
      a !== null && st(a, l, t), mc(l, t);
    }
  }
  var wn = !0;
  function ph(l, t, a, u) {
    var e = A.T;
    A.T = null;
    var n = N.p;
    try {
      N.p = 2, yc(l, t, a, u);
    } finally {
      N.p = n, A.T = e;
    }
  }
  function _h(l, t, a, u) {
    var e = A.T;
    A.T = null;
    var n = N.p;
    try {
      N.p = 8, yc(l, t, a, u);
    } finally {
      N.p = n, A.T = e;
    }
  }
  function yc(l, t, a, u) {
    if (wn) {
      var e = dc(u);
      if (e === null)
        tc(
          l,
          t,
          u,
          Wn,
          a
        ), Ho(l, u);
      else if (Oh(
        e,
        l,
        t,
        a,
        u
      ))
        u.stopPropagation();
      else if (Ho(l, u), t & 4 && -1 < Mh.indexOf(l)) {
        for (; e !== null; ) {
          var n = tu(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = Na(n.pendingLanes);
                  if (f !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f; ) {
                      var v = 1 << 31 - rt(f);
                      i.entanglements[1] |= v, f &= ~v;
                    }
                    Yt(n), (Sl & 6) === 0 && (Cn = vt() + 500, ze(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = qa(n, 2), i !== null && st(i, n, 2), Nn(), mc(n, 2);
            }
          if (n = dc(u), n === null && tc(
            l,
            t,
            u,
            Wn,
            a
          ), n === e) break;
          e = n;
        }
        e !== null && u.stopPropagation();
      } else
        tc(
          l,
          t,
          u,
          null,
          a
        );
    }
  }
  function dc(l) {
    return l = Sf(l), gc(l);
  }
  var Wn = null;
  function gc(l) {
    if (Wn = null, l = lu(l), l !== null) {
      var t = p(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (l = H(t), l !== null) return l;
          l = null;
        } else if (a === 31) {
          if (l = R(t), l !== null) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Wn = l, null;
  }
  function Co(l) {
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
        switch (or()) {
          case qc:
            return 2;
          case Yc:
            return 8;
          case Be:
          case rr:
            return 32;
          case Gc:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Sc = !1, _a = null, Ma = null, Oa = null, Oe = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new Map(), Da = [], Mh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ho(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        Ma = null;
        break;
      case "mouseover":
      case "mouseout":
        Oa = null;
        break;
      case "pointerover":
      case "pointerout":
        Oe.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        De.delete(t.pointerId);
    }
  }
  function Ue(l, t, a, u, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: u,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = tu(t), t !== null && Do(t)), l) : (l.eventSystemFlags |= u, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function Oh(l, t, a, u, e) {
    switch (t) {
      case "focusin":
        return _a = Ue(
          _a,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "dragenter":
        return Ma = Ue(
          Ma,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "mouseover":
        return Oa = Ue(
          Oa,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return Oe.set(
          n,
          Ue(
            Oe.get(n) || null,
            l,
            t,
            a,
            u,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, De.set(
          n,
          Ue(
            De.get(n) || null,
            l,
            t,
            a,
            u,
            e
          )
        ), !0;
    }
    return !1;
  }
  function No(l) {
    var t = lu(l.target);
    if (t !== null) {
      var a = p(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = H(a), t !== null) {
            l.blockedOn = t, Kc(l.priority, function() {
              Uo(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = R(a), t !== null) {
            l.blockedOn = t, Kc(l.priority, function() {
              Uo(a);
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
  function $n(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var a = dc(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var u = new a.constructor(
          a.type,
          a
        );
        gf = u, a.target.dispatchEvent(u), gf = null;
      } else
        return t = tu(a), t !== null && Do(t), l.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Ro(l, t, a) {
    $n(l) && a.delete(t);
  }
  function Dh() {
    Sc = !1, _a !== null && $n(_a) && (_a = null), Ma !== null && $n(Ma) && (Ma = null), Oa !== null && $n(Oa) && (Oa = null), Oe.forEach(Ro), De.forEach(Ro);
  }
  function Fn(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Sc || (Sc = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Dh
    )));
  }
  var kn = null;
  function xo(l) {
    kn !== l && (kn = l, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        kn === l && (kn = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t], u = l[t + 1], e = l[t + 2];
          if (typeof u != "function") {
            if (gc(u || a) === null)
              continue;
            break;
          }
          var n = tu(a);
          n !== null && (l.splice(t, 3), t -= 3, di(
            n,
            {
              pending: !0,
              data: e,
              method: a.method,
              action: u
            },
            u,
            e
          ));
        }
      }
    ));
  }
  function Bu(l) {
    function t(v) {
      return Fn(v, l);
    }
    _a !== null && Fn(_a, l), Ma !== null && Fn(Ma, l), Oa !== null && Fn(Oa, l), Oe.forEach(t), De.forEach(t);
    for (var a = 0; a < Da.length; a++) {
      var u = Da[a];
      u.blockedOn === l && (u.blockedOn = null);
    }
    for (; 0 < Da.length && (a = Da[0], a.blockedOn === null); )
      No(a), a.blockedOn === null && Da.shift();
    if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
      for (u = 0; u < a.length; u += 3) {
        var e = a[u], n = a[u + 1], f = e[ut] || null;
        if (typeof n == "function")
          f || xo(a);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[ut] || null)
              i = f.formAction;
            else if (gc(e) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? a[u + 1] = i : (a.splice(u, 3), u -= 3), xo(a);
        }
      }
  }
  function jo() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), u || setTimeout(a, 20);
    }
    function a() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        u = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function bc(l) {
    this._internalRoot = l;
  }
  In.prototype.render = bc.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var a = t.current, u = bt();
    Mo(a, u, l, t, null, null);
  }, In.prototype.unmount = bc.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Mo(l.current, 2, null, l, null, null), Nn(), t[Pa] = null;
    }
  };
  function In(l) {
    this._internalRoot = l;
  }
  In.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Lc();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < Da.length && t !== 0 && t < Da[a].priority; a++) ;
      Da.splice(a, 0, l), a === 0 && No(l);
    }
  };
  var Bo = h.version;
  if (Bo !== "19.2.4")
    throw Error(
      c(
        527,
        Bo,
        "19.2.4"
      )
    );
  N.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(c(188)) : (l = Object.keys(l).join(","), Error(c(268, l)));
    return l = d(t), l = l !== null ? O(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Uh = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: A,
    reconcilerVersion: "19.2.4"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pn.isDisabled && Pn.supportsFiber)
      try {
        Yu = Pn.inject(
          Uh
        ), ot = Pn;
      } catch {
      }
  }
  return He.createRoot = function(l, t) {
    if (!E(l)) throw Error(c(299));
    var a = !1, u = "", e = Zs, n = Vs, f = Ls;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = po(
      l,
      1,
      !1,
      null,
      null,
      a,
      u,
      null,
      e,
      n,
      f,
      jo
    ), l[Pa] = t.current, lc(l), new bc(t);
  }, He.hydrateRoot = function(l, t, a) {
    if (!E(l)) throw Error(c(299));
    var u = !1, e = "", n = Zs, f = Vs, i = Ls, v = null;
    return a != null && (a.unstable_strictMode === !0 && (u = !0), a.identifierPrefix !== void 0 && (e = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (f = a.onCaughtError), a.onRecoverableError !== void 0 && (i = a.onRecoverableError), a.formState !== void 0 && (v = a.formState)), t = po(
      l,
      1,
      !0,
      t,
      a ?? null,
      u,
      e,
      v,
      n,
      f,
      i,
      jo
    ), t.context = _o(null), a = t.current, u = bt(), u = sf(u), e = ha(u), e.callback = null, ma(a, e, u), a = u, t.current.lanes = a, Xu(t, a), Yt(t), l[Pa] = t.current, lc(l), new In(t);
  }, He.version = "19.2.4", He;
}
var Jo;
function Gh() {
  if (Jo) return Ec.exports;
  Jo = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (h) {
        console.error(h);
      }
  }
  return s(), Ec.exports = Yh(), Ec.exports;
}
var Xh = Gh(), lt = Uint8Array, zt = Uint16Array, Rc = Int32Array, xc = new lt([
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
]), jc = new lt([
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
]), wo = new lt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), lr = function(s, h) {
  for (var y = new zt(31), c = 0; c < 31; ++c)
    y[c] = h += 1 << s[c - 1];
  for (var E = new Rc(y[30]), c = 1; c < 30; ++c)
    for (var p = y[c]; p < y[c + 1]; ++p)
      E[p] = p - y[c] << 5 | c;
  return { b: y, r: E };
}, tr = lr(xc, 2), Qh = tr.b, Oc = tr.r;
Qh[28] = 258, Oc[258] = 28;
var Zh = lr(jc, 0), Wo = Zh.r, Dc = new zt(32768);
for (var Dl = 0; Dl < 32768; ++Dl) {
  var Ca = (Dl & 43690) >> 1 | (Dl & 21845) << 1;
  Ca = (Ca & 52428) >> 2 | (Ca & 13107) << 2, Ca = (Ca & 61680) >> 4 | (Ca & 3855) << 4, Dc[Dl] = ((Ca & 65280) >> 8 | (Ca & 255) << 8) >> 1;
}
var xe = (function(s, h, y) {
  for (var c = s.length, E = 0, p = new zt(h); E < c; ++E)
    s[E] && ++p[s[E] - 1];
  var H = new zt(h);
  for (E = 1; E < h; ++E)
    H[E] = H[E - 1] + p[E - 1] << 1;
  var R;
  if (y) {
    R = new zt(1 << h);
    var _ = 15 - h;
    for (E = 0; E < c; ++E)
      if (s[E])
        for (var d = E << 4 | s[E], O = h - s[E], T = H[s[E] - 1]++ << O, B = T | (1 << O) - 1; T <= B; ++T)
          R[Dc[T] >> _] = d;
  } else
    for (R = new zt(c), E = 0; E < c; ++E)
      s[E] && (R[E] = Dc[H[s[E] - 1]++] >> 15 - s[E]);
  return R;
}), Fa = new lt(288);
for (var Dl = 0; Dl < 144; ++Dl)
  Fa[Dl] = 8;
for (var Dl = 144; Dl < 256; ++Dl)
  Fa[Dl] = 9;
for (var Dl = 256; Dl < 280; ++Dl)
  Fa[Dl] = 7;
for (var Dl = 280; Dl < 288; ++Dl)
  Fa[Dl] = 8;
var lf = new lt(32);
for (var Dl = 0; Dl < 32; ++Dl)
  lf[Dl] = 5;
var Vh = /* @__PURE__ */ xe(Fa, 9, 0), Lh = /* @__PURE__ */ xe(lf, 5, 0), ar = function(s) {
  return (s + 7) / 8 | 0;
}, ur = function(s, h, y) {
  return (y == null || y > s.length) && (y = s.length), new lt(s.subarray(h, y));
}, Kh = [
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
], tf = function(s, h, y) {
  var c = new Error(h || Kh[s]);
  if (c.code = s, Error.captureStackTrace && Error.captureStackTrace(c, tf), !y)
    throw c;
  return c;
}, ua = function(s, h, y) {
  y <<= h & 7;
  var c = h / 8 | 0;
  s[c] |= y, s[c + 1] |= y >> 8;
}, Ne = function(s, h, y) {
  y <<= h & 7;
  var c = h / 8 | 0;
  s[c] |= y, s[c + 1] |= y >> 8, s[c + 2] |= y >> 16;
}, Mc = function(s, h) {
  for (var y = [], c = 0; c < s.length; ++c)
    s[c] && y.push({ s: c, f: s[c] });
  var E = y.length, p = y.slice();
  if (!E)
    return { t: nr, l: 0 };
  if (E == 1) {
    var H = new lt(y[0].s + 1);
    return H[y[0].s] = 1, { t: H, l: 1 };
  }
  y.sort(function(P, tl) {
    return P.f - tl.f;
  }), y.push({ s: -1, f: 25001 });
  var R = y[0], _ = y[1], d = 0, O = 1, T = 2;
  for (y[0] = { s: -1, f: R.f + _.f, l: R, r: _ }; O != E - 1; )
    R = y[y[d].f < y[T].f ? d++ : T++], _ = y[d != O && y[d].f < y[T].f ? d++ : T++], y[O++] = { s: -1, f: R.f + _.f, l: R, r: _ };
  for (var B = p[0].s, c = 1; c < E; ++c)
    p[c].s > B && (B = p[c].s);
  var K = new zt(B + 1), j = Uc(y[O - 1], K, 0);
  if (j > h) {
    var c = 0, w = 0, ol = j - h, ul = 1 << ol;
    for (p.sort(function(tl, Z) {
      return K[Z.s] - K[tl.s] || tl.f - Z.f;
    }); c < E; ++c) {
      var dl = p[c].s;
      if (K[dl] > h)
        w += ul - (1 << j - K[dl]), K[dl] = h;
      else
        break;
    }
    for (w >>= ol; w > 0; ) {
      var il = p[c].s;
      K[il] < h ? w -= 1 << h - K[il]++ - 1 : ++c;
    }
    for (; c >= 0 && w; --c) {
      var G = p[c].s;
      K[G] == h && (--K[G], ++w);
    }
    j = h;
  }
  return { t: new lt(K), l: j };
}, Uc = function(s, h, y) {
  return s.s == -1 ? Math.max(Uc(s.l, h, y + 1), Uc(s.r, h, y + 1)) : h[s.s] = y;
}, $o = function(s) {
  for (var h = s.length; h && !s[--h]; )
    ;
  for (var y = new zt(++h), c = 0, E = s[0], p = 1, H = function(_) {
    y[c++] = _;
  }, R = 1; R <= h; ++R)
    if (s[R] == E && R != h)
      ++p;
    else {
      if (!E && p > 2) {
        for (; p > 138; p -= 138)
          H(32754);
        p > 2 && (H(p > 10 ? p - 11 << 5 | 28690 : p - 3 << 5 | 12305), p = 0);
      } else if (p > 3) {
        for (H(E), --p; p > 6; p -= 6)
          H(8304);
        p > 2 && (H(p - 3 << 5 | 8208), p = 0);
      }
      for (; p--; )
        H(E);
      p = 1, E = s[R];
    }
  return { c: y.subarray(0, c), n: h };
}, Re = function(s, h) {
  for (var y = 0, c = 0; c < h.length; ++c)
    y += s[c] * h[c];
  return y;
}, er = function(s, h, y) {
  var c = y.length, E = ar(h + 2);
  s[E] = c & 255, s[E + 1] = c >> 8, s[E + 2] = s[E] ^ 255, s[E + 3] = s[E + 1] ^ 255;
  for (var p = 0; p < c; ++p)
    s[E + p + 4] = y[p];
  return (E + 4 + c) * 8;
}, Fo = function(s, h, y, c, E, p, H, R, _, d, O) {
  ua(h, O++, y), ++E[256];
  for (var T = Mc(E, 15), B = T.t, K = T.l, j = Mc(p, 15), w = j.t, ol = j.l, ul = $o(B), dl = ul.c, il = ul.n, G = $o(w), P = G.c, tl = G.n, Z = new zt(19), $ = 0; $ < dl.length; ++$)
    ++Z[dl[$] & 31];
  for (var $ = 0; $ < P.length; ++$)
    ++Z[P[$] & 31];
  for (var J = Mc(Z, 7), Cl = J.t, Yl = J.l, Tl = 19; Tl > 4 && !Cl[wo[Tl - 1]]; --Tl)
    ;
  var at = d + 5 << 3, jl = Re(E, Fa) + Re(p, lf) + H, Hl = Re(E, B) + Re(p, w) + H + 14 + 3 * Tl + Re(Z, Cl) + 2 * Z[16] + 3 * Z[17] + 7 * Z[18];
  if (_ >= 0 && at <= jl && at <= Hl)
    return er(h, O, s.subarray(_, _ + d));
  var A, N, V, el;
  if (ua(h, O, 1 + (Hl < jl)), O += 2, Hl < jl) {
    A = xe(B, K, 0), N = B, V = xe(w, ol, 0), el = w;
    var gl = xe(Cl, Yl, 0);
    ua(h, O, il - 257), ua(h, O + 5, tl - 1), ua(h, O + 10, Tl - 4), O += 14;
    for (var $ = 0; $ < Tl; ++$)
      ua(h, O + 3 * $, Cl[wo[$]]);
    O += 3 * Tl;
    for (var o = [dl, P], U = 0; U < 2; ++U)
      for (var q = o[U], $ = 0; $ < q.length; ++$) {
        var Y = q[$] & 31;
        ua(h, O, gl[Y]), O += Cl[Y], Y > 15 && (ua(h, O, q[$] >> 5 & 127), O += q[$] >> 12);
      }
  } else
    A = Vh, N = Fa, V = Lh, el = lf;
  for (var $ = 0; $ < R; ++$) {
    var L = c[$];
    if (L > 255) {
      var Y = L >> 18 & 31;
      Ne(h, O, A[Y + 257]), O += N[Y + 257], Y > 7 && (ua(h, O, L >> 23 & 31), O += xc[Y]);
      var k = L & 31;
      Ne(h, O, V[k]), O += el[k], k > 3 && (Ne(h, O, L >> 5 & 8191), O += jc[k]);
    } else
      Ne(h, O, A[L]), O += N[L];
  }
  return Ne(h, O, A[256]), O + N[256];
}, Jh = /* @__PURE__ */ new Rc([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), nr = /* @__PURE__ */ new lt(0), wh = function(s, h, y, c, E, p) {
  var H = p.z || s.length, R = new lt(c + H + 5 * (1 + Math.ceil(H / 7e3)) + E), _ = R.subarray(c, R.length - E), d = p.l, O = (p.r || 0) & 7;
  if (h) {
    O && (_[0] = p.r >> 3);
    for (var T = Jh[h - 1], B = T >> 13, K = T & 8191, j = (1 << y) - 1, w = p.p || new zt(32768), ol = p.h || new zt(j + 1), ul = Math.ceil(y / 3), dl = 2 * ul, il = function(Ht) {
      return (s[Ht] ^ s[Ht + 1] << ul ^ s[Ht + 2] << dl) & j;
    }, G = new Rc(25e3), P = new zt(288), tl = new zt(32), Z = 0, $ = 0, J = p.i || 0, Cl = 0, Yl = p.w || 0, Tl = 0; J + 2 < H; ++J) {
      var at = il(J), jl = J & 32767, Hl = ol[at];
      if (w[jl] = Hl, ol[at] = jl, Yl <= J) {
        var A = H - J;
        if ((Z > 7e3 || Cl > 24576) && (A > 423 || !d)) {
          O = Fo(s, _, 0, G, P, tl, $, Cl, Tl, J - Tl, O), Cl = Z = $ = 0, Tl = J;
          for (var N = 0; N < 286; ++N)
            P[N] = 0;
          for (var N = 0; N < 30; ++N)
            tl[N] = 0;
        }
        var V = 2, el = 0, gl = K, o = jl - Hl & 32767;
        if (A > 2 && at == il(J - o))
          for (var U = Math.min(B, A) - 1, q = Math.min(32767, J), Y = Math.min(258, A); o <= q && --gl && jl != Hl; ) {
            if (s[J + V] == s[J + V - o]) {
              for (var L = 0; L < Y && s[J + L] == s[J + L - o]; ++L)
                ;
              if (L > V) {
                if (V = L, el = o, L > U)
                  break;
                for (var k = Math.min(o, L - 2), rl = 0, N = 0; N < k; ++N) {
                  var Vl = J - o + N & 32767, Nl = w[Vl], ea = Vl - Nl & 32767;
                  ea > rl && (rl = ea, Hl = Vl);
                }
              }
            }
            jl = Hl, Hl = w[jl], o += jl - Hl & 32767;
          }
        if (el) {
          G[Cl++] = 268435456 | Oc[V] << 18 | Wo[el];
          var Ha = Oc[V] & 31, ka = Wo[el] & 31;
          $ += xc[Ha] + jc[ka], ++P[257 + Ha], ++tl[ka], Yl = J + V, ++Z;
        } else
          G[Cl++] = s[J], ++P[s[J]];
      }
    }
    for (J = Math.max(J, Yl); J < H; ++J)
      G[Cl++] = s[J], ++P[s[J]];
    O = Fo(s, _, d, G, P, tl, $, Cl, Tl, J - Tl, O), d || (p.r = O & 7 | _[O / 8 | 0] << 3, O -= 7, p.h = ol, p.p = w, p.i = J, p.w = Yl);
  } else {
    for (var J = p.w || 0; J < H + d; J += 65535) {
      var Ia = J + 65535;
      Ia >= H && (_[O / 8 | 0] = d, Ia = H), O = er(_, O + 1, s.subarray(J, Ia));
    }
    p.i = H;
  }
  return ur(R, 0, c + ar(O) + E);
}, Wh = /* @__PURE__ */ (function() {
  for (var s = new Int32Array(256), h = 0; h < 256; ++h) {
    for (var y = h, c = 9; --c; )
      y = (y & 1 && -306674912) ^ y >>> 1;
    s[h] = y;
  }
  return s;
})(), $h = function() {
  var s = -1;
  return {
    p: function(h) {
      for (var y = s, c = 0; c < h.length; ++c)
        y = Wh[y & 255 ^ h[c]] ^ y >>> 8;
      s = y;
    },
    d: function() {
      return ~s;
    }
  };
}, Fh = function(s, h, y, c, E) {
  if (!E && (E = { l: 1 }, h.dictionary)) {
    var p = h.dictionary.subarray(-32768), H = new lt(p.length + s.length);
    H.set(p), H.set(s, p.length), s = H, E.w = p.length;
  }
  return wh(s, h.level == null ? 6 : h.level, h.mem == null ? E.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(s.length))) * 1.5) : 20 : 12 + h.mem, y, c, E);
}, fr = function(s, h) {
  var y = {};
  for (var c in s)
    y[c] = s[c];
  for (var c in h)
    y[c] = h[c];
  return y;
}, Il = function(s, h, y) {
  for (; y; ++h)
    s[h] = y, y >>>= 8;
};
function kh(s, h) {
  return Fh(s, h || {}, 0, 0);
}
var ir = function(s, h, y, c) {
  for (var E in s) {
    var p = s[E], H = h + E, R = c;
    Array.isArray(p) && (R = fr(c, p[1]), p = p[0]), p instanceof lt ? y[H] = [p, R] : (y[H += "/"] = [new lt(0), R], ir(p, H, y, c));
  }
}, ko = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), Ih = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Ph = 0;
try {
  Ih.decode(nr, { stream: !0 }), Ph = 1;
} catch {
}
function je(s, h) {
  var y;
  if (ko)
    return ko.encode(s);
  for (var c = s.length, E = new lt(s.length + (s.length >> 1)), p = 0, H = function(d) {
    E[p++] = d;
  }, y = 0; y < c; ++y) {
    if (p + 5 > E.length) {
      var R = new lt(p + 8 + (c - y << 1));
      R.set(E), E = R;
    }
    var _ = s.charCodeAt(y);
    _ < 128 || h ? H(_) : _ < 2048 ? (H(192 | _ >> 6), H(128 | _ & 63)) : _ > 55295 && _ < 57344 ? (_ = 65536 + (_ & 1047552) | s.charCodeAt(++y) & 1023, H(240 | _ >> 18), H(128 | _ >> 12 & 63), H(128 | _ >> 6 & 63), H(128 | _ & 63)) : (H(224 | _ >> 12), H(128 | _ >> 6 & 63), H(128 | _ & 63));
  }
  return ur(E, 0, p);
}
var Cc = function(s) {
  var h = 0;
  if (s)
    for (var y in s) {
      var c = s[y].length;
      c > 65535 && tf(9), h += c + 4;
    }
  return h;
}, Io = function(s, h, y, c, E, p, H, R) {
  var _ = c.length, d = y.extra, O = R && R.length, T = Cc(d);
  Il(s, h, H != null ? 33639248 : 67324752), h += 4, H != null && (s[h++] = 20, s[h++] = y.os), s[h] = 20, h += 2, s[h++] = y.flag << 1 | (p < 0 && 8), s[h++] = E && 8, s[h++] = y.compression & 255, s[h++] = y.compression >> 8;
  var B = new Date(y.mtime == null ? Date.now() : y.mtime), K = B.getFullYear() - 1980;
  if ((K < 0 || K > 119) && tf(10), Il(s, h, K << 25 | B.getMonth() + 1 << 21 | B.getDate() << 16 | B.getHours() << 11 | B.getMinutes() << 5 | B.getSeconds() >> 1), h += 4, p != -1 && (Il(s, h, y.crc), Il(s, h + 4, p < 0 ? -p - 2 : p), Il(s, h + 8, y.size)), Il(s, h + 12, _), Il(s, h + 14, T), h += 16, H != null && (Il(s, h, O), Il(s, h + 6, y.attrs), Il(s, h + 10, H), h += 14), s.set(c, h), h += _, T)
    for (var j in d) {
      var w = d[j], ol = w.length;
      Il(s, h, +j), Il(s, h + 2, ol), s.set(w, h + 4), h += 4 + ol;
    }
  return O && (s.set(R, h), h += O), h;
}, lm = function(s, h, y, c, E) {
  Il(s, h, 101010256), Il(s, h + 8, y), Il(s, h + 10, y), Il(s, h + 12, c), Il(s, h + 16, E);
};
function tm(s, h) {
  h || (h = {});
  var y = {}, c = [];
  ir(s, "", y, h);
  var E = 0, p = 0;
  for (var H in y) {
    var R = y[H], _ = R[0], d = R[1], O = d.level == 0 ? 0 : 8, T = je(H), B = T.length, K = d.comment, j = K && je(K), w = j && j.length, ol = Cc(d.extra);
    B > 65535 && tf(11);
    var ul = O ? kh(_, d) : _, dl = ul.length, il = $h();
    il.p(_), c.push(fr(d, {
      size: _.length,
      crc: il.d(),
      c: ul,
      f: T,
      m: j,
      u: B != H.length || j && K.length != w,
      o: E,
      compression: O
    })), E += 30 + B + ol + dl, p += 76 + 2 * (B + ol) + (w || 0) + dl;
  }
  for (var G = new lt(p + 22), P = E, tl = p - E, Z = 0; Z < c.length; ++Z) {
    var T = c[Z];
    Io(G, T.o, T, T.f, T.u, T.c.length);
    var $ = 30 + T.f.length + Cc(T.extra);
    G.set(T.c, T.o + $), Io(G, E, T, T.f, T.u, T.c.length, T.o, T.m), E += 16 + $ + (T.m ? T.m.length : 0);
  }
  return lm(G, E, c.length, tl, P), G;
}
const am = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function um() {
  const s = yl.useRef(null);
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx("div", { className: "tools", children: [
      "Bold",
      "Italic",
      "Underline",
      "InsertUnorderedList",
      "Undo",
      "Redo"
    ].map((h) => /* @__PURE__ */ x.jsx(
      "button",
      {
        onMouseDown: (y) => y.preventDefault(),
        onClick: () => {
          s.current.focus(), document.execCommand(h);
        },
        children: h === "InsertUnorderedList" ? "Bullets" : h
      },
      h
    )) }),
    /* @__PURE__ */ x.jsx(
      "div",
      {
        className: "paper",
        role: "textbox",
        "aria-label": "Document body",
        contentEditable: !0,
        ref: s,
        onDrop: (h) => h.preventDefault(),
        onPaste: (h) => {
          h.preventDefault(), document.execCommand(
            "insertText",
            !1,
            h.clipboardData.getData("text/plain")
          );
        }
      }
    ),
    /* @__PURE__ */ x.jsx("small", { children: "DOCX export keeps bold, italic, underline and plain bullet points." }),
    /* @__PURE__ */ x.jsx(
      qu,
      {
        make: async () => {
          function h(c, E = "") {
            if (c.nodeType === 3)
              return (c.textContent || "").split(`
`).map(
                (_) => "<w:r><w:rPr>" + E + '</w:rPr><w:t xml:space="preserve">' + am(_) + "</w:t></w:r>"
              ).join("<w:r><w:br/></w:r>");
            const p = c.nodeName;
            if (p === "BR") return "<w:r><w:br/></w:r>";
            const H = { B: "<w:b/>", I: "<w:i/>", U: '<w:u w:val="single"/>' }[p] || "", R = Array.from(c.childNodes).map((_) => h(_, E + H)).join("");
            return (p === "LI" ? "<w:r><w:t>• </w:t></w:r>" : "") + R + (["DIV", "LI", "P"].includes(p) ? "<w:r><w:br/></w:r>" : "");
          }
          const y = tm({
            "[Content_Types].xml": je(
              '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
            ),
            "_rels/.rels": je(
              '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
            ),
            "word/document.xml": je(
              '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>' + h(s.current) + "</w:p></w:body></w:document>"
            )
          });
          return [
            new Blob([new Uint8Array(y)], {
              type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            }),
            "OpenDesk.docx"
          ];
        }
      }
    )
  ] });
}
const Po = "ABCDEFGH".split("");
function em() {
  const [s, h] = yl.useState({}), [y, c] = yl.useState(""), [E, p] = yl.useState(15), H = /* @__PURE__ */ new Map();
  function R(d, O = /* @__PURE__ */ new Set()) {
    const T = s[d] || "";
    if (!T.startsWith("=")) return T;
    if (H.has(d)) return H.get(d);
    if (O.has(d)) return "#CYCLE";
    const B = /^=SUM\(([A-H])(\d+):\1(\d+)\)$/i.exec(T);
    if (!B) return "#FORMULA";
    const [, K, j, w] = B;
    if (+j < 1 || +w > E || +w < +j) return "#RANGE";
    const ol = new Set(O).add(d);
    let ul = 0;
    for (let il = +j; il <= +w; il++) {
      const G = R(K.toUpperCase() + il, ol);
      if (G.startsWith("#")) return G;
      Number.isFinite(+G) && (ul += +G);
    }
    const dl = String(+ul.toFixed(10));
    return H.set(d, dl), dl;
  }
  const _ = Array.from(
    { length: E },
    (d, O) => Po.map((T) => T + (O + 1))
  );
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx("p", { children: "Use a column total like =SUM(A1:A4). Click a cell to edit its formula." }),
    /* @__PURE__ */ x.jsx("div", { style: { overflow: "auto", maxHeight: 370 }, children: /* @__PURE__ */ x.jsxs("table", { children: [
      /* @__PURE__ */ x.jsx("thead", { children: /* @__PURE__ */ x.jsxs("tr", { children: [
        /* @__PURE__ */ x.jsx("th", {}),
        Po.map((d) => /* @__PURE__ */ x.jsx("th", { children: d }, d))
      ] }) }),
      /* @__PURE__ */ x.jsx("tbody", { children: _.map((d, O) => /* @__PURE__ */ x.jsxs("tr", { children: [
        /* @__PURE__ */ x.jsx("th", { children: O + 1 }),
        d.map((T) => /* @__PURE__ */ x.jsx("td", { children: /* @__PURE__ */ x.jsx(
          "input",
          {
            "aria-label": T,
            onFocus: () => c(T),
            onBlur: () => c(""),
            value: y === T ? s[T] || "" : R(T),
            onChange: (B) => h({ ...s, [T]: B.target.value })
          }
        ) }, T))
      ] }, O)) })
    ] }) }),
    /* @__PURE__ */ x.jsx("button", { onClick: () => p(E + 10), children: "Add rows" }),
    " CSV exports values",
    /* @__PURE__ */ x.jsx(
      qu,
      {
        make: async () => [
          new Blob(
            [
              _.map(
                (d) => d.map((O) => {
                  const T = R(O);
                  return '"' + (/^[\s]*[=+@-]/.test(T) && !Number.isFinite(+T) ? "'" : "") + T.replaceAll('"', '""') + '"';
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
function nm() {
  const [s, h] = yl.useState(""), [y, c] = yl.useState([]), [E, p] = yl.useState(""), [H, R] = yl.useState(""), [_, d] = yl.useState(""), O = [
    ...new Set(
      s.split(",").map((j) => j.trim()).filter(Boolean)
    )
  ], T = y.reduce((j, w) => j + w.cents, 0), B = (j) => "₹" + (Math.abs(j) / 100).toFixed(2), K = O.map((j, w) => {
    const ul = y.filter((dl) => dl.paid === j).reduce((dl, il) => dl + il.cents, 0) - Math.floor(T / O.length) - (w < T % O.length ? 1 : 0);
    return j + (ul > 0 ? " receives " : ul < 0 ? " owes " : " settled ") + B(ul);
  });
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Travellers, separated by commas",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          disabled: !!y.length,
          value: s,
          placeholder: "Asha, Dev, Ravi",
          onChange: (j) => {
            h(j.target.value), p("");
          }
        }
      )
    ] }),
    /* @__PURE__ */ x.jsx("p", { children: "Split all costs equally in INR. Extra paise go to the first shares." }),
    /* @__PURE__ */ x.jsxs(
      "form",
      {
        className: "tools",
        onSubmit: (j) => {
          j.preventDefault(), !(!H.trim() || !O.length || +_ <= 0) && (c([
            ...y,
            { item: H, paid: E || O[0], cents: Math.round(+_ * 100) }
          ]), d(""), R(""));
        },
        children: [
          /* @__PURE__ */ x.jsx(
            "input",
            {
              required: !0,
              placeholder: "Expense",
              value: H,
              onChange: (j) => R(j.target.value)
            }
          ),
          /* @__PURE__ */ x.jsx(
            "input",
            {
              required: !0,
              type: "number",
              step: "0.01",
              min: "0.01",
              max: "999999999",
              placeholder: "Amount",
              value: _,
              onChange: (j) => d(j.target.value)
            }
          ),
          /* @__PURE__ */ x.jsx(
            "select",
            {
              "aria-label": "Paid by",
              value: E || O[0] || "",
              onChange: (j) => p(j.target.value),
              children: O.map((j) => /* @__PURE__ */ x.jsx("option", { children: j }, j))
            }
          ),
          /* @__PURE__ */ x.jsx("button", { disabled: O.length < 2, children: "Add expense" })
        ]
      }
    ),
    /* @__PURE__ */ x.jsxs("h3", { children: [
      "Total ",
      B(T)
    ] }),
    K.map((j) => /* @__PURE__ */ x.jsx("div", { children: j }, j)),
    /* @__PURE__ */ x.jsx("hr", {}),
    y.map((j, w) => /* @__PURE__ */ x.jsxs("div", { children: [
      j.item,
      " · ",
      j.paid,
      " · ",
      B(j.cents),
      " ",
      /* @__PURE__ */ x.jsx("button", { onClick: () => c(y.filter((ol, ul) => w !== ul)), children: "Remove" })
    ] }, w)),
    /* @__PURE__ */ x.jsx(
      qu,
      {
        make: async () => [
          new Blob(
            [
              [
                ...y.map(
                  (j) => j.item + " | " + j.paid + " | " + B(j.cents)
                ),
                "Total " + B(T),
                ...K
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
function qu({ make: s }) {
  const [h, y] = yl.useState(""), [c, E] = yl.useState(!1);
  async function p(H) {
    E(!0), y("Preparing…");
    try {
      const [R, _] = await s();
      if (!(R != null && R.size)) throw Error("Empty file");
      if (H) {
        if (!await modify((d) => d.add({ blob: R, name: _, bin: !1 })))
          throw Error("Could not save");
        y("Saved in File Explorer");
      } else
        download(R, _), y(_ + " ready");
    } catch (R) {
      y(String(R));
    } finally {
      E(!1);
    }
  }
  return /* @__PURE__ */ x.jsxs("footer", { children: [
    /* @__PURE__ */ x.jsx("small", { role: "status", children: h }),
    /* @__PURE__ */ x.jsx("button", { disabled: c, onClick: () => p(!0), children: "Save copy" }),
    /* @__PURE__ */ x.jsx("button", { className: "primary", disabled: c, onClick: () => p(!1), children: "Download" })
  ] });
}
function Hc(s, h = "image/png", y = 1) {
  return new Promise(
    (c, E) => s.toBlob(
      (p) => p ? c(p) : E(Error("Export failed")),
      h,
      y
    )
  );
}
function fm() {
  const [s, h] = yl.useState("Brush"), [y, c] = yl.useState("#275ad9"), [E, p] = yl.useState(6), [H, R] = yl.useState(1), _ = yl.useRef(null), d = yl.useRef([]), O = yl.useRef([]), T = yl.useRef([]), B = yl.useRef(null);
  function K() {
    const G = _.current.getContext("2d");
    G.fillStyle = "white", G.fillRect(0, 0, 960, 540), d.current.forEach((P) => G.drawImage(P, 0, 0));
  }
  yl.useEffect(() => {
    d.current = [0, 1].map(
      () => Object.assign(document.createElement("canvas"), {
        width: 960,
        height: 540
      })
    ), K();
  }, []);
  function j(G = H) {
    return d.current[G].getContext("2d");
  }
  function w(G = H) {
    return { i: G, data: j(G).getImageData(0, 0, 960, 540) };
  }
  function ol() {
    O.current.push(w()), O.current.length > 20 && O.current.shift(), T.current = [];
  }
  function ul(G, P) {
    const tl = G.current.pop();
    tl && (P.current.push(w(tl.i)), j(tl.i).putImageData(tl.data, 0, 0), K());
  }
  function dl(G) {
    const P = _.current.getBoundingClientRect();
    return [
      (G.clientX - P.left) * 960 / P.width,
      (G.clientY - P.top) * 540 / P.height
    ];
  }
  function il(G) {
    var Yl;
    if (((Yl = B.current) == null ? void 0 : Yl.id) !== G.pointerId) return;
    const [P, tl] = dl(G), { a: Z, b: $ } = B.current, J = j(), Cl = s === "Brush" || s === "Eraser";
    Cl || J.putImageData(O.current.at(-1).data, 0, 0), J.globalCompositeOperation = s === "Eraser" ? "destination-out" : "source-over", J.strokeStyle = y, J.lineCap = "round", J.lineWidth = E, J.beginPath(), s === "Box" ? J.rect(Z, $, P - Z, tl - $) : s === "Oval" ? J.ellipse(
      (Z + P) / 2,
      ($ + tl) / 2,
      Math.abs(P - Z) / 2,
      Math.abs(tl - $) / 2,
      0,
      0,
      Math.PI * 2
    ) : (J.moveTo(Z, $), J.lineTo(P + 1e-3, tl), Cl && (B.current = { a: P, b: tl, id: G.pointerId })), J.stroke(), K();
  }
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsxs("div", { className: "tools", children: [
      ["Brush", "Eraser", "Line", "Box", "Oval"].map((G) => /* @__PURE__ */ x.jsx("button", { "aria-pressed": s === G, onClick: () => h(G), children: G }, G)),
      /* @__PURE__ */ x.jsx(
        "input",
        {
          "aria-label": "Ink",
          type: "color",
          value: y,
          onChange: (G) => c(G.target.value)
        }
      ),
      /* @__PURE__ */ x.jsx(
        "input",
        {
          "aria-label": "Width",
          type: "range",
          min: "1",
          max: "60",
          value: E,
          onChange: (G) => p(+G.target.value)
        }
      ),
      E,
      "px"
    ] }),
    /* @__PURE__ */ x.jsx(
      "canvas",
      {
        width: "960",
        height: "540",
        ref: _,
        style: { touchAction: "none", cursor: "crosshair" },
        onPointerDown: (G) => {
          if (B.current) return;
          ol();
          const [P, tl] = dl(G);
          B.current = { a: P, b: tl, id: G.pointerId }, G.currentTarget.setPointerCapture(G.pointerId), il(G);
        },
        onPointerMove: il,
        onLostPointerCapture: () => B.current = null
      }
    ),
    /* @__PURE__ */ x.jsxs(
      "select",
      {
        "aria-label": "Active layer",
        value: H,
        onChange: (G) => R(+G.target.value),
        children: [
          /* @__PURE__ */ x.jsx("option", { value: "1", children: "Foreground" }),
          /* @__PURE__ */ x.jsx("option", { value: "0", children: "Background" })
        ]
      }
    ),
    /* @__PURE__ */ x.jsx("button", { onClick: () => ul(O, T), children: "Undo" }),
    /* @__PURE__ */ x.jsx("button", { onClick: () => ul(T, O), children: "Redo" }),
    /* @__PURE__ */ x.jsx(
      "button",
      {
        onClick: () => {
          ol(), j().clearRect(0, 0, 960, 540), K();
        },
        children: "Clear layer"
      }
    ),
    /* @__PURE__ */ x.jsx(qu, { make: async () => [await Hc(_.current), "Painting.png"] })
  ] });
}
function im() {
  const [s, h] = yl.useState(), [y, c] = yl.useState(800), [E, p] = yl.useState(80), [H, R] = yl.useState(0), [_, d] = yl.useState(""), O = yl.useRef(null);
  return yl.useEffect(() => () => s == null ? void 0 : s.close(), [s]), yl.useEffect(() => {
    if (!s) return;
    const T = O.current, B = Math.min(4096, Math.max(1, y)), K = Math.max(1, Math.round(B * s.height / s.width)), j = H / 100;
    if (K > 4096) {
      T.width = 0, d("Reduce width to keep height under 4096 px");
      return;
    }
    T.width = B, T.height = K;
    const w = T.getContext("2d");
    w.fillStyle = "white", w.fillRect(0, 0, B, K), w.drawImage(
      s,
      s.width * j,
      s.height * j,
      s.width * (1 - 2 * j),
      s.height * (1 - 2 * j),
      0,
      0,
      B,
      K
    );
    let ol = !0;
    return Hc(T, "image/jpeg", E / 100).then((ul) => {
      ol && d(B + " × " + K + " · " + Math.ceil(ul.size / 1024) + " KB JPEG");
    }), () => {
      ol = !1;
    };
  }, [s, y, E, H]), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx(
      "input",
      {
        type: "file",
        "aria-label": "Choose image",
        accept: "image/png,image/jpeg,image/webp",
        onChange: async (T) => {
          const B = T.target.files[0];
          if (B)
            try {
              const K = await createImageBitmap(B);
              h(K), c(Math.min(2048, K.width)), R(0);
            } catch {
              d("Cannot decode image"), h(void 0);
            }
        }
      }
    ),
    s && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ x.jsxs("label", { children: [
          "Width",
          " ",
          /* @__PURE__ */ x.jsx(
            "input",
            {
              type: "number",
              min: "1",
              max: "4096",
              value: y,
              onChange: (T) => c(+T.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ x.jsxs("label", { children: [
          "Centre crop ",
          H,
          "%",
          " ",
          /* @__PURE__ */ x.jsx(
            "input",
            {
              type: "range",
              max: "45",
              value: H,
              onChange: (T) => R(+T.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ x.jsxs("label", { children: [
          "Quality ",
          E,
          "%",
          " ",
          /* @__PURE__ */ x.jsx(
            "input",
            {
              type: "range",
              min: "5",
              max: "100",
              value: E,
              onChange: (T) => p(+T.target.value)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ x.jsx("canvas", { ref: O })
    ] }),
    /* @__PURE__ */ x.jsx("p", { children: _ }),
    s && /* @__PURE__ */ x.jsx(
      qu,
      {
        make: async () => [
          await Hc(O.current, "image/jpeg", E / 100),
          "Image.jpg"
        ]
      }
    )
  ] });
}
function cm() {
  const [s, h] = yl.useState([]), [y, c] = yl.useState(""), [E, p] = yl.useState("");
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx("p", { children: "Combine PDFs in the order shown. Select pages across the combined document." }),
    /* @__PURE__ */ x.jsx(
      "input",
      {
        type: "file",
        "aria-label": "Add PDFs",
        accept: "application/pdf",
        multiple: !0,
        onChange: (H) => {
          h([...s, ...Array.from(H.target.files)]), H.target.value = "";
        }
      }
    ),
    s.map((H, R) => /* @__PURE__ */ x.jsxs("div", { children: [
      R + 1,
      ". ",
      H.name,
      " ",
      /* @__PURE__ */ x.jsx("button", { onClick: () => h(s.filter((_, d) => R !== d)), children: "Remove" })
    ] }, R)),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Pages",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          placeholder: "All pages or 1,3-5,2",
          value: E,
          onChange: (H) => p(H.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Footer annotation",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          placeholder: "Optional text on every page",
          value: y,
          onChange: (H) => c(H.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsx(
      qu,
      {
        make: async () => {
          if (!s.length) throw Error("Add a PDF first");
          const { PDFDocument: H } = await import("./es.js"), R = await H.create(), _ = await H.create();
          for (const O of s) {
            const T = await H.load(await O.arrayBuffer());
            for (const B of await R.copyPages(
              T,
              T.getPageIndices()
            ))
              R.addPage(B);
          }
          const d = E.trim() ? E.split(",").flatMap((O) => {
            if (!/^\d+(-\d+)?$/.test(O.trim()))
              throw Error("Invalid range");
            const [T, B = T] = O.split("-").map(Number);
            if (T < 1 || B < T || B > R.getPageCount())
              throw Error("Page out of range");
            return Array.from({ length: B - T + 1 }, (K, j) => j + T - 1);
          }) : R.getPageIndices();
          for (const O of await _.copyPages(R, d))
            _.addPage(O), y && O.drawText(y, { x: 16, y: 14, size: 10 });
          return [
            new Blob([new Uint8Array(await _.save())], {
              type: "application/pdf"
            }),
            "Document.pdf"
          ];
        }
      }
    )
  ] });
}
function sm(s, h) {
  const y = [null, um, em, cm, fm, im, nm][h], c = Xh.createRoot(s);
  return c.render(/* @__PURE__ */ x.jsx(y, {})), () => c.unmount();
}
export {
  qu as Output,
  sm as mount
};
