/**
 * Module: module_8622
 * Original ID: 8622
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = o(n(416996)),
r = o(n(420799)),
l = o(n(684190)),
s = o(n(999944)),
c = n(518193),
u = n(635589),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
p = n(980958);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
t.default = function() {

    return (0, s.default)((function e(t, n) {

        (0, l.default)(this, e), this._targetRoom = void 0, this.signalHook = void 0, this.signalEnterSingleRoomMode = void 0, this.signalExitSingleRoomMode = void 0, this.signalChangeSingleRoomMode = void 0, this._isExitEnv = void 0, this._app = void 0, this._frozenEntitiesMap = new Map, this.signalHook = new u.HSCore.Util.SignalHook(this), this.signalEnterSingleRoomMode = n.signalEnterSingleRoomMode, this.signalExitSingleRoomMode = n.signalExitSingleRoomMode, this.signalChangeSingleRoomMode = n.signalChangeSingleRoomMode, this._app = c.HSApp.App.getApp()
    }), [{

        key: "init",
        value: function() {

            this.signalHook.listen(this._app.signalDocumentClosing, this.onDocumentClosing).listen(this._app.appSettings.signalValueChanged, this.onAppSettingsValueChanged), this._app.cmdManager.register(HSFPConstants.CommandType.SelectSingleRoom, p.CmdSelectSingleRoom)
        }
}, {

key: "onActive",
value: function() {

    var e;
    c.HSApp.Util.EventTrack.instance().track(c.HSApp.Util.EventGroupEnum.Propertybar, "switch_single_room_mode_event", {
    }), this._app.updateDocumentWithViewOptions(), this._updateOrbitViewToolbar(), this.refreshTargetRoom(this._targetRoom), null   == =  (e = this.signalChangeSingleRoomMode)  ||  void 0   == =  e  ||  e.dispatch()
}
}, {

key: "onDeactive",
value: function() {

    this._updateOrbitViewToolbar(), this._targetRoom  &&  (this._targetRoom.dirtyPreview(), this._targetRoom = void 0), this._isExitEnv = void 0
}
}, {

key: "onAppSettingsValueChanged",
value: function(e) {

    "isSingleRoomMode"   == =  e.data.fieldName  &&  (!0   == =  e.data.value ? this.onActive() : this.onDeactive())
}
}, {

key: "onDocumentClosing",
value: function() {

    this.cancelSingleRoom()
}
}, {

key: "_setFlag",
value: function(e, t) {

    var n = this._app.getAux2DView(),
    o = this._app.getAux3DView(),
    a = n.getDisplayObjectByID(t.id);
    a  &&  (a.modelTransparent = !!e);
    var i = o.getDisplayObjectByID(t.id);
    i  &&  (i.modelTransparent = !!e)
}
}, {

key: "_enableWall",
value: function(e) {

    e  &&  (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), this._setFlag(!1, e))
}
}, {

key: "_disableWall",
value: function(e) {

    e  &&  (e.setFlagOn(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), this._setFlag(!0, e))
}
}, {

key: "_freezeRooms",
value: function() {

    var e, t = this,
    n = this._app.floorplan,
    o = n.scene.activeLayer;
    this._frozenEntitiesMap.clear();
    var a = null   == =  (e = this._targetRoom)  ||  void 0   == =  e ? void 0 : e.roomInfo;
    if (a) {

        var i = [];
        this._frozenEntitiesMap.set(u.HSCore.Model.Floor.prototype.getClassName(), i), o.forEachRoom((function(e) {

            a.floors.includes(e) ? (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOff(u.HSCore.Model.RoomFlagEnum.dimensionOff, !0), e.setFlagOff(u.HSCore.Model.RoomFlagEnum.roomtypeOff, !0)) : (e.setFlagOn(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOn(u.HSCore.Model.RoomFlagEnum.dimensionOff, !0), e.setFlagOn(u.HSCore.Model.RoomFlagEnum.roomtypeOff, !0), i.push(e))
        }));
    var l = [];
    this._frozenEntitiesMap.set(u.HSCore.Model.Wall.prototype.getClassName(), l), o.forEachWall((function(e) {

        a.structures.includes(e) ? t._enableWall(e) : (t._disableWall(e), l.push(e))
    }));
var s = [];
this._frozenEntitiesMap.set(u.HSCore.Model.Content.prototype.getClassName(), s), o.forEachContent((function(e) {

    a.floors.some((function(t) {

        return u.HSCore.Util.Room.isEntityInRoom(e, t)
    })) ? (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e instanceof u.HSCore.Model.PAssembly  &&  e.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), t._setFlag(!1, e)) : (e.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t._setFlag(!0, e), s.push(e))
}));
var c = [];
this._frozenEntitiesMap.set(u.HSCore.Model.Opening.prototype.getClassName(), c), o.forEachOpening((function(e) {

    a.floors.some((function(t) {

        return u.HSCore.Util.Room.isEntityInRoom(e, t)
    })) ? (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t._setFlag(!1, e), e.faceList.forEach((function(e) {

    return e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
}))) : (e.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t._setFlag(!0, e), e.faceList.forEach((function(e) {

return e.setFlagOn(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
})), c.push(e))
}));
var p = [];
this._frozenEntitiesMap.set(u.HSCore.Model.CustomizedPMInstanceModel.prototype.getClassName(), p), n.forEachDIY2((function(e) {

    a.floors.some((function(t) {

        return u.HSCore.Util.Room.isEntityInRoom(e, t)
    })) ? (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t._setFlag(!1, e)) : (e.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t._setFlag(!0, e), p.push(e))
}));
var g = [];
this._frozenEntitiesMap.set(u.HSCore.Model.Face.prototype.getClassName(), g);
var m = [].concat((0, r.default)(a.geometry.outer), (0, r.default)(a.geometry.holes.flat()));
o.forEachFace((function(e) {

    ! function(e) {

        var n, i = e.getMaster(),
        r = u.HSCore.Util.Face.getFaceType(e);
        if (i instanceof u.HSCore.Model.Door  ||  i instanceof u.HSCore.Model.Window  ||  i instanceof u.HSCore.Model.Hole) return null   == =  (n = t._app.getActive3DView().displayList[i.id])  ||  void 0   == =  n ? void 0 : n._canDrawInHide3DMode();
        if (r   == =  u.HSCore.Model.SlabFaceType.bottom  ||  r   == =  u.HSCore.Model.SlabFaceType.top) {

            var l = e.getMaster();
            if (l instanceof u.HSCore.Model.Wall) {

                var s = e.rawGeometry.outer.map((function(e) {

                    return new d.Vector2(e.x, e.y)
                })),
            c = new Set;
            return m.some((function(e) {

                return s.some((function(t) {

                    return e.equals(t)
                }))
        }))  &&  l.roomInfos.some((function(e) {

        return e   == =  a
    }))  &&  l.faceList.filter((function(e) {

    var t = o.roomBuilder.faceMap.get(e.id).originKey;
    return !c.has(t)  &&  (c.add(t), e.roomInfos.some((function(e) {

        return e   == =  a
    })))
})).length > 2
}
}
return e.roomInfos.some((function(e) {

    return e.floors.includes(t._targetRoom)
}))
}(e) ? (e.setFlagOn(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0), g.push(e)) : (e.clipHoles = [], e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0))
})), Object.values(o.auxFaces).forEach((function(e) {

e.setFlagOn(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0), g.push(e)
})), o.forEachBeam((function(e) {

a.floors.some((function(t) {

    return u.HSCore.Util.Room.isEntityInRoom(e, t)
}))  &&  [].concat((0, r.default)(e.faceList), (0, r.default)(e.auxFaceList)).forEach((function(e) {

e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
}))
}));
var h = [];
o.forEachStructure((function(e) {

    a.floors.some((function(t) {

        return e.isContentInRoom(t)
    })) ? [].concat((0, r.default)(e.faceList), (0, r.default)(e.auxFaceList)).forEach((function(e) {

    e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
})) : h.push(e.id)
})), this._clipTopFaceHoles(h, g)
}
}
}, {

key: "_clipTopFaceHoles",
value: function(e, t) {

    var n, o = this._app.floorplan.scene.activeLayer,
    a = Array.from(new Set(Object.values(o.walls).map((function(e) {

        var t;
        return (null   == =  (t = e.wallInfo)  ||  void 0   == =  t ? void 0 : t.regions)  ||  []
    })).flat())),
l = o.slabBuilder.interiorWallRegions,
s = a.filter((function(e) {

    return e.linkWallIds.length > 1  &&  !l.includes(e)
})),
d = a.filter((function(e) {

    return 1   == =  e.linkWallIds.length  &&  !l.includes(e)
})),
p = [],
m = g(s);
try {

    for (m.s(); !(n = m.n()).done;) {

        var h = n.value,
        f = o.roomBuilder.getLinkedWallRegions(h);
        f.length > 0  &&  f.every((function(t) {

            return d.includes(t)  ||  e.includes(t.linkWallIds[0])
        }))  &&  p.push(h)
}
} catch (e) {

m.e(e)
} finally {

m.f()
}
d = d.concat(p);
var v, y = (0, r.default)(d).flatMap((function(e) {

    return e.topoFaces
})),
b = u.HSCore.Util.TgWall.getFaceObj(o, y),
_ = c.HSApp.App.getApp().getActive3DView(),
S = g(b);
try {

    for (S.s(); !(v = S.n()).done;) {

        var w = (0, i.default)(v.value, 2),
        C = w[0],
        k = w[1],
        x = o.roomBuilder.getFaceInfo(C.id),
        P = u.HSCore.Util.Face.getFaceType(C);
        x  &&  _.displayList[C.id] instanceof c.HSApp.View.T3d.Face  &&  x.topoFaces.length  ! ==   k.length  &&  (P   == =  u.HSCore.Model.SlabFaceType.bottom  ||  P   == =  u.HSCore.Model.SlabFaceType.top)  &&  (C.clipHoles = u.HSCore.Util.TgWall.getTopoFacesPaths(k).map((function(e) {

            return c.HSApp.Util.Face._reversePath(e)
        })))
}
} catch (e) {

S.e(e)
} finally {

S.f()
}
}
}, {

key: "_unfreezeRooms",
value: function() {

    var e = this;
    if (!this._isWallCeilingPlatformEnv()) {

        var t = this._app.floorplan.scene.activeLayer;
        t.forEachSlab((function(e) {

            Object.values(e.getFaces(u.HSCore.Model.SlabFaceType.bottom)).forEach((function(e) {

                e instanceof u.HSCore.Model.Face  &&  e.getUniqueParent() instanceof u.HSCore.Model.Layer  &&  (e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0))
            }))
    })), t.forEachRoom((function(e) {

    e.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(u.HSCore.Model.RoomFlagEnum.dimensionOff, !0), e.setFlagOff(u.HSCore.Model.RoomFlagEnum.roomtypeOff, !0)
})), t.forEachWall((function(t) {

e._enableWall(t)
})), t.forEachContent((function(t) {

t.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), t.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t instanceof u.HSCore.Model.PAssembly  &&  t.setFlagOn(u.HSCore.Model.EntityFlagEnum.freezed, !0), e._setFlag(!1, t)
})), t.forEachOpening((function(t) {

t.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), t.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), t.faceList.forEach((function(e) {

    return e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
})), e._setFlag(!1, t)
})), this._app.floorplan.forEachDIY2((function(t) {

t.setFlagOff(u.HSCore.Model.EntityFlagEnum.freezed, !0), t.setFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable, !0), e._setFlag(!1, t)
})), t.forEachFace((function(e) {

e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
})), Object.values(t.auxFaces).forEach((function(e) {

return e.setFlagOff(u.HSCore.Model.FaceFlagEnum.singleRoomHidden, !0)
}))
}
}
}, {

key: "_updateOrbitViewToolbar",
value: function() {

    this._app.is3DViewActive()  &&  this._app.activeEnvironment.activateToolbar()
}
}, {

key: "initAuxCanvas",
value: function() {

    var e = this,
    t = this.getTargetRoom(),
    n = u.HSCore.Util.Layer.getEntityLayer(t);

    function o(e) {

        return !n  ||  (!!n.hasChild(e)  ||  u.HSCore.Util.Layer.isEntityInLayer(e, n))
    }
assert(n, "undefined targetLayer");
var a = {

    canCreateEntity: o,
    overrideViewSettings: {

        face: {

            style: {

                getStyle: function(t, n) {

                    return e._getAux2dFaceStyle(t, n)
                }
        }
}
}
};
this._app.getAux2DView().setupCanvas(a), this._app.getAux3DView().setupCanvas({

    canCreateEntity: o
})
}
}, {

key: "_getAux2dFaceStyle",
value: function(e, t) {

    var n;
    if (this._app.appSettings.isSingleRoomMode) {

        var o = this.getTargetRoom(),
        a = null   == =  (n = e.roomInfos[0])  ||  void 0   == =  n ? void 0 : n.floors,
        i = "",
        r = 0;
        return t.isViewActive ? null  !=  a  &&  a.includes(o) ? (i = "transparent", r = .3) : (i = "#ffffff", r = .7) : null  !=  a  &&  a.includes(o) ? (i = "#88ccfd", r = 1, t.isHover  &&  (i = "#2e92de", r = 1)) : (i = HSFPConstants.Constants.DEFAULT_FLOOR_COLOR, r = 0), {

            fill: i,
            opacity: r
        }
}
}
}, {

key: "_isWallCeilingPlatformEnv",
value: function() {

    return this._app.environmentManager.isWallCeilingPlatformEnv()
}
}, {

key: "_getRoom",
value: function(e) {

    var t;
    return null  ==  e  ||  null   == =  (t = e.roomInfos[0])  ||  void 0   == =  t ? void 0 : t.floors[0]
}
}, {

key: "refreshTargetRoom",
value: function(e) {

    var t = this._getRoom(e);
    if (this._app.environmentManager.isWallCeilingPlatformEnv()) {

        var n = this._app.activeEnvironment.face;
        this._targetRoom = this._getRoom(n)
    } else {

    if (!t  ||  "CustomizedFeatureModel"  ! ==   this._isExitEnv  &&  this._targetRoom   == =  t) return;
    this._targetRoom = t, this.signalHook.unlisten(t.parent.slabBuilder.signalDirty), this.signalHook.listen(t.parent.slabBuilder.signalDirty, this._slabBuildHandler)
}
}
}, {

key: "_slabBuildHandler",
value: function() {

    var e;
    if (this._app.appSettings.isSingleRoomMode) {

        var t = null   == =  (e = this._targetRoom)  ||  void 0   == =  e ? void 0 : e.parent;
        if (t) {

            var n = [];
            t.forEachRoom((function(e) {

                e.isFlagOff(u.HSCore.Model.EntityFlagEnum.unselectable)  &&  n.push(e.id)
            }));
        var o = this._targetRoom.roomInfos.flatMap((function(e) {

            return e.floors.map((function(e) {

                return e.id
            }))
    }));
n.some((function(e) {

    return o.includes(e)
}))  ||  this.cancelSingleRoom()
} else this.cancelSingleRoom()
}
}
}, {

key: "setTargetRoom",
value: function(e) {

    this._targetRoom = this._getRoom(e)
}
}, {

key: "getTargetRoom",
value: function() {

    return this._targetRoom
}
}, {

key: "refreshTargetRoomWithActiveView",
value: function(e) {

    var t;
    if (this._app.isMainViewActive()) this.enterSingleRoomMode(), this.refreshTargetRoom(e);
    else {

        this.refreshTargetRoom(e), this._freezeRooms();
        var n = this._app.activeView;
        n  &&  n.fitCamera  &&  n.fitCamera()
    }
null   == =  (t = this.signalChangeSingleRoomMode)  ||  void 0   == =  t  ||  t.dispatch()
}
}, {

key: "updateSingleRoomMode",
value: function(e) {

    if (e) {

        if (!this.getTargetRoom()) return;
        this.enterSingleRoomMode()
    } else this.exitSingleRoomMode()
}
}, {

key: "cancelSingleRoom",
value: function() {

    this._app.appSettings.isSingleRoomMode  &&  (this._app.appSettings.isSingleRoomMode = !1, this.updateSingleRoomMode(!1))
}
}, {

key: "cmdSetTargetRoom",
value: function(e, t, n) {

    (this._targetRoom  ! ==   e  ||  t)  &&  (this._app.selectionManager.select(e), "contentmaterialreplace"  ! ==   n  &&  "CustomizedFeatureModel"  ! ==   n  ||  (this._isExitEnv = n, this._targetRoom = e), this._app.appSettings.isSingleRoomMode  ||  (this._app.appSettings.isSingleRoomMode = !0, this.updateSingleRoomMode(!0)))
}
}, {

key: "enterSingleRoomMode",
value: function() {

    var e;
    this._app.switchToAuxView({

        syncViewBox: !0,
        onlySwitch3DView: this._isWallCeilingPlatformEnv()
    }), this.initAuxCanvas(), this._freezeRooms(), null   == =  (e = this.signalEnterSingleRoomMode)  ||  void 0   == =  e  ||  e.dispatch()
}
}, {

key: "exitSingleRoomMode",
value: function() {

    var e;
    this._unfreezeRooms(), this._app.switchToMainView({

        syncViewBox: !0,
        onlySwitch3DView: this._isWallCeilingPlatformEnv()
    }), null   == =  (e = this.signalExitSingleRoomMode)  ||  void 0   == =  e  ||  e.dispatch(), this._frozenEntitiesMap.clear()
}
}, {

key: "getFrozenEntitiesMap",
value: function() {

    return this._frozenEntitiesMap
}
}, {

key: "switchRoomById",
value: function(e, t) {

    var n = this._app.selectionManager.selected();
    if (n  &&  n.length > 0  &&  this._app.selectionManager.unselect(n[0]), e) {

        if (!t) return;
        var o = this._app.floorplan.getRoomsInFloorplan();
        if (o.length < 0) return;
        this._app.appSettings.isSingleRoomMode  &&  this.cancelSingleRoom();
        var a = o.filter((function(e) {

            return e.id   == =  t
        }));
    if (!a) return;
    this.cmdSetTargetRoom(a)
} else this.cancelSingleRoom()
}
}])
}()
}
