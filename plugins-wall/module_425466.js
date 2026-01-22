/**
 * Module: module_425466
 * Original ID: 425466
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.obstacleTypes = t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(829660)),
u = n(635589),
d = n(518193);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var h = t.obstacleTypes = [u.HSConstants.ModelClass.NgCustomizedModel,
    u.HSConstants.ModelClass.CustomizedBackgroundWall,
    u.HSConstants.ModelClass.NgFlue,
    u.HSConstants.ModelClass.NgColumn,
    u.HSConstants.ModelClass.NgObstacle,
    u.HSConstants.ModelClass.NgBeam,
    u.HSConstants.ModelClass.CustomizedCeilingModel,
    u.HSConstants.ModelClass.CustomizedPlatform,
    u.HSConstants.ModelClass.NCustomizedBackgroundWall,
    u.HSConstants.ModelClass.NCustomizedCeilingModel,
    u.HSConstants.ModelClass.NCustomizedFeatureModel,
    u.HSConstants.ModelClass.NCustomizedModelLightBand,
    u.HSConstants.ModelClass.NCustomizedModelLightSlot,
    u.HSConstants.ModelClass.NCustomizedModelMolding,
    u.HSConstants.ModelClass.NCustomizedParametricCeiling,
    u.HSConstants.ModelClass.NCustomizedPlatform,
    u.HSConstants.ModelClass.NCustomizedSketchModel,
    u.HSConstants.ModelClass.NCustomizedParametricBackgroundWall,
    u.HSConstants.ModelClass.NCPBackgroundWallUnit];
t.default = function(e) {

    function t(e, n) {

        var i,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
        r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
        return (0, a.default)(this, t),
        (i = p(this, t))._app = void 0,
        i._checkSelection = void 0,
        i._currentRoom = void 0,
        i._clearAll = void 0,
        i.needSession = void 0,
        i._app = d.HSApp.App.getApp(),
        i._checkSelection = e,
        i._currentRoom = n,
        i._clearAll = o,
        i.needSession = r,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._app.transManager,
            t = this._app.floorplan,
            n = [],
            i = this._clearAll ? Object.values(t.scene.layers) : [t.scene.activeLayer],
            a = this._currentRoom;
            this._checkSelection  &&  (a = d.HSApp.Util.Room.getSelectedFloor());
            var o = [];
            i.forEach((function(e) {

                var t = Object.values(e.contents).filter((function(e) {

                    return h.includes(e.Class)
                }));
            n = n.concat(t), o = o.concat(e.wallFaceAssemblies)
        }));
    var r = this.needSession ? e.startSession() : void 0,
    l = e.createRequest(HSFPConstants.RequestType.RemoveWallFaceAssembly, [o, !1]);
    e.commit(l);
    var s = c.default.getDeleteContentsRequests(n, a),
    p = e.createRequest(u.HSConstants.RequestType.Composite, [s]);
    e.commit(p);
    var g = c.default.getDeleteFaceDecorationsRequests(a, i),
    f = c.default.getDeletedDoorStoneRequests(a, i),
    m = e.createRequest(u.HSConstants.RequestType.Composite, [g.concat(f)]);
    e.commit(m), null  ==  r  ||  r.commit()
}
}, {

key: "getDescription",
value: function() {

    return "清空硬装"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(d.HSApp.Cmd.Command)
}
