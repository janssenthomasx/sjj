/**
 * Module: module_303200
 * Original ID: 303200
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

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

    function t(e, n) {

        var a;
        (0, o.default)(this, t),
        (a = c(this, t))._contents = e;
        for (var i = function() {

            var t = n[r],
            a = e[r];
            ["x", "y", "z", "rotation"].forEach((function(e) {

                void 0   == =  t[e]  &&  (t[e] = a[e])
            })), void 0   == =  t.host  &&  (t.host = a.getHost())
    }, r = 0; r < e.length; r++) i();
return a._moveSpecs = n,
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._applyMoveSpec()
        }
}, {

key: "onUndo",
value: function() {

    this._applyMoveSpec(), this.updateGeometry()
}
}, {

key: "onRedo",
value: function() {

    this._applyMoveSpec(), this.updateGeometry()
}
}, {

key: "onCompose",
value: function(e) {

    var t = this;
    return e.type   == =  HSFPConstants.RequestType.MoveContent  &&  e.data[0].every((function(e) {

        return t._contents.some((function(t) {

            return e   == =  t
        }))
}))
}
}, {

key: "_applyMoveSpec",
value: function() {

    var e = [];
    this._contents.forEach((function(t) {

        e.push({

            x: t.x,
            y: t.y,
            z: t.z,
            rotation: t.rotation,
            host: t.getHost()
        })
}));
for (var t = 0; t < this._contents.length; t++) {

    var n = this._moveSpecs[t],
    a = this._contents[t];
    a.x = n.x, a.y = n.y, a.z = n.z, a.rotation = n.rotation, a.assignTo(n.host)
}
this._moveSpecs = e
}
}, {

key: "updateGeometry",
value: function() {

    this._contents.forEach((function(e) {

        HSApp.Util.Opening.isOpening(e)  &&  (e.dirtyGeometry(), e.hostFace  &&  e.hostFace.dirtyGeometry(), e.refreshFloorGeometry  &&  e.refreshFloorGeometry(), e.refreshBothWallFaceGeometry  &&  e.refreshBothWallFaceGeometry())
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "移动模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
