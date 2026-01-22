/**
 * Module: module_532347
 * Original ID: 532347
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).savedData = {

            global: e.global_wall_height3d,
            rooms: {
            },
        walls: {
        }
},
n.restoredData = {

    global: e.global_wall_height3d,
    rooms: {
    },
walls: {
}
},
n.fp = e,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_saveToData",
        value: function(e) {

            this.fp.forEachWall((function(t) {

                e.walls[t.ID] = t.height3d
            })), this.fp.forEachRoom((function(t) {

            e.rooms[t.ID] = t.ceilingHeight3d
        })), e.global = this.fp.global_wall_height3d
}
}, {

key: "_restoreFromData",
value: function(e) {

    this.fp.forEachWall((function(t) {

        var n = e.walls[t.ID];
        void 0  ! ==   n  &&  (t.height3d = n)
    })), this.fp.forEachRoom((function(t) {

    var n = e.rooms[t.ID];
    void 0  ! ==   n  &&  (t.ceilingHeight3d = n)
})), e.global  &&  (this.fp.global_wall_height3d = e.global)
}
}, {

key: "onExecute",
value: function(e) {

    this._saveToData(this.savedData), this._changeHeight(e)
}
}, {

key: "_changeHeight",
value: function(e) {

    HSApp.App.getApp().floorplan.global_wall_height3d = e
}
}, {

key: "onUndo",
value: function() {

    this._saveToData(this.restoredData), this._restoreFromData(this.savedData)
}
}, {

key: "onRedo",
value: function() {

    this._restoreFromData(this.restoredData)
}
}, {

key: "getDescription",
value: function() {

    return "修改全局墙高"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
