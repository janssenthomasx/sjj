/**
 * Module: ChangePocketSideRequest
 * Original ID: 199866
 * Exports: ChangePocketSideRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ChangePocketSideRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589),
c = n(114357);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ChangePocketSideRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._pocket = void 0,
        a._pocket = e,
        a._side = n,
        a._beforeSide = a._pocket.side,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this._apply(this._side)
        }
}, {

key: "onUndo",
value: function() {

    this._apply(this._beforeSide)
}
}, {

key: "onRedo",
value: function() {

    this._apply(this._side)
}
}, {

key: "_apply",
value: function(e) {

    this._pocket.side = e;
    var t = this._pocket.parent;
    t instanceof u.HSCore.Model.Window ? t.buildPartsInfo() : t instanceof u.HSCore.Model.Door  &&  (0, c.updateDoorSideFaceMaterial)(t, e), t.dirtyGeometry();
    var n = t.getHost();
    n  &&  Array.isArray(n.faceList)  &&  n.faceList.every((function(e) {

        return e instanceof u.HSCore.Model.Face
    }))  &&  n.faceList.forEach((function(e) {

    [u.HSCore.Model.WallFaceType.back, u.HSCore.Model.WallFaceType.front, u.HSCore.Model.WallFaceType.left, u.HSCore.Model.WallFaceType.right].includes(u.HSCore.Util.Face.getFaceType(e))  &&  e.dirtyGeometry()
}))
}
}])
}(u.HSCore.Transaction.Request),
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._pocket = e,
        a._side = n,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager,
            t = e.createRequest(HSFPConstants.RequestType.ChangePocketSide, [this._pocket, this._side]);
            e.commit(t), this.mgr.complete(this)
        }
}])
}(HSApp.Cmd.Command)
}
