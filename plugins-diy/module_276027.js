/**
 * Module: module_276027
 * Original ID: 276027
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.loadCabinetStyle = function(e) {

    return r.CabinetStyle.setCabinetStyle(e).then((function() {

        return r.CabinetStyle.getCabinetStyle()
    }))
},
t.loadCabinetStyleFromDesign = function(e, t) {

    return NWTK.ajax.get(t, {

        dataType: "json"
    }).then(function() {

    var t = (0, i.default)(o.default.mark((function t(n) {

        var a, i, s, c, d, u;
        return o.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                return t.prev = 0, t.next = 1, HSCore.Doc.getDocManager().newDocument(n, void 0, e, !1);
                case 1:
                i = t.sent, s = i.floorplan, a = (0, l.getDesignStyles)(s), t.next = 3;
                break;
                case 2:
                t.prev = 2, u = t.catch(0), console.error(u), c = HSApp.App.getApp(), d = "Load design style of floorplan failed", c.errorLogger.push(d, {

                    errorStack: new Error(d),
                    description: d,
                    errorInfo: {

                        info: u,
                        path: {

                            file: "homestyler-tools-web/web/plugin/customizedcabinetservice/api/style.js",
                            functionName: "loadCabinetStyleFromDesign()"
                        }
                }
        });
    case 3:
    return t.abrupt("return", r.CabinetStyle.setCabinetStyle(a).then((function() {

        return r.CabinetStyle.getCabinetStyle()
    })));
case 4:
case "end":
return t.stop()
}
}), t, null, [
[0, 2]
])
})));
return function(e) {

    return t.apply(this, arguments)
}
}()).catch((function(e) {

console.error(e);
var t = "Load design style of cabiner style failed";
HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(t),
    description: t,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/customizedcabinetservice/api/style.js",
            functionName: "loadCabinetStyleFromDesign()"
        }
}
})
}))
},
t.loadDefaultStyle = function() {

    return new Promise((function(e) {

        r.CabinetStyle.setCabinetStyle(r.DefaultStyles).then((function() {

            e(r.CabinetStyle.getCabinetStyle())
        }))
})).catch((function(e) {
}))
};
var o = a(n(796219)),
i = a(n(751224)),
r = n(509398),
l = n(294543)
}
