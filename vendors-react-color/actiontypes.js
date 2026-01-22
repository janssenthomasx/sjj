/**
 * Module: ActionTypes
 * Original ID: 909891
 * Exports: ActionTypes
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ActionTypes = void 0,
t.default = function e(t, n, r) {

    var u;
    "function"  ==  typeof n  &&  void 0   == =  r  &&  (r = n, n = void 0);
    if (void 0  ! ==   r) {

        if ("function"  !=  typeof r) throw new Error("Expected the enhancer to be a function.");
        return r(e)(t, n)
    }
if ("function"  !=  typeof t) throw new Error("Expected the reducer to be a function.");
var c = t,
s = n,
f = [],
d = f,
p = !1;

function v() {

    d   == =  f  &&  (d = f.slice())
}

function h() {

    return s
}

function y(e) {

    if ("function"  !=  typeof e) throw new Error("Expected listener to be a function.");
    var t = !0;
    return v(),
    d.push(e),
    function() {

        if (t) {

            t = !1,
            v();
            var n = d.indexOf(e);
            d.splice(n, 1)
        }
}
}

function m(e) {

    if (!(0, o.default)(e)) throw new Error("Actions must be plain objects. Use custom middleware for async actions.");
    if (void 0   == =  e.type) throw new Error('Actions may not have an undefined "type" property. Have you misspelled a constant?');
    if (p) throw new Error("Reducers may not dispatch actions.");
    try {

        p = !0,
        s = c(s, e)
    } finally {

    p = !1
}
for (var t = f = d, n = 0; n < t.length; n++) t[n]();
return e
}
return m({

    type: l.INIT
}),
(u = {

    dispatch: m,
    subscribe: y,
    getState: h,
    replaceReducer: function(e) {

        if ("function"  !=  typeof e) throw new Error("Expected the nextReducer to be a function.");
        c = e, m({

            type: l.INIT
        })
}
})[i.default] = function() {

var e,
t = y;
return (e = {

    subscribe: function(e) {

        if ("object"  ! ==   (0, a.default)(e)) throw new TypeError("Expected the observer to be an object.");

        function n() {

            e.next  &&  e.next(h())
        }
    return n(), {

        unsubscribe: t(n)
    }
}
})[i.default] = function() {

return this
},
e
},
u
};
var a = r(n(194243)),
o = r(n(269657)),
i = r(n(91392)),
l = t.ActionTypes = {

    INIT: "@@redux/INIT"
}
}
