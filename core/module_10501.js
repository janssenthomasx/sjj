/**
 * Module: module_10501
 * Original ID: 10501
 */

(e, t, o) => {

    var i = o(79227),
    n = o(81482),
    r = o(95888),
    a = o(30742),
    s = "WebAssembly",
    l = n[s],
    c = 7  ! ==   Error("e", {

        cause: 7
    }).cause,
d = function (e, t) {

    var o = {
    };
o[e] = a(e, t, c),
i({

    global: !0,
    constructor: !0,
    arity: 1,
    forced: c
}, o)
},
h = function (e, t) {

    if (l  &&  l[e]) {

        var o = {
        };
    o[e] = a(s + "." + e, t, c),
    i({

        target: s,
        stat: !0,
        constructor: !0,
        arity: 1,
        forced: c
    }, o)
}
};
d("Error", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("EvalError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("RangeError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("ReferenceError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("SyntaxError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("TypeError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
d("URIError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
h("CompileError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
h("LinkError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
})),
h("RuntimeError", (function (e) {

    return function (t) {

        return r(e, this, arguments)
    }
}))
}
