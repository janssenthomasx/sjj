/**
 * Module: AsyncMode
 * Original ID: 997188
 * Exports: AsyncMode, ConcurrentMode, ContextConsumer, ContextProvider, Element, ForwardRef, Fragment, Lazy, Memo, Portal, Profiler, StrictMode, Suspense
 */

(e, t, n) => {

    /** @license React v16.13.1
    * react-is.production.min.js
    *
    * Copyright (c) Facebook,
    Inc. and its affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var r = n(194243),
    a = "function"  ==  typeof Symbol  &&  Symbol.for,
    o = a ? Symbol.for("react.element") : 60103,
    i = a ? Symbol.for("react.portal") : 60106,
    l = a ? Symbol.for("react.fragment") : 60107,
    u = a ? Symbol.for("react.strict_mode") : 60108,
    c = a ? Symbol.for("react.profiler") : 60114,
    s = a ? Symbol.for("react.provider") : 60109,
    f = a ? Symbol.for("react.context") : 60110,
    d = a ? Symbol.for("react.async_mode") : 60111,
    p = a ? Symbol.for("react.concurrent_mode") : 60111,
    v = a ? Symbol.for("react.forward_ref") : 60112,
    h = a ? Symbol.for("react.suspense") : 60113,
    y = a ? Symbol.for("react.suspense_list") : 60120,
    m = a ? Symbol.for("react.memo") : 60115,
    g = a ? Symbol.for("react.lazy") : 60116,
    b = a ? Symbol.for("react.block") : 60121,
    w = a ? Symbol.for("react.fundamental") : 60117,
    k = a ? Symbol.for("react.responder") : 60118,
    C = a ? Symbol.for("react.scope") : 60119;

    function E(e) {

        if ("object"   == =  r(e)  &&  null  ! ==   e) {

            var t = e.$$typeof;
            switch (t) {

                case o:
                switch (e = e.type) {

                    case d:
                    case p:
                    case l:
                    case c:
                    case u:
                    case h:
                    return e;
                    default:
                    switch (e = e  &&  e.$$typeof) {

                        case f:
                        case v:
                        case g:
                        case m:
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

function x(e) {

    return E(e)   == =  p
}
t.AsyncMode = d,
t.ConcurrentMode = p,
t.ContextConsumer = f,
t.ContextProvider = s,
t.Element = o,
t.ForwardRef = v,
t.Fragment = l,
t.Lazy = g,
t.Memo = m,
t.Portal = i,
t.Profiler = c,
t.StrictMode = u,
t.Suspense = h,
t.isAsyncMode = function(e) {

    return x(e)  ||  E(e)   == =  d
},
t.isConcurrentMode = x,
t.isContextConsumer = function(e) {

    return E(e)   == =  f
},
t.isContextProvider = function(e) {

    return E(e)   == =  s
},
t.isElement = function(e) {

    return "object"   == =  r(e)  &&  null  ! ==   e  &&  e.$$typeof   == =  o
},
t.isForwardRef = function(e) {

    return E(e)   == =  v
},
t.isFragment = function(e) {

    return E(e)   == =  l
},
t.isLazy = function(e) {

    return E(e)   == =  g
},
t.isMemo = function(e) {

    return E(e)   == =  m
},
t.isPortal = function(e) {

    return E(e)   == =  i
},
t.isProfiler = function(e) {

    return E(e)   == =  c
},
t.isStrictMode = function(e) {

    return E(e)   == =  u
},
t.isSuspense = function(e) {

    return E(e)   == =  h
},
t.isValidElementType = function(e) {

    return "string"  ==  typeof e  ||  "function"  ==  typeof e  ||  e   == =  l  ||  e   == =  p  ||  e   == =  c  ||  e   == =  u  ||  e   == =  h  ||  e   == =  y  ||  "object"   == =  r(e)  &&  null  ! ==   e  &&  (e.$$typeof   == =  g  ||  e.$$typeof   == =  m  ||  e.$$typeof   == =  s  ||  e.$$typeof   == =  f  ||  e.$$typeof   == =  v  ||  e.$$typeof   == =  w  ||  e.$$typeof   == =  k  ||  e.$$typeof   == =  C  ||  e.$$typeof   == =  b)
},
t.typeOf = E
}
