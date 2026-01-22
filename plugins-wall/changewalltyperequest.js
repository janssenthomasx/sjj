/**
 * Module: ChangeWallTypeRequest
 * Original ID: 201532
 * Exports: ChangeWallTypeRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWallTypeRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function p(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeWallTypeRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t, [e.getUniqueParent()]))._wall = e,
        i._data = n,
        i._beforeData = {
        },
    i._afterData = {
    },
i
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_getLayerHeight",
        value: function() {

            var e = this._wall.getUniqueParent();
            return e ? e.height : HSConstants.Constants.LAYER_HEIGHT
        }
}, {

key: "doRequest",
value: function() {

    var e = this._wall,
    n = this._data;
    if (void 0  ! ==   n.wallType  &&  (e.wallType = n.wallType), void 0  ! ==   n.isLoadBearing  &&  (e.isLoadBearing = n.isLoadBearing), void 0  ! ==   n.heightEditable) {

        var i = this._getLayerHeight();
        n.heightEditable ? (e.setFlagOn(HSCore.Model.WallFlagEnum.heightEditable), e.isLoadBearing = !1, Math.abs(e.height3d - HSConstants.Constants.DEFAULT_PARTIAL_WALL_3D_HEIGHT) > 1e-6  &&  (e.height3d = HSConstants.Constants.DEFAULT_PARTIAL_WALL_3D_HEIGHT)) : (e.setFlagOff(HSCore.Model.WallFlagEnum.heightEditable), e.height3d = i)
    }
this.updateEntities(), p(t, "doRequest", this, 3)([])
}
}, {

key: "onCommit",
value: function() {

    this.saveWallToData(this._wall, this._beforeData), p(t, "onCommit", this, 3)([]), this.saveWallToData(this._wall, this._afterData)
}
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this.restoreWallFromData(this._wall, this._beforeData), this.updateEntities()
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this.restoreWallFromData(this._wall, this._afterData), this.updateEntities()
}
}, {

key: "updateEntities",
value: function() {

    var e = this._wall;
    e.dirtyGeometry(), HSCore.Util.Wall.dirtyConnectedWalls(e);
    var t = HSCore.Util.Wall.getWallsAssociatedByWall(e);
    t.push(e), HSCore.Util.Wall.updateWallsFaces(t), e.getUniqueParent().forEachCeilingSlab((function(e) {

        Object.values(e.getFaces(HSCore.Model.SlabFaceType.bottom)).forEach((function(e) {

            return e.dirtyGeometry()
        }))
}))
}
}, {

key: "restoreWallFromData",
value: function(e, t) {

    e._flag = t.flag, e.wallType = t.wallType, e.isLoadBearing = t.isLoadBearing, e.height3d = t.height3d
}
}, {

key: "saveWallToData",
value: function(e, t) {

    t.flag = e._flag, t.wallType = e.wallType, t.isLoadBearing = e.isLoadBearing, t.height3d = e.height3d
}
}, {

key: "getCurrentParams",
value: function() {

    var e = [],
    t = [];
    return this._data.wallType ? (e.push("wallType"), t.push("墙体类型")) : this._data.isLoadBearing ? (e.push("isLoadBearing"), t.push("墙体种类")) : this._data.heightEditable  &&  (e.push("heightEditable"), t.push("全高墙/矮墙")), {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeWallType",
            name: "修改墙体类型",
            subItem: {

                id: e.join("_"),
                name: t.join("_")
            }
    }
}
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体类型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
