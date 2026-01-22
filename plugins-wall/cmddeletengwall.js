/**
 * Module: CmdDeleteNGWall
 * Original ID: 905009
 * Exports: CmdDeleteNGWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteNGWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(105693);

function d(e, t, n) {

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
t.CmdDeleteNGWall = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).wall = e,
        n._perfLog = log.logger(u.PerformanceLogCategory.Operation),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "getRelateContents",
        value: function() {

            var e = [],
            t = [];
            this.wall.forEachContent((function(n) {

                if (n  &&  n.instanceOf(HSConstants.ModelClass.NgContent)) {

                    if (n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return;
                    n.instanceOf(HSConstants.ModelClass.NgOpening)  ||  n.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParametricOpening) ? e.push(n) : t.push(n)
                }
        })), this.wall.forEachOpening((function(t) {

        var n = t.getUniqueParent();
        t.instanceOf(HSConstants.ModelClass.DHole)  &&  n  &&  n.instanceOf(HSConstants.ModelClass.DAssembly)  &&  e.push(n)
    }));
var n = HSCore.Util.Wall.getAssociatedCornerWindow(this.wall);
return n  &&  n.length > 0  &&  n.forEach((function(t) {

    e.push(t)
})), {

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
    e  &&  !e.disconnectFaceGroupWithPrompt([this.wall], void 0, this._executeCmd.bind(this))  &&  this._executeCmd()
}
}, {

key: "_executeCmd",
value: function() {

    this._perfLog.time(u.PerformanceOperationTypes.WallRemoved);
    var e = this.context,
    t = e.transManager;
    e.selectionManager.unselect(this.wall), this.wall.setFlagOff(HSCore.Model.WallFlagEnum.hoverOn);
    var n = this.getRelateContents(),
    i = [];
    n.toBeRemoved.forEach((function(e) {

        if (e.instanceOf(HSConstants.ModelClass.NgGroup)) {

            var n = t.createRequest(HSFPConstants.RequestType.DeleteAssembly, [e]);
            i.push(n)
        } else {

        var a;
        (e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.ParametricOpening)  &&  (a = !1);
        var o = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e, a]);
        i.push(o)
    }
}), this);
var a = t.createRequest(HSConstants.RequestType.Composite, [i]),
o = t.startSession();
t.commit(a);
var r = t.createRequest(HSFPConstants.RequestType.DeleteTGWall, [this.wall]);
t.commit(r), o.commit(), this._onComplete(), this._perfLog.timeEnd(u.PerformanceOperationTypes.WallRemoved, !0)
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
return (o = t, r = "onReceive", c = this, u = 3, d = (0, s.default)((0, l.default)(1 & u ? o.prototype : o), r, c), 2 & u  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(c, e)
} : d)([e, n]);
var o, r, c, u, d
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

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "deleteWall",
            name: "删除墙"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "删除墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
