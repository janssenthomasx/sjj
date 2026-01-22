/**
 * Module: module_597540
 * Original ID: 597540
 */

(e, t, n) => {

    var i = n(684190),
    a = n(999944),
    o = n(126007),
    r = n(474653),
    l = n(713688),
    s = n(690294);

    function c(e, t, n) {

        return t = r(t),
        o(e, u() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = function(e) {

    "use strict";

    function t(e) {

        var n;
        return i(this, t),
        (n = c(this, t)).walls = e,
        n
    }
return s(t, e),
a(t, [{

        key: "getRelateContents",
        value: function() {

            var e = [],
            t = [];
            return this.walls.forEach((function(n) {

                n.forEachContent((function(n) {

                    if (n  &&  n.instanceOf(HSConstants.ModelClass.NgContent)) {

                        if (n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return;
                        n.instanceOf(HSConstants.ModelClass.NgOpening)  ||  n.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached) ? e.push(n) : t.push(n)
                    }
            })), n.forEachOpening((function(t) {

            var n = t.getUniqueParent();
            t.instanceOf(HSConstants.ModelClass.DHole)  &&  n  &&  n.instanceOf(HSConstants.ModelClass.DAssembly)  &&  e.push(n)
        }));
    var i = HSCore.Util.Wall.getAssociatedCornerWindow(n);
    i  &&  i.length > 0  &&  i.forEach((function(t) {

        e.push(t)
    }))
}), this), {

toBeReassign: t,
toBeRemoved: e
}
}
}, {

key: "onCleanup",
value: function(e) {

    e  &&  "ESC"   == =  e.source  &&  this.mgr.cancel()
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete(this)
}
}, {

key: "onExecute",
value: function() {

    var e = HSApp.PaintPluginHelper.Util.MixPaintUtil;
    if (e  &&  !e.disconnectFaceGroupWithPrompt(this.walls, void 0, this._executeCmd.bind(this))) {

        this._executeCmd();
        var t = HSApp.App.getApp();
        t.activeView  &&  t.activeView.pixiContext  &&  (t.activeView.pixiContext.dirty = !0)
    }
}
}, {

key: "_executeCmd",
value: function() {

    var e = this.context,
    t = e.transManager,
    n = e.selectionManager;
    this.walls.forEach((function(e) {

        n.unselect(e), e.setFlagOff(HSCore.Model.WallFlagEnum.hoverOn)
    }));
var i = this.getRelateContents(),
a = [];
i.toBeRemoved.forEach((function(e) {

    if (e.instanceOf(HSConstants.ModelClass.NgGroup)) {

        var n = t.createRequest(HSFPConstants.RequestType.DeleteAssembly, [e]);
        a.push(n)
    } else {

    var i = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    a.push(i)
}
}), this);
var o = new HSCore.Transaction.Common.CompositeRequest(a),
r = t.startSession();
t.commit(o);
var l = this.walls[0]  &&  this.walls[0].getUniqueParent()  ||  HSApp.App.getApp().floorplan.scene.activeLayer,
s = t.createRequest(HSFPConstants.RequestType.DeleteTGWalls, [this.walls, l]);
t.commit(s), r.commit(), this._onComplete()
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("gizmo.mouseup"   == =  e) {

        var i = n.room;
        if (!i) return;
        assert(i   == =  this.room  ||  i   == =  this.partnerRoom);
        var a = n.room   == =  this.room ? this.partnerRoom : this.room;
        return HSCore.Util.Room.mergeRooms(i, [a]), void this._onComplete()
    }
return (o = t, s = "onReceive", c = this, d = l(r(1 & (u = 3) ? o.prototype : o), s, c), 2 & u  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(c, e)
} : d)([e, n]);
var o, s, c, u, d
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除多处墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command);
e.exports = {

    CmdDeleteNGWalls: d
}
}
