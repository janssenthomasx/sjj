/**
 * Module: MoveCustomizedPMInstanceRequest
 * Original ID: 239888
 * Exports: MoveCustomizedPMInstanceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveCustomizedPMInstanceRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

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
t.MoveCustomizedPMInstanceRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._entity = void 0,
        i._targetX = void 0,
        i._targetY = void 0,
        i._targetZ = void 0,
        i._entity = e,
        i._targetX = a.x,
        i._targetY = a.y,
        i._targetZ = a.z,
        i._beforeX = n.x,
        i._beforeY = n.y,
        i._beforeZ = n.z,
        i._previous = n,
        i._next = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            void 0  ! ==   this._targetX  &&  (this._entity.x = this._targetX), void 0  ! ==   this._targetY  &&  (this._entity.y = this._targetY), void 0  ! ==   this._targetZ  &&  (this._entity.z = this._targetZ), this._afterX = this._entity.x, this._afterY = this._entity.y, this._afterZ = this._entity.z
        }
}, {

key: "_moveContent",
value: function() {

    this._next  &&  this._entity  &&  (void 0  ! ==   this._next.x  &&  this._entity.x  ! ==   this._next.x  &&  (this._entity.x = this._next.x), void 0  ! ==   this._next.y  &&  this._entity.y  ! ==   this._next.y  &&  (this._entity.y = this._next.y), void 0  ! ==   this._next.z  &&  this._entity.z  ! ==   this._next.z  &&  (this._entity.z = this._next.z), void 0  ! ==   this._next.rotation  &&  this._entity.rotation  ! ==   this._next.rotation  &&  (this._entity.rotation = this._next.rotation), void 0  ! ==   this._next.XRotation  &&  this._entity.XRotation  ! ==   this._next.XRotation  &&  (this._entity.XRotation = this._next.XRotation), void 0  ! ==   this._next.YRotation  &&  this._entity.YRotation  ! ==   this._next.YRotation  &&  (this._entity.YRotation = this._next.YRotation))
}
}, {

key: "_saveRestoreData",
value: function() {

    this._previous = {

        x: this._entity.x,
        y: this._entity.y,
        z: this._entity.z,
        rotation: this._entity.rotation,
        XRotation: this._entity.XRotation,
        YRotation: this._entity.YRotation
    }
}
}, {

key: "_onUndoRedo",
value: function() {

    this._next = this._previous, this._saveRestoreData(), this._moveContent()
}
}, {

key: "onUndo",
value: function() {

    this._onUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._onUndoRedo()
}
}])
}(c.HSCore.Transaction.Request)
}
