/**
 * Module: module_727388
 * Original ID: 727388
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243),
    i = a(n(796219)),
    r = a(n(684190)),
    l = a(n(999944)),
    s = a(n(126007)),
    c = a(n(474653)),
    u = a(n(713688)),
    p = a(n(690294)),
    d = a(n(751224)),
    g = function(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        a = new WeakMap;
        return function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var i,
            r,
            l = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
        if (i = t ? a : n) {

            if (i.has(e)) return i.get(e);
            i.set(e, l)
        }
    for (var s in e) "default"  ! ==   s  &&  {
    }.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(158960));

function f(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = n(45019);
n.g.ClipperLibWasm = h,
n.g.PolygonToolWasm = g;
var y = function() {

    if (n.g.ClipperLibInstance) return console.warn("PreLoader: clipperLib loaded."),
    Promise.resolve();
    var e = function() {

        var e = (0, d.default)(i.default.mark((function e(t) {

            return i.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, h.loadNativeClipperLibInstanceAsync(h.NativeClipperLibRequestedFormat.WasmWithAsmJsFallback);
                    case 1:
                    n.g.ClipperLibInstance = e.sent, t();
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
return new Promise(e)
},
v = function() {

    if (!HSApp.App.getApp().appParams.polygontool) return Promise.resolve();
    if (n.g.PolygonToolInstance) return console.warn("PreLoader: PolygonTool loaded."),
    Promise.resolve();
    var e = function() {

        var e = (0, d.default)(i.default.mark((function e(t) {

            return i.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    g.loadNativeClipperPlusLibInstanceAsync().then((function(e) {

                        n.g.PolygonToolInstance = e.getNativeInstance(), n.g.PolygontoolLibWrapper = e, HSCore.Doc.getDocManager().registerPTInstance(e)
                    })), t();
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
return new Promise(e)
},
C = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, [{

                name: "ClipperLib Plugin",
                description: "ClipperLib related function supports",
                dependencies: []
            }])
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "onActive",
        value: function(e) {

            var n, a, o, i, r;
            (n = t, a = "onActive", o = this, i = 3, r = (0, u.default)((0, c.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(o, e)
            } : r)([e])
    }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.clipperlib.Plugin", C, (function() {

    return Promise.all([y(), v()])
}))
}
