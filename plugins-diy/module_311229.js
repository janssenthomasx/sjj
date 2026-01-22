/**
 * Module: module_311229
 * Original ID: 311229
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(713688),
    s = n(690294),
    c = n(796219),
    d = n(751224);

    function u(e, t, n) {

        return t = r(t),
        i(e, p() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g,
f = n(717435),
h = function(e) {

    "use strict";

    function t() {

        return a(this, t),
        u(this, t, [{

                name: "Encryption Plugin",
                description: "Encryption related function supports",
                dependencies: []
            }])
}
return s(t, e),
o(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, s, c;
            (a = t, o = "onActive", i = this, c = l(r(1 & (s = 3) ? a.prototype : a), o, i), 2 & s  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e])
    }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.encryption.Plugin", h, (function() {

    if (g) return console.warn("PreLoader: clipperLib loaded."), Promise.resolve();
    var e = function() {

        var e = d(c.mark((function e(t) {

            return c.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, f();
                    case 1:
                    g = e.sent, HSCore.Util.CryptoJS.generateDocKey = function(e) {

                        return g.generateKey(e)
                    }, t();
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
}))
}
