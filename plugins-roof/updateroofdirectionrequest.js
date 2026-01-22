/**
 * Module: UpdateRoofDirectionRequest
 * Original ID: 100192
 * Exports: UpdateRoofDirectionRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UpdateRoofDirectionRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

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

function f(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.UpdateRoofDirectionRequest = function(e) {

    function t(e, n) {

        var a,
        o;
        return (0, r.default)(this, t),
        (o = d(this, t))._oldLoop = void 0,
        o._curve = void 0,
        o._roof = void 0,
        o._curve = n,
        o._roof = e,
        o._oldLoop = null   == =  (a = e.parameters.roomLoop)  ||  void 0   == =  a ? void 0 : a.getAllCurves(),
        o
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_refreshBuilder",
        value: function() {

            var e = this._roof.getUniqueParent();
            e instanceof c.HSCore.Model.Layer  &&  e.roomBuilder.build()
        }
}, {

key: "_applyNewLoop",
value: function() {

    var e = this;
    if (this._oldLoop) {

        var t = this._oldLoop.concat(),
        n = t.findIndex((function(t) {

            return t.equals(e._curve)
        }));
    if (n > 0) t.splice(n, t.length - n).reverse().forEach((function(e) {

        return t.unshift(e)
    }));
this._roof.updateDirection(t, 0), this._refreshBuilder()
}
}
}, {

key: "onCommit",
value: function() {

    return this._roof.openings.forEach((function(e) {

        c.HSCore.Util.Content.removeContent(e)
    })), this._roof.parametricOpenings.forEach((function(e) {

    c.HSCore.Util.Content.removeCustomizedModel(e)
})), this._applyNewLoop(), f(t, "onCommit", this, 3)([]), this._roof
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([]), this._oldLoop  &&  (this._roof.updateDirection(this._oldLoop, 0), this._roof.dirtyClipGeometry(), this._roof.dirtyFaceMaterials(), this._refreshBuilder())
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]), this._applyNewLoop(), this._roof.dirtyClipGeometry(), this._roof.dirtyFaceMaterials()
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
