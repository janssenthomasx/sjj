/**
 * Module: module_998515
 * Original ID: 998515
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(377347),
d = n(333824);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.default = function(e) {

    function t(e, n, a, o, i, s, l, u) {

        var c;
        return (0, r.default)(this, t),
        (c = p(this, t))._meta = void 0,
        c._metaInfo = void 0,
        c._host = void 0,
        c._position = void 0,
        c._rotation = void 0,
        c._scale = void 0,
        c._spec = void 0,
        c.result = void 0,
        c._meta = e,
        c._metaInfo = u.depMates,
        c._host = i,
        c._position = n,
        c._rotation = a,
        c._scale = o,
        c
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._meta.clone();
            e.userFreeData  &&  delete e.userFreeData.models;
            var n, a = HSApp.App.getApp().floorplan;
            (n = c.HSCore.Util.Content.isParametricDoor(this._meta) ? c.HSCore.Model.ParametricDoor.create(this._meta) : c.HSCore.Model.ParametricOpening.create(this._meta)).buildOpening(e, this._metaInfo);
            var r = a.scene.activeLayer;
            this._position  &&  (n.x = this._position.x, n.y = this._position.y), n.z = d.OpeningUtil.getDefaultHeight(n), void 0  ! ==   this._rotation  &&  (n.rotate = this._rotation);
            var o = c.HSCore.Util.Content.getParametricOpeningSpec(n);
            return o.host = this._host, o.parent = r, this._spec = o, c.HSCore.Util.Content.addParametricOpening(this._spec), this.result = n, g(t, "onCommit", this, 3)([]), n
        }
}, {

key: "onUndo",
value: function() {

    c.HSCore.Util.Content.removeParametricOpening(this._spec.parametricOpening), g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), c.HSCore.Util.Content.addParametricOpening(this._spec)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
