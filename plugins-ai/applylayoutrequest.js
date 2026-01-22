/**
 * Module: ApplyLayoutRequest
 * Original ID: 363520
 * Exports: ApplyLayoutRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyLayoutRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = n(635589),
g = n(416345);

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

function h(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ApplyLayoutRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = f(this, t)).constraintLayout = void 0,
        a.applyMode = void 0,
        a.constraintLayout = e,
        a.applyMode = n,
        a
    }
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "doRequest",
        value: (a = (0, i.default)(o.default.mark((function e() {

            var t, n, a, i, r;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.prev = 0, e.next = 1, this.constraintLayout.constraint(this.applyMode);
                    case 1:
                    return t = e.sent, n = t.targetCOs, a = t.roomEntityObject, e.next = 2, g.ContentUtils.instantiateFakeContents(n.map((function(e) {

                        return e.targetContent
                    })));
                case 2:
                return i = e.sent, e.next = 3, this.constraintLayout.postProcess(i, n, a);
                case 3:
                e.next = 5;
                break;
                case 4:
                e.prev = 4, r = e.catch(0), console.error(r);
                case 5:
                case "end":
                return e.stop()
            }
    }), e, this, [
    [0, 4]
])
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "onCommitAsync",
value: (n = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.doRequest();
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}]);
var n,
a
}(d.HSCore.Transaction.Common.StateRequest)
}
