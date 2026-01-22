/**
 * Module: CmdDeleteOutdoorSpace
 * Original ID: 294003
 * Exports: CmdDeleteOutdoorSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteOutdoorSpace = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdDeleteOutdoorSpace = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).floor = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "getRelateContents",
        value: function() {

            var e = this,
            t = HSCore.Util.Layer.getEntityLayer(this.floor);
            assert(t, "layer is not valid");
            var n = new Set,
            i = new Set;
            return t  &&  t.forEachContent((function(t) {

                HSCore.Util.Content.isContentInFloor(t, e.floor)  &&  n.add(t)
            }), this), {

            toBeReassign: Array.from(i),
            toBeRemoved: Array.from(n)
        }
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager,
    t = this.getRelateContents(),
    n = [];
    t.toBeRemoved.forEach((function(t) {

        if (t.instanceOf(HSConstants.ModelClass.NgGroup)) {

            var i = e.createRequest(HSFPConstants.RequestType.DeleteAssembly, [t]);
            n.push(i)
        } else {

        var a = e.createRequest(HSFPConstants.RequestType.DeleteProduct, [t]);
        n.push(a)
    }
}), this);
var i = this.floor.getUniqueParent(),
a = e.createRequest(HSFPConstants.RequestType.DeleteSlab, [i]);
n.push(a), this._request = e.createRequest(HSConstants.RequestType.Composite, [n]), e.commit(this._request), this._onComplete()
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete(this)
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    (e = t, n = "onCleanup", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
