/**
 * Module: ContextConsumer
 * Original ID: 793848
 * Exports: ContextConsumer, ContextProvider, Element, ForwardRef, Fragment, Lazy, Memo, Portal, Profiler, StrictMode, Suspense
 */

(e, t, n) => {

    /** @license React v17.0.2
    * react-is.production.min.js
    *
    * Copyright (c) Facebook,
    Inc. and its affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var r = n(194243),
    a = 60103,
    o = 60106,
    i = 60107,
    l = 60108,
    u = 60114,
    c = 60109,
    s = 60110,
    f = 60112,
    d = 60113,
    p = 60120,
    v = 60115,
    h = 60116,
    y = 60121,
    m = 60122,
    g = 60117,
    b = 60129,
    w = 60131;
    if ("function"  ==  typeof Symbol  &&  Symbol.for) {

        var k = Symbol.for;
        a = k("react.element"),
        o = k("react.portal"),
        i = k("react.fragment"),
        l = k("react.strict_mode"),
        u = k("react.profiler"),
        c = k("react.provider"),
        s = k("react.context"),
        f = k("react.forward_ref"),
        d = k("react.suspense"),
        p = k("react.suspense_list"),
        v = k("react.memo"),
        h = k("react.lazy"),
        y = k("react.block"),
        m = k("react.server.block"),
        g = k("react.fundamental"),
        b = k("react.debug_trace_mode"),
        w = k("react.legacy_hidden")
    }

function C(e) {

    if ("object"   == =  r(e)  &&  null  ! ==   e) {

        var t = e.$$typeof;
        switch (t) {

            case a:
            switch (e = e.type) {

                case i:
                case u:
                case l:
                case d:
                case p:
                return e;
                default:
                switch (e = e  &&  e.$$typeof) {

                    case s:
                    case f:
                    case h:
                    case v:
                    case c:
                    return e;
                    default:
                    return t
                }
        }
    case o:
    return t
}
}
}
var E = c,
x = a,
_ = f,
O = i,
P = h,
M = v,
S = o,
N = u,
D = l,
j = d;
t.ContextConsumer = s,
t.ContextProvider = E,
t.Element = x,
t.ForwardRef = _,
t.Fragment = O,
t.Lazy = P,
t.Memo = M,
t.Portal = S,
t.Profiler = N,
t.StrictMode = D,
t.Suspense = j,
t.isAsyncMode = function() {

    return !1
},
t.isConcurrentMode = function() {

    return !1
},
t.isContextConsumer = function(e) {

    return C(e)   == =  s
},
t.isContextProvider = function(e) {

    return C(e)   == =  c
},
t.isElement = function(e) {

    return "object"   == =  r(e)  &&  null  ! ==   e  &&  e.$$typeof   == =  a
},
t.isForwardRef = function(e) {

    return C(e)   == =  f
},
t.isFragment = function(e) {

    return C(e)   == =  i
},
t.isLazy = function(e) {

    return C(e)   == =  h
},
t.isMemo = function(e) {

    return C(e)   == =  v
},
t.isPortal = function(e) {

    return C(e)   == =  o
},
t.isProfiler = function(e) {

    return C(e)   == =  u
},
t.isStrictMode = function(e) {

    return C(e)   == =  l
},
t.isSuspense = function(e) {

    return C(e)   == =  d
},
t.isValidElementType = function(e) {

    return "string"  ==  typeof e  ||  "function"  ==  typeof e  ||  e   == =  i  ||  e   == =  u  ||  e   == =  b  ||  e   == =  l  ||  e   == =  d  ||  e   == =  p  ||  e   == =  w  ||  "object"   == =  r(e)  &&  null  ! ==   e  &&  (e.$$typeof   == =  h  ||  e.$$typeof   == =  v  ||  e.$$typeof   == =  c  ||  e.$$typeof   == =  s  ||  e.$$typeof   == =  f  ||  e.$$typeof   == =  g  ||  e.$$typeof   == =  y  ||  e[0]   == =  m)
},
t.typeOf = C
}
