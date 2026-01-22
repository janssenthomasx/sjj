/**
 * Module: CmdDeleteSplitEdge
 * Original ID: 377064
 * Exports: CmdDeleteSplitEdge
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteSplitEdge = void 0;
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
t.CmdDeleteSplitEdge = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).edge = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.edge.coedge  &&  HSCore.Util.Slab.getSlabForCoEdge(this.edge.coedge);
            if (e) {

                var t = this.context.transManager;
                this._request = t.createRequest(HSFPConstants.RequestType.ChangeSlab, [e]), this.doDeleteEdge() ? (t.commit(this._request), this.mgr.complete()) : (this._request = void 0, this.mgr.cancel())
            }
    }
}, {

key: "doDeleteEdge",
value: function() {

    var e = this.edge,
    t = [];
    if (Object.values(e.parents).forEach((function(e) {

        var n = e.getUniqueParent().getUniqueParent();
        n  &&  (n instanceof HSCore.Model.Floor  ||  n instanceof HSCore.Model.Ceiling)  &&  t.push(n)
    })), t.length > 1) {

    var n = t[0],
    i = t[1],
    a = HSCore.Util.Face.getSharedEdges(n, i);
    return assert(a.includes(e)), HSApp.App.getApp().selectionManager.unselectAll(), HSCore.Util.Face.mergeFloorToOtherFloor(n, i, a)   == =  i
}
return !1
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
