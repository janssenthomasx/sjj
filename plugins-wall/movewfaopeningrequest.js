/**
 * Module: MoveWFAOpeningRequest
 * Original ID: 705768
 * Exports: MoveWFAOpeningRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveWFAOpeningRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(815362),
p = n(635589),
g = n(518193),
h = n(169399);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.MoveWFAOpeningRequest = function(e) {

    function t(e, n) {

        var i;
        if ((0, o.default)(this, t), (i = f(this, t, [e]))._moveDir = void 0, i._wallFace = void 0, i._wallFace = n, n) {

            var a = n.getMaster();
            a instanceof p.HSCore.Model.Wall  &&  (i._moveDir = new d.Vector2(a.direction).normalize())
        }
    return i
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            var i, o, r, l, u, h = this;
            if (!n.position) return !0;
            if (e   == =  HSDevice.MouseEvents.DragStart) return this._mouseStart = this.getMousePos(n), !0;
            if (e   == =  HSDevice.MouseEvents.Move  ||  e   == =  HSDevice.MouseEvents.DragMove) {

                this.restoreScale();
                var f, m, v = this.getMousePos(n);
                if (this._followMouse) f = v.x, m = v.y;
                else {

                    var y = new d.Vector2(v.x - this._mouseStart.x, v.y - this._mouseStart.y);
                    this._moveDir  &&  (y = this._moveDir.multiplied(y.dot(this._moveDir))), f = this._openingStart.x + y.x, m = this._openingStart.y + y.y
                }
            if (this._opening instanceof p.HSCore.Model.DOpening ? (this._opening.__x = f, this._opening.__y = m, this._opening.dirtyPosition()) : (this._opening.x = f, this._opening.y = m), this.snapHelper instanceof p.HSCore.Util.OpeningSnapHelper  &&  (this._wallFace  &&  !n.pickResults.some((function(e) {

                return e.viewObject.entity   == =  h._wallFace
            }))  ||  this.snapHelper.snapToWall()), this._opening instanceof p.HSCore.Model.Opening  &&  p.HSCore.Util.Opening.resizeContent(this._opening), !this._preStatus  ||  this._opening.host  &&  this._opening.host.id   == =  this._preStatus.hostId  ||  (this._preStatus.opening.forEach((function(e) {

            e.viewObject.signalValidityChanged.dispatch(e.isInvalid)
        })), this._preStatus = void 0), (null  ==  n  ||  !n.ignoreValidate)  &&  this._opening.host) {

        var A = g.HSApp.App.getApp().getActive2DView();
        if (!this._preStatus  &&  A instanceof g.HSApp.View.Base.CanvasBase) {

            var C = p.HSCore.Util.Layer.getEntityLayer(this._opening);
            if (C) {

                var S = C.openings,
                w = C.parametricOpenings;
                this._preStatus = {

                    hostId: this._opening.host.id,
                    opening: [].concat((0, a.default)(Object.values(S)), (0, a.default)(Object.values(w))).filter((function(e) {

                        return e.host   == =  h._opening.host  &&  e  ! ==   h._opening
                    })).map((function(e) {

                    return {

                        viewObject: e,
                        isInvalid: A.displayList[e.id].isInValid
                    }
            }))
    }
}
}
return this._validate(), !0
}
}
return (i = t, o = "onReceive", r = this, l = 3, u = (0, c.default)((0, s.default)(1 & l ? i.prototype : i), o, r), 2 & l  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(r, e)
} : u)([e, n])
}
}])
}(h.MoveOpeningRequest)
}
