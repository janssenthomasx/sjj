/**
 * Module: EditCustomizedPMRequest
 * Original ID: 947750
 * Exports: EditCustomizedPMRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditCustomizedPMRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
u = a(n(690294)),
p = n(349388),
g = n(996514);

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

function m(e, t, n, a) {

    var o = (0, d.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.EditCustomizedPMRequest = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t))._rootEntity = void 0,
        o._host = void 0,
        o._rootEntity = e,
        o._host = n,
        o._modelingData = a,
        o._beforeDoc = o._rootEntity.webCADDocument,
        o
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onReceiveAsync",
        value: (c = (0, i.default)(o.default.mark((function e(n, a) {

            var i;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    i = n, e.next = "editModel"   == =  i ? 1 : 3;
                    break;
                    case 1:
                    return e.next = 2, p.DIYUtils.editModel(this._rootEntity, this._modelingData, !0);
                    case 2:
                    return e.abrupt("return", e.sent);
                    case 3:
                    return e.abrupt("return", !!m(t, "onReceiveAsync", this, 3)([n, a]));
                    case 4:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function(e, t) {

return c.apply(this, arguments)
})
}, {

key: "onCommit",
value: function() {

    m(t, "onCommit", this, 3)([]), this._afterDoc = this._rootEntity.webCADDocument
}
}, {

key: "onUndo",
value: (s = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return m(t, "onUndo", this, 3)([]), e.next = 1, this._rootEntity.openDiyDocument();
            case 1:
            this._beforeDoc  ! ==   this._rootEntity.webCADDocument  &&  n.g.DEBUG;
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return s.apply(this, arguments)
})
}, {

key: "onRedo",
value: (a = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return m(t, "onRedo", this, 3)([]), e.next = 1, this._rootEntity.openDiyDocument();
            case 1:
            this._afterDoc  ! ==   this._rootEntity.webCADDocument  &&  n.g.DEBUG;
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}]);
var a,
s,
c
}(g.CustomizedPMRequest)
}
