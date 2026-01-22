/**
 * Module: module_927354
 * Original ID: 927354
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
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t))._group = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i;
            return this._group.toFlatGroupList().forEach((function(e) {

                var t = this.mgr.createRequest(HSFPConstants.RequestType.UngroupContents, [e]);
                this.append(t)
            }), this), this._group.toFlatMemberList().forEach((function(e) {

            var t = this.mgr.createRequest(HSFPConstants.RequestType.DeleteContent, [e]);
            this.append(t)
        }), this), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([]), this._group
}
}, {

key: "getDescription",
value: function() {

    return "删除模型组合"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
