/**
 * Module: module_639785
 * Original ID: 639785
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
t.default = function(e) {

    function t(e, n) {

        var i,
        o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
        return (0, a.default)(this, t),
        (i = p(this, t))._app = void 0,
        i._checkSelection = void 0,
        i._currentRoom = void 0,
        i._clearAll = void 0,
        i.needSession = void 0,
        i._app = d.HSApp.App.getApp(),
        i._checkSelection = e,
        i._currentRoom = n,
        i._clearAll = r,
        i.needSession = o,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = [],
            t = this._app.transManager,
            n = this._app.floorplan,
            i = this._clearAll ? Object.values(n.scene.layers) : [n.scene.activeLayer],
            a = this._currentRoom;
            this._checkSelection  &&  (a = d.HSApp.Util.Room.getSelectedFloor());
            var o = n.scene.getCustomizedPms(),
            r = [u.HSConstants.ModelClass.NgCornerWindow, u.HSConstants.ModelClass.NgBayWindow, u.HSConstants.ModelClass.NgCornerFlatWindow, u.HSConstants.ModelClass.NgPOrdinaryWindow, u.HSConstants.ModelClass.NgPSlidingDoor, u.HSConstants.ModelClass.NgPSlidingDoorLeaf],
            l = [];
            i.forEach((function(t) {

                var n = Object.values(t.contents).filter((function(e) {

                    return !r.includes(e.Class)
                }));
            e = e.concat(n), l = l.concat(t.wallFaceAssemblies)
        }));
    var s = this.needSession ? t.startSession() : void 0,
    p = t.createRequest(HSFPConstants.RequestType.RemoveWallFaceAssembly, [l, !1]);
    t.commit(p);
    var g = c.default.getDeleteContentsRequests(e, a),
    h = c.default.getDeleteCustomizedPMModelsRequests(o, a),
    f = g.concat(h),
    m = t.createRequest(u.HSConstants.RequestType.Composite, [f]);
    t.commit(m);
    var v = c.default.getDeleteFaceDecorationsRequests(a, i),
    y = c.default.getDeletedDoorStoneRequests(a, i),
    A = t.createRequest(u.HSConstants.RequestType.Composite, [v.concat(y)]);
    t.commit(A), null  ==  s  ||  s.commit()
}
}, {

key: "getDescription",
value: function() {

    return "清空装修"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(d.HSApp.Cmd.Command)
}
