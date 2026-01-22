/**
 * Module: module_818300
 * Original ID: 818300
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
var d = t.default = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = u(this, t)).contents = e,
        r._targetPosition = n,
        r._option = a,
        r.group = void 0,
        r.ctrlKeyDown = !1,
        r.altKeyDown = !1,
        r.saved = [],
        r.signalHostChanged = new HSCore.Util.Signal,
        r.output = {

            content: r.contents
        },
    r.cmdType = i  ||  HSFPConstants.CommandType.MoveContent,
    r
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "canSuspend",
        value: function() {

            return this.altKeyDown
        }
}, {

key: "_attatchedHost",
value: function(e) {

    var t, n = new HSApp.Snapping.Helper(e),
    a = this._getSnappingStrategies(n, e);
    if (n.strategies = a, n) {

        var o = n.doSnapping({

            snapOffset: HSCore.Util.Math.defaultTolerance,
            autoFitEnable: !1,
            ignoreSnapOffset: !1
        }).some((function(n) {

        var a = n.host;
        return !!HSApp.Util.Content.isAppropriateHost(e, a)  &&  (t = a, !0)
    }), this);
o  ||  (t = void 0)
}
var i = t  ||  HSCore.Util.Room.getRoomContentIn(e);
if (e instanceof HSCore.Model.Content) {

    var r = e.getHost();
    r  ! ==   i  &&  (e.assignTo(i), this.signalHostChanged.dispatch({

        oldHost: r,
        newHost: i
    }))
}
}
}, {

key: "_removeGroup",
value: function() {

    var e = this.group;
    if (e) {

        var t = HSApp.Selection.Manager,
        n = !1;
        t.hasSelected(e)  &&  (n = !0, t.unselect(e)), e.members.slice(0).forEach((function(a) {

            e.remove(a), n  &&  t.select(a)
        }), this), e.assignTo(null)
}
}
}, {

key: "_checkContentsHost",
value: function() {

    this.ctrlKeyDown  ||  this.contents.forEach((function(e) {

        this._attatchedHost(e)
    }), this)
}
}, {

key: "onCleanup",
value: function() {

    this.cmdMoveContent  &&  this.cmdMoveContent.onCleanup(), this._removeGroup();
    var e, n, a, o, i, r = HSApp.App.getApp().getActive3DView();
    r  &&  r.setTrackingEntity(), (e = t, n = "onCleanup", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([])
}
}, {

key: "onExecute",
value: function() {

    var e = this._option,
    t = HSApp.Selection.Manager;
    this.contents.forEach((function(e) {

        t.hasSelected(e)  ||  t.select(e)
    }));
var n = HSApp.App.getApp(),
a = HSCore.Util.Content.getGroupContentType(n.selectionManager.selected());
this._saveRestoreData();
var o = {

    id: "none",
    contentType: a,
    XLength: 1,
    YLength: 1,
    ZLength: 1
};
if (this.group = HSCore.Model.Group.create(o), this.contents.forEach((function(e) {

    e.group  ||  this.group.add(e)
}), this), this._targetPosition) return this.cmdMoveContent = this.mgr.createCommand(this.cmdType, [this.group, this._targetPosition, {

    moveMembers: !0,
    saved: this.saved
}]), this.cmdMoveContent.execute(), this.output = {

content: this.contents
}, void this.mgr.complete(this);
this.output = {

    content: this.group
}, this.cmdMoveContent = this.mgr.createCommand(this.cmdType, [this.group, void 0, {

    moveMembers: !0,
    saved: this.saved
}]), e  ||  (e = {
}), e.select = !1, e.keepZAxis = !1, this.cmdMoveContent.execute(e)
}
}, {

key: "_saveRestoreData",
value: function() {

    this.saved = [];
    for (var e = 0; e < this.contents.length; e++) {

        var t, n = this.contents[e];
        n  &&  this.saved.push({

            x: n.x,
            y: n.y,
            z: n.z,
            rotation: n.rotation,
            host: null   == =  (t = n.getHost)  ||  void 0   == =  t ? void 0 : t.call(n)
        })
}
}
}, {

key: "_isContentsMoved",
value: function() {

    return !!this.cmdMoveContent  &&  this.cmdMoveContent.isContentMoved()
}
}, {

key: "_moveToPosition",
value: function(e, t) {

    void 0  ! ==   t.x  &&  (e.x = t.x), void 0  ! ==   t.y  &&  (e.y = t.y), void 0  ! ==   t.z  &&  (e.z = t.z < 0 ? 0 : t.z)
}
}, {

key: "isDraggable",
value: function() {

    if (!this.contents  ||  0  ==  this.contents.length) return !1;
    for (var e = HSApp.App.getApp(), t = function(t) {

        var n = t.contentType;
        return !!n  &&  (n.isTypeOf(HSCatalog.ContentTypeEnum.Beam) ? !e.is3DViewActive() : !n.isTypeOf(HSCatalog.ContentTypeEnum.Countertop))
    }, n = 0; n < this.contents.length; n++) {

    if (!t(this.contents[n])) return !1
}
return !0
}
}, {

key: "onReceive",
value: function(e, t) {

    var n = this;
    if ("dragstart"   == =  e) {

        if (this.altKeyDown = t.event.altKey, !this.isDraggable()) return this.mgr.cancel(this), !1
    } else {

    if ("dragend"   == =  e  ||  "mouseup"   == =  e) return this.cmdMoveContent  &&  this.cmdMoveContent.receive(e, t), this._isContentsMoved() ? (this._checkContentsHost(), this.mgr.complete(this)) : this.mgr.cancel(this), !1;
    if ("dragmove"   == =  e) this.ctrlKeyDown = t.event.ctrlKey;
    else if ("moveto"   == =  e) {

        if (!t.position) return !1;
        if (!t.keepRelativePosition) return this.contents.forEach((function(e) {

            n._moveToPosition(e, t.position)
        })), this._isContentsMoved()  &&  this._checkContentsHost(), !1
}
}
return !!this.cmdMoveContent  &&  this.cmdMoveContent.receive(e, t)
}
}, {

key: "onCancel",
value: function() {

    this.cmdMoveContent  &&  this.cmdMoveContent.onCancel()
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_getSnappingStrategies",
value: function(e, t) {

    var n = {
    },
a = HSApp.Snapping.getContentSnappingStrategies(t, this._option ? this._option.viewType : void 0),
o = HSApp.App.getApp().is2DViewActive(),
i = [o ? HSApp.Snapping.SnapToFloor2D : HSApp.Snapping.SnapToFloor3D, o ? HSApp.Snapping.SnapToCeiling2D : HSApp.Snapping.SnapToCeiling3D, HSApp.Snapping.SnapToContent];
return (a = a.filter((function(e) {

    return !i.includes(e)
}))).map((function(a) {

var o = n[a.ClassName] ? n[a.ClassName].doSnappingCallback : void 0,
i = n[a.ClassName] ? n[a.ClassName].vialidatorCallback : void 0;
return new a(t, e, o, i)
}))
}
}, {

key: "getDescription",
value: function() {

    return "移动物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command);
HSApp.Cmd.Command.registerCmd(HSFPConstants.CommandType.MoveContents, d)
}
