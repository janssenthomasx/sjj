/**
 * Module: module_979440
 * Original ID: 979440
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
r = {

    Main: "mainDesign",
    Original: "originalDesign",
    New: "newDesign",
    Removed: "removedDesign"
};
Object.freeze(r);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._conditionMap = {

            isRoomAndDefault: this._isRoomAndDefault.bind(this),
            isRoomAndHouseRemodeling: this._isRoomAndHouseRemodeling.bind(this),
            isDefaultEnvironment: this._isDefaultEnvironment.bind(this),
            isHouseRemodelingEnvironment: this._isHouseRemodelingEnvironment.bind(this),
            isArchitecturalInfoPlanMode: this._isArchitecturalInfoPlanMode.bind(this),
            isArchitecturalInfoPlanOrDefaultMode: this._isArchitecturalInfoPlanOrDefaultMode.bind(this),
            isOrignalDemolitionPlanMode: this._isOrignalDemolitionPlanMode.bind(this),
            isHoleAndHouseRemodelingEnvironment: this._isHoleAndHouseRemodelingEnvironment.bind(this),
            isRoomAndDoorAndHouseRemodelingAndDemolitionMode: this._isRoomAndDoorAndHouseRemodelingAndDemolitionMode.bind(this),
            isWindowAndHouseRemodelingAndDemolitionMode: this._isWindowAndHouseRemodelingAndDemolitionMode.bind(this),
            isRoomAndHouseRemodelingAndArchInfoMode: this._isRoomAndHouseRemodelingAndArchInfoMode.bind(this),
            isWallAndHouseRemodelingAndArchInfoOrDefaultMode: this._isWallAndHouseRemodelingAndArchInfoOrDefaultMode.bind(this)
        }, this._initConditionMap = {

        isRoomAndDefault: this._isRoomAndDefaultForInit.bind(this),
        isRoomAndHouseRemodeling: this._isRoomAndHouseRemodelingForInit.bind(this),
        isDefaultEnvironment: this._isDefaultEnvironmentForInit.bind(this),
        isHouseRemodelingEnvironment: this._isHouseRemodelingEnvironmentForInit.bind(this),
        isArchitecturalInfoPlanMode: this._isArchitecturalInfoPlanModeForInit.bind(this),
        isArchitecturalInfoPlanOrDefaultMode: this._isArchitecturalInfoPlanOrDefaultModeForInit.bind(this),
        isOrignalDemolitionPlanMode: this._isOrignalDemolitionPlanModeForInit.bind(this),
        isHoleAndHouseRemodelingEnvironment: this._isHoleAndHouseRemodelingEnvironmentForInit.bind(this)
    }
}), [{

    key: "_isDefaultEnvironment",
    value: function(e, t) {

        return t  &&  t.id  ==  HSApp.App.getApp().defaultEnvironmentId
    }
}, {

key: "_isDefaultEnvironmentForInit",
value: function(e, t, n) {

    return !t
}
}, {

key: "_isRoom",
value: function(e, t) {

    return !1
}
}, {

key: "_isWall",
value: function(e, t) {

    return HSApp.Util.Entity.isTypeOf(HSCore.Model.Wall, [e])  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Wall, [e])
}
}, {

key: "_isRoomAndDefault",
value: function(e, t) {

    return this._isRoom(e, t)  &&  this._isDefaultEnvironment(e, t)
}
}, {

key: "_isRoomAndDefaultForInit",
value: function(e, t, n) {

    return this._isRoom(e, void 0)  &&  !t
}
}, {

key: "_isHouseRemodelingEnvironment",
value: function(e, t) {

    return t  &&  t.id  ==  HSFPConstants.Environment.HouseRemodeling
}
}, {

key: "_isHouseRemodelingEnvironmentForInit",
value: function(e, t, n) {

    return t
}
}, {

key: "_isRoomAndHouseRemodeling",
value: function(e, t) {

    return this._isRoom(e, t)  &&  this._isHouseRemodelingEnvironment(e, t)
}
}, {

key: "_isRoomAndHouseRemodelingAndArchInfoMode",
value: function(e, t, n) {

    return this._isRoom(e, t)  &&  this._isHouseRemodelingEnvironment(e, t)  &&  this._isArchitecturalInfoPlanMode(e, t, n)
}
}, {

key: "_isWallAndHouseRemodelingAndArchInfoOrDefaultMode",
value: function(e, t, n) {

    return this._isWall(e, t)  &&  (this._isHouseRemodelingEnvironment(e, t)  &&  this._isArchitecturalInfoPlanMode(e, t, n)  ||  this._isDefaultEnvironment(e, t))
}
}, {

key: "_isRoomAndHouseRemodelingForInit",
value: function(e, t, n) {

    return this._isRoom(e, void 0)  &&  t
}
}, {

key: "_isArchitecturalInfoPlanOrDefaultMode",
value: function(e, t, n) {

    return n  ==  r.New  ||  this._isDefaultEnvironment(e, t)
}
}, {

key: "_isArchitecturalInfoPlanOrDefaultModeForInit",
value: function(e, t, n) {

    return n  ==  r.Removed  ||  !t
}
}, {

key: "_isArchitecturalInfoPlanMode",
value: function(e, t, n) {

    return n  ==  r.New
}
}, {

key: "_isArchitecturalInfoPlanModeForInit",
value: function(e, t, n) {

    return n  ==  r.New
}
}, {

key: "_isOrignalDemolitionPlanMode",
value: function(e, t, n) {

    return n  ==  r.Removed
}
}, {

key: "_isOrignalDemolitionPlanModeForInit",
value: function(e, t, n) {

    return n  ==  r.Removed
}
}, {

key: "_isHoleAndHouseRemodelingEnvironment",
value: function(e, t, n) {

    return (HSApp.Util.Entity.isTypeOf(HSCore.Model.Hole, [e])  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Door, [e]))  &&  this._isHouseRemodelingEnvironment(e, t)
}
}, {

key: "_isHoleAndHouseRemodelingEnvironmentForInit",
value: function(e, t, n) {

    return (HSApp.Util.Entity.isTypeOf(HSCore.Model.Hole, [e])  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Door, [e]))  &&  t
}
}, {

key: "_isRoomAndDoorAndHouseRemodelingAndDemolitionMode",
value: function(e, t, n) {

    return (this._isRoom(e, t)  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Door, [e])  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Window, [e])  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Hole, [e]))  &&  this._isHouseRemodelingEnvironment(e, t)  &&  this._isOrignalDemolitionPlanMode(e, t, n)
}
}, {

key: "_isWindowAndHouseRemodelingAndDemolitionMode",
value: function(e, t, n) {

    return HSApp.Util.Entity.isTypeOf(HSCore.Model.Window, [e])  &&  this._isHouseRemodelingEnvironment(e, t)  &&  this._isOrignalDemolitionPlanMode(e, t, n)
}
}, {

key: "evalCondition",
value: function(e, t, n, a, o) {

    return !o  &&  (!!this._conditionMap[e]  &&  this._conditionMap[e](t, n, a))
}
}, {

key: "evalInitCondition",
value: function(e, t, n, a) {

    return !!this._initConditionMap[e]  &&  this._initConditionMap[e](t, n, a)
}
}])
}()
}
