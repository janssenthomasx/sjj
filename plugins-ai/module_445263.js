/**
 * Module: module_445263
 * Original ID: 445263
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

function d(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t))._cabinet = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._cabinet.forEachPart((function(e, t, n) {

                var a = this.mgr.createRequest(HSFPConstants.RequestType.DeleteContent, [e]);
                this.append(a)
            }), this), this._spec = HSCore.Util.Content.removeCustomizedCabinet(this._cabinet), d(t, "onCommit", this, 3)([]), this._cabinet
    }
}, {

key: "onUndo",
value: function() {

    d(t, "onUndo", this, 3)([]), HSCore.Util.Content.addCustomizedCabinet(this._spec)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.removeCustomizedCabinet(this._cabinet), d(t, "onRedo", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "删除橱柜"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
