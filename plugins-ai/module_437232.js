/**
 * Module: module_437232
 * Original ID: 437232
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294)),
p = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function f(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = d(this, t))._content = e,
        a._show = n,
        a._dirtyFloors = new Set,
        a._dirtyFloors = new Set,
        a
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "show",
        get: function() {

            return this._show
        }
}, {

key: "onCommit",
value: function() {

    if (this._content.isFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)  ! ==   this._show) {

        var e = this._content;
        if (this._show) e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden);
        else if (e.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden), !e.group) HSApp.Selection.Manager.unselect(e);
        this._onFlagChanged(), f(t, "onCommit", this, 3)([])
    }
}
}, {

key: "_onFlagChanged",
value: function() {

    var e = this,
    t = this._content;
    if (t instanceof p.HSCore.Model.Wall) {

        var n = t.getUniqueParent();
        if (!(n instanceof p.HSCore.Model.Layer)) return;
        p.HSCore.Util.TgWall.updateWallsFaceState(n, [t])
    } else if (t instanceof p.HSCore.Model.Opening  ||  t instanceof p.HSCore.Model.ParametricOpening) t.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden) ? t.faceList.forEach((function(e) {

    return e.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden)
})) : t.faceList.forEach((function(e) {

return e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)
})), (t instanceof p.HSCore.Model.Opening  ||  t instanceof p.HSCore.Model.ParametricDoor)  &&  t.getRefreshFloors().forEach((function(t) {

return e._dirtyFloors.add(t)
}));
else if (t instanceof p.HSCore.Model.NCustomizedStructure  &&  !t.isWallPart()) {

    [].concat((0, o.default)(t.faceList), (0, o.default)(t.auxFaceList)).forEach((function(e) {

        e.getMaster()   == =  t  &&  (t.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden) ? e.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden) : e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden))
    }))
} else t instanceof p.HSCore.Model.NCustomizedParametricModel  &&  (t.isFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)  &&  t.dirtyChildModels(), t instanceof p.HSCore.Model.NCustomizedParametricRoof  &&  (t.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden) ? (t.openings.forEach((function(e) {

return e.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden)
})), t.parametricOpenings.forEach((function(e) {

return e.setFlagOn(p.HSCore.Model.EntityFlagEnum.hidden)
}))) : (t.openings.forEach((function(e) {

return e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)
})), t.parametricOpenings.forEach((function(e) {

return e.setFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)
}))), t.dirtyClipGeometry(), t.dirtyFaceMaterials()));
this._dirtyFloors.forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([]), this._onFlagChanged(), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]), this._onFlagChanged(), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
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

    return "显示隐藏物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
