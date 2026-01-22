/**
 * Module: module_172820
 * Original ID: 172820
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
d = n(518193),
p = n(425466);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var i,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
        r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
        return (0, a.default)(this, t),
        (i = g(this, t))._app = void 0,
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
            i = [u.HSConstants.ModelClass.NgCornerWindow, u.HSConstants.ModelClass.NgBayWindow, u.HSConstants.ModelClass.NgCornerFlatWindow, u.HSConstants.ModelClass.NgPOrdinaryWindow, u.HSConstants.ModelClass.NgPSlidingDoor, u.HSConstants.ModelClass.NgPSlidingDoorLeaf],
            a = this._clearAll ? Object.values(t.scene.layers) : [t.scene.activeLayer],
            o = this._currentRoom;
            this._checkSelection  &&  (o = d.HSApp.Util.Room.getSelectedFloor());
            var r = i.concat(p.obstacleTypes);
            a.forEach((function(e) {

                var t = Object.values(e.contents).filter((function(e) {

                    return !e.group  &&  !r.includes(e.Class)
                }));
            n = n.concat(t, Object.values(e.groups))
        }));
    var l = this.needSession ? e.startSession() : void 0,
    s = c.default.getDeleteContentsRequests(n, o),
    g = e.createRequest(u.HSConstants.RequestType.Composite, [s]);
    e.commit(g), null  ==  l  ||  l.commit()
}
}, {

key: "getDescription",
value: function() {

    return "清空家具"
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
