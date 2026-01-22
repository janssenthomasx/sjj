/**
 * Module: module_639508
 * Original ID: 639508
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t)).opening = void 0,
        a.nextSwing = void 0,
        a.opening = e,
        a.nextSwing = void 0   == =  n ? a.getNextSwing() : n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "getNextSwing",
        value: function() {

            var e = new Map([
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 0]
            ]),
        t = new Map([
            [0, 3],
            [3, 2],
            [2, 1],
            [1, 0]
        ]),
    n = new Map([
        [0, 1],
        [1, 0],
        [2, 3],
        [3, 2]
    ]),
a = e;
return this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdoubleSwingDoor)  ||  this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FoldingDoor) ? a = t : this.opening.contentType.isTypeOf(HSCatalog.ContentTypeEnum.DoubleSwingDoor)  &&  (a = n), a.get(this.opening.swing)
}
}, {

key: "onCommit",
value: function() {

    var e, n, a, o, i;
    this.opening.swing = this.nextSwing, this.opening.build(), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "翻转操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
