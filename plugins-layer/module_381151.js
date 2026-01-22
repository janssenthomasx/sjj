/**
 * Module: module_381151
 * Original ID: 381151
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(635589);
t.default = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this._tempFlagStore = void 0, this._furnitureVisibleFlag = void 0, this.isLightControlMode = void 0, this._logger = void 0, this._tempFlagStore = new Map, this._logger = log.logger("CmdEditLayerSlabs")
    }), [{

        key: "updateEntityFlags",
        value: function(e, t) {

            t ? (e.instanceOf(o.HSConstants.ModelClass.NgContent)  ||  e.instanceOf(o.HSConstants.ModelClass.NgPocket)  ||  e instanceof o.HSCore.Model.CustomizedPMInstanceModel)  &&  (this._storeFlag(e), e.setFlagOn(o.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(o.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOn(o.HSCore.Model.ContentFlagEnum.transparent, !0), e.setFlagOn(o.HSCore.Model.EntityFlagEnum.hidden, !0)) : this._restoreFlag(e)
        }
}, {

key: "_storeFlag",
value: function(e) {

    if (!this._tempFlagStore.has(e.ID)) {

        this._tempFlagStore.set(e.ID, e._tempFlag)
    }
}
}, {

key: "_restoreFlag",
value: function(e) {

    if (this._tempFlagStore.has(e.ID)) {

        var t = this._tempFlagStore.get(e.ID);
        o.HSCore.Util.Flag.isFlagOff(t, o.HSCore.Model.EntityFlagEnum.freezed)  &&  e.setFlagOff(o.HSCore.Model.EntityFlagEnum.freezed, !0), o.HSCore.Util.Flag.isFlagOff(t, o.HSCore.Model.EntityFlagEnum.unselectable)  &&  e.setFlagOff(o.HSCore.Model.EntityFlagEnum.unselectable, !0), o.HSCore.Util.Flag.isFlagOff(t, o.HSCore.Model.ContentFlagEnum.transparent)  &&  e.setFlagOff(o.HSCore.Model.ContentFlagEnum.transparent, !0), o.HSCore.Util.Flag.isFlagOff(t, o.HSCore.Model.EntityFlagEnum.hidden)  &&  e.setFlagOff(o.HSCore.Model.EntityFlagEnum.hidden, !0), o.HSCore.Util.Flag.isFlagOff(t, o.HSCore.Model.GridFlagEnum.toggleOff)  &&  e.setFlagOff(o.HSCore.Model.GridFlagEnum.toggleOff, !0), this._tempFlagStore.delete(e.ID)
    }
}
}, {

key: "on",
value: function() {

    var e = this;
    this._logger.debug("edit slab mode on");
    var t = HSApp.Selection.Manager,
    n = HSApp.App.getApp().floorplan;
    t.unselectAll(), n.forEachContent((function(t) {

        e.updateEntityFlags(t, !0)
    })), n.forEachWall((function(t) {

    e.updateEntityFlags(t, !0)
})), n.forEachGroup((function(t) {

e.updateEntityFlags(t, !0)
})), n.forEachDIY2((function(t) {

e.updateEntityFlags(t, !0)
})), this.updateEntityFlags(n.grid, !0), this.setFurnitureVisible(this._furnitureVisibleFlag, !0)
}
}, {

key: "off",
value: function() {

    var e = this;
    this._logger.debug("edit slab mode off");
    var t = HSApp.App.getApp().floorplan;
    this.isLightControlMode  &&  this.endLightControl(), t.forEachContent((function(t) {

        e._restoreFlag(t)
    })), t.forEachWall((function(t) {

    e._restoreFlag(t)
})), t.forEachGroup((function(t) {

e._restoreFlag(t)
})), t.forEachDIY2((function(t) {

e._restoreFlag(t)
})), this._restoreFlag(t.grid), this._tempFlagStore.clear()
}
}, {

key: "setFurnitureVisible",
value: function(e, t) {

    t  ||  (this._furnitureVisibleFlag = e), HSApp.App.getApp().floorplan.forEachContent((function(t) {

        t.instanceOf(o.HSConstants.ModelClass.NgOpening)  ||  t.instanceOf(o.HSConstants.ModelClass.NgCornerWindow)  ||  (e ? t.setFlagOff(o.HSCore.Model.EntityFlagEnum.hidden, !0) : t.setFlagOn(o.HSCore.Model.EntityFlagEnum.hidden, !0))
    }))
}
}, {

key: "startLightControl",
value: function() {

    this.isLightControlMode = !0;
    var e = HSApp.Selection.Manager,
    t = HSApp.App.getApp().floorplan;
    e.unselectAll(), t.forEachContent((function(e) {

        e.setFlagOn(o.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(o.HSCore.Model.EntityFlagEnum.unselectable, !0)
    })), t.forEachRoom((function(e) {

    e.setFlagOn(o.HSCore.Model.EntityFlagEnum.unselectable, !0)
}))
}
}, {

key: "endLightControl",
value: function() {

    this.isLightControlMode = !1;
    var e = HSApp.App.getApp().floorplan;
    e.forEachContent((function(e) {

        e.setFlagOff(o.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(o.HSCore.Model.EntityFlagEnum.unselectable, !0)
    })), e.forEachRoom((function(e) {

    e.setFlagOff(o.HSCore.Model.EntityFlagEnum.unselectable, !0)
}))
}
}])
}()
}
