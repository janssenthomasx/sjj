/**
 * Module: AutoLocalPersisterTask
 * Original ID: 880046
 * Exports: AutoLocalPersisterTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AutoLocalPersisterTask = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(858263)),
l = n(518193),
u = n(635589);

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.AutoLocalPersisterTask = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.autoSaveStorage = void 0, this.autoSaveStorage = new l.HSApp.Util.Storage("hsw.app", {

            compress: !0
        })
}), [{

    key: "execute",
    value: function(e, t) {

        var n = this;
        if (t.designId) return Promise.resolve({

            status: "success"
        });
    var a = l.HSApp.App.getApp(),
    r = d(d({
    }, t.data), {
}, {

ext: t.ext
}),
o = a.floorplan.jsonToString(r);
return new Promise((function(e, t) {

    var n = new s.default;
    n.onmessage = function(t) {

        e(t.data)
    }, n.onerror = function(e) {

    t(e)
}, n.postMessage(o)
})).then((function(e) {

var t = "design.".concat(u.HSCore.Doc.FloorplanMeta.magic);
return n.autoSaveStorage.set(t, e, !0), {

    status: "success"
}
}))
}
}])
}()
}
