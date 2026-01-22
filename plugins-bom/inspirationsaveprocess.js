/**
 * Module: InspirationSaveProcess
 * Original ID: 628814
 * Exports: InspirationSaveProcess
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InspirationSaveProcess = void 0;
var r = n(a(796219)),
o = n(a(751224)),
i = n(a(684190)),
l = n(a(999944)),
c = n(a(126007)),
s = n(a(474653)),
u = n(a(690294)),
d = a(518193);

function p(e, t, a) {

    return t = (0, s.default)(t),
    (0, c.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.InspirationSaveProcess = function(e) {

    function t() {

        return (0, i.default)(this, t),
        p(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "dumpSync",
        value: function() {

            var e;
            return null   == =  (e = d.HSApp.App.getApp().floorplan.ext)  ||  void 0   == =  e ? void 0 : e.inspiration
        }
}, {

key: "postDumpAsync",
value: (a = (0, o.default)(r.default.mark((function e(t) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", {

                code: "Success",
                value: t
            });
        case 1:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return a.apply(this, arguments)
})
}]);
var a
}(d.HSApp.Interface.Save.ISaveProcess)
}
