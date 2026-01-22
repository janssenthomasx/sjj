/**
 * Module: ModeController
 * Original ID: 768583
 * Exports: ModeController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ModeController = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589);
t.ModeController = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._tempFlagStore = void 0, this._tempFlagStore = new Map
    }), [{

        key: "updateEntityFlags",
        value: function(e, t) {

            var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
            t ? (this._storeFlag(e), e.setFlagOn(i.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(i.HSCore.Model.EntityFlagEnum.unselectable, !0), n  &&  e.setFlagOn(i.HSCore.Model.EntityFlagEnum.hidden, !0)) : this._restoreFlag(e)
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
        i.HSCore.Util.Flag.isFlagOff(t, i.HSCore.Model.EntityFlagEnum.freezed)  &&  e.setFlagOff(i.HSCore.Model.EntityFlagEnum.freezed, !0), i.HSCore.Util.Flag.isFlagOff(t, i.HSCore.Model.EntityFlagEnum.unselectable)  &&  e.setFlagOff(i.HSCore.Model.EntityFlagEnum.unselectable, !0), i.HSCore.Util.Flag.isFlagOff(t, i.HSCore.Model.EntityFlagEnum.hidden)  &&  e.setFlagOff(i.HSCore.Model.EntityFlagEnum.hidden, !0), this._tempFlagStore.delete(e.ID)
    }
}
}, {

key: "on",
value: function() {

    var e = this;
    HSApp.Selection.Manager.unselectAll();
    var t = HSApp.App.getApp().floorplan,
    n = t.scene.activeLayer;
    t.forEachRoom((function(t) {

        e.updateEntityFlags(t, !0)
    })), t.forEachCeiling((function(t) {

    e.updateEntityFlags(t, !0)
})), n.forEachCeiling((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachWall((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachStructureFace((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachMolding((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachOpening((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachParametricOpenings((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachStructure((function(t) {

e.updateEntityFlags(t, !0)
})), t.forEachRoof((function(t) {

t.generatedType   == =  i.HSCore.Model.ParametricRoofGeneratedTypeEnum.AUTO  &&  e.updateEntityFlags(t, !0)
})), t.forEachContent((function(t) {

t instanceof i.HSCore.Model.NCustomizedParametricRoof  ||  e.updateEntityFlags(t, !0, !0)
})), t.forEachGroup((function(t) {

e.updateEntityFlags(t, !0, !0)
})), t.forEachDIY2((function(t) {

e.updateEntityFlags(t, !0, !0)
}))
}
}, {

key: "off",
value: function() {

    var e = this,
    t = HSApp.App.getApp().floorplan;
    t.forEachRoom((function(t) {

        e._restoreFlag(t)
    })), t.forEachCeiling((function(t) {

    e._restoreFlag(t)
})), t.forEachWall((function(t) {

e._restoreFlag(t)
})), t.forEachStructureFace((function(t) {

e._restoreFlag(t)
})), t.forEachMolding((function(t) {

e._restoreFlag(t)
})), t.forEachOpening((function(t) {

e._restoreFlag(t)
})), t.forEachParametricOpenings((function(t) {

e._restoreFlag(t)
})), t.forEachStructure((function(t) {

e._restoreFlag(t)
})), t.forEachRoof((function(t) {

t.generatedType   == =  i.HSCore.Model.ParametricRoofGeneratedTypeEnum.AUTO  &&  e._restoreFlag(t)
})), t.forEachContent((function(t) {

t instanceof i.HSCore.Model.NCustomizedParametricRoof  ||  e._restoreFlag(t)
})), t.forEachGroup((function(t) {

e._restoreFlag(t)
})), t.forEachDIY2((function(t) {

e._restoreFlag(t)
})), this._tempFlagStore.clear()
}
}])
}()
}
