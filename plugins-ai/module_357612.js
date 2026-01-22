/**
 * Module: module_357612
 * Original ID: 357612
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
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function d(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = u(this, t))._meta = e,
        l._host = r,
        l._position = n,
        l
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._meta.clone(),
            t = e.userFreeData.models;
            delete e.userFreeData.models;
            var n = HSApp.App.getApp().floorplan,
            a = HSCore.Model.BayWindow.create(e),
            o = n.scene.activeLayer;
            this._position  &&  (a.x = this._position.x, a.y = this._position.y);
            var i = HSCore.Util.Content.getBayWindowSpec(a);
            i.host = this._host, i.parent = o;
            var r = a.createChildModels(t);
            return i.models = i.models.concat(r), this._spec = i, HSCore.Util.Content.addBayWindow(this._spec), a.buildPartsInfo(t), a
        }
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Content.removeBayWindow(this._spec.bayWindow), d(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    d(t, "onRedo", this, 3)([]), HSCore.Util.Content.addBayWindow(this._spec)
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
