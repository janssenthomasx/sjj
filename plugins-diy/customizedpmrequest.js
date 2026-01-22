/**
 * Module: CustomizedPMRequest
 * Original ID: 996514
 * Exports: CustomizedPMRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
u = n(635589),
p = n(327377),
g = n(349388);

function f(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var m = t.CustomizedPMRequest = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t)
    }
return (0, d.default)(t, e),
(0, l.default)(t, null, [{

        key: "preCreate",
        value: (s = (0, i.default)(o.default.mark((function e(t, n) {

            var a, i, r, l, s, c, d, f, h, m = this;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return a = g.DIYUtils.getCustomizedPMParams(n, t), i = a.rootModel, r = a.modelingHost, l = a.modelingData, s = p.MessageHandler.instance(), c = function(e, t, n) {

                        return new Promise((function(a, o) {

                            m._diyResolve = a, m._diyReject = o, s.signalTestFinish.listen(m._getDIYResult, m), s.setModelingHost(e, t, !1, {

                                runDIY: !0,
                                logs: n
                            })
                    }))
            }, d = l.logs, e.next = 1, c(i, r, d);
        case 1:
        f = e.sent;
        try {

            h = JSON.parse(f + ""), l.webCADDocument = h.webCADDocument, l.instanceMetas = h.instanceMetas, u.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(u.HSCore.Util.IDGeneratorType.Pave).syncId(h.paveId)
        } catch (e) {

        console.error(e)
    }
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(e, t) {

return s.apply(this, arguments)
})
}, {

key: "postCreate",
value: (a = (0, i.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            (t = p.MessageHandler.instance()).hideDIYEnv(), t.signalTestFinish.unlisten(this._getDIYResult, this);
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "_getDIYResult",
value: (n = (0, i.default)(o.default.mark((function e(t) {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t.data.success  &&  this._diyResolve ? this._diyResolve(t.data.newFile) : this._diyReject  &&  this._diyReject("Diy test: failed");
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n,
a,
s
}(u.HSCore.Transaction.Common.StateRequest);
m._diyResolve = void 0,
m._diyReject = void 0
}
