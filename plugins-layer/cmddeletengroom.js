/**
 * Module: CmdDeleteNGRoom
 * Original ID: 681801
 * Exports: CmdDeleteNGRoom
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteNGRoom = void 0;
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
t.CmdDeleteNGRoom = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).floor = e,
        n._layer = HSCore.Util.Layer.getEntityLayer(n.floor),
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "getRelateContents",
        value: function(e) {

            var t = this,
            n = this._layer;
            assert(n, "layer is not valid");
            var i = new Set,
            a = new Set;
            return e.forEach((function(e) {

                e.forEachContent((function(e) {

                    if (e  &&  e.instanceOf(HSConstants.ModelClass.NgContent)) {

                        if (e.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return;
                        e.instanceOf(HSConstants.ModelClass.NgOpening)  ||  e.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached)  ||  e instanceof HSCore.Model.ParametricOpening ? i.add(e) : a.add(e)
                    }
            }), t);
        var n = HSCore.Util.Wall.getAssociatedCornerWindow(e);
        n  &&  n.length > 0  &&  n.forEach((function(e) {

            i.add(e)
        }))
}), this), n  &&  n.forEachContent((function(e) {

HSCore.Util.Content.isContentInFloor(e, t.floor)  &&  i.add(e)
}), this), {

toBeReassign: Array.from(a),
toBeRemoved: Array.from(i)
}
}
}, {

key: "onExecute",
value: function() {

    var e = this.context,
    t = e.transManager,
    n = e.selectionManager,
    i = HSApp.Util.Face.getWallsRelateWithFloorOnly(this.floor);
    i.forEach((function(e) {

        n.unselect(e), e.setFlagOff(HSCore.Model.WallFlagEnum.hoverOn)
    })), n.unselectAll();
var a = this.getRelateContents(i),
r = [];
a.toBeRemoved.forEach((function(e) {

    if (e.instanceOf(HSConstants.ModelClass.NgGroup)) {

        var n = t.createRequest(HSFPConstants.RequestType.DeleteAssembly, [e]);
        r.push(n)
    } else {

    var i = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    r.push(i)
}
}), this);
var o = new HSCore.Transaction.Common.CompositeRequest(r),
s = t.startSession(),
l = this._removeWFARequest();
t.commit(l), t.commit(o);
var u = t.createRequest(HSFPConstants.RequestType.DeleteTGWalls, [i, this._layer]);
t.commit(u), s.commit(), this._onComplete()
}
}, {

key: "_removeWFARequest",
value: function() {

    var e = this.floor.structureFaces,
    t = this._layer.wallFaceAssemblies.filter((function(t) {

        return e.includes(t.wallFace)
    }));
return this.context.transManager.createRequest(HSFPConstants.RequestType.RemoveWallFaceAssembly, [t, !1])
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
}, {

key: "getDescription",
value: function() {

    return "删除房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
