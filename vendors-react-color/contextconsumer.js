/**
 * Module: ContextConsumer
 * Original ID: 673271
 * Exports: ContextConsumer, ContextProvider, Element, ForwardRef, Fragment, Lazy, Memo, Portal, Profiler, StrictMode, Suspense, SuspenseList
 */

(e, t, n) => {

    /**
    * @license React
    * react-is.production.min.js
    *
    * Copyright (c) Facebook,
    Inc. and its affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var r,
    a = n(194243),
    o = Symbol.for("react.element"),
    i = Symbol.for("react.portal"),
    l = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    s = Symbol.for("react.provider"),
    f = Symbol.for("react.context"),
    d = Symbol.for("react.server_context"),
    p = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    h = Symbol.for("react.suspense_list"),
    y = Symbol.for("react.memo"),
    m = Symbol.for("react.lazy"),
    g = Symbol.for("react.offscreen");

    function b(e) {

        if ("object"   == =  a(e)  &&  null  ! ==   e) {

            var t = e.$$typeof;
            switch (t) {

                case o:
                switch (e = e.type) {

                    case l:
                    case c:
                    case u:
                    case v:
                    case h:
                    return e;
                    default:
                    switch (e = e  &&  e.$$typeof) {

                        case d:
                        case f:
                        case p:
                        case m:
                        case y:
                        case s:
                        return e;
                        default:
                        return t
                    }
            }
        case i:
        return t
    }
}
}
r = Symbol.for("react.module.reference"),
t.ContextConsumer = f,
t.ContextProvider = s,
t.Element = o,
t.ForwardRef = p,
t.Fragment = l,
t.Lazy = m,
t.Memo = y,
t.Portal = i,
t.Profiler = c,
t.StrictMode = u,
t.Suspense = v,
t.SuspenseList = h,
t.isAsyncMode = function() {

    return !1
},
t.isConcurrentMode = function() {

    return !1
},
t.isContextConsumer = function(e) {

    return b(e)   == =  f
},
t.isContextProvider = function(e) {

    return b(e)   == =  s
},
t.isElement = function(e) {

    return "object"   == =  a(e)  &&  null  ! ==   e  &&  e.$$typeof   == =  o
},
t.isForwardRef = function(e) {

    return b(e)   == =  p
},
t.isFragment = function(e) {

    return b(e)   == =  l
},
t.isLazy = function(e) {

    return b(e)   == =  m
},
t.isMemo = function(e) {

    return b(e)   == =  y
},
t.isPortal = function(e) {

    return b(e)   == =  i
},
t.isProfiler = function(e) {

    return b(e)   == =  c
},
t.isStrictMode = function(e) {

    return b(e)   == =  u
},
t.isSuspense = function(e) {

    return b(e)   == =  v
},
t.isSuspenseList = function(e) {

    return b(e)   == =  h
},
t.isValidElementType = function(e) {

    return "string"  ==  typeof e  ||  "function"  ==  typeof e  ||  e   == =  l  ||  e   == =  c  ||  e   == =  u  ||  e   == =  v  ||  e   == =  h  ||  e   == =  g  ||  "object"   == =  a(e)  &&  null  ! ==   e  &&  (e.$$typeof   == =  m  ||  e.$$typeof   == =  y  ||  e.$$typeof   == =  s  ||  e.$$typeof   == =  f  ||  e.$$typeof   == =  p  ||  e.$$typeof   == =  r  ||  void 0  ! ==   e.getModuleId)
},
t.typeOf = b
}
