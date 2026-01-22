/**
 * Module: InputViewController
 * Original ID: 81744
 * Exports: InputViewController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InputViewController = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589),
s = n(518193),
l = n(873185),
u = a(n(393724)),
c = n(709452);
t.InputViewController = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._app = void 0, this._context = void 0, this._canvas3d = void 0, this._gizmos3d = [], this._signalHook = new i.HSCore.Util.SignalHook(this), this._app = s.HSApp.App.getApp(), this._canvas3d = this._app.getActive3DView(), this._signalHook.listen(this._canvas3d.context.signalCameraChanged, this._onCameraChanged)
    }), [{

        key: "refresh",
        value: function(e) {

            if (this._clear(), e) {

                var t = this._app.getActive3DView().displayList[e.id];
                (0, l.isFunction)(null  ==  t ? void 0 : t.getChoiceFaceName)  &&  t.getChoiceFaceName()  ||  this._init(e)
            }
    }
}, {

key: "_init",
value: function(e) {

    var t = this;
    if (this._context = this._canvas3d.context, e.parameters.roomLoop  &&  (e.parameters.roofType   == =  c.ENParamRoofType.SaltBox  ||  e.parameters.roofType   == =  c.ENParamRoofType.BoxGable)) {

        var n = [],
        a = ["angleA", "angleB"];
        i.HSCore.Util.Roof.getRoofParamNodes(e).forEach((function(e) {

            a.find((function(t) {

                return e.name   == =  t
            }))  &&  n.push({

            name: e.name,
            value: e.value,
            min: e.minMax ? e.minMax[0] : 1,
            max: e.minMax ? e.minMax[1] : 89
        })
})), n.forEach((function(n) {

var a = new u.default(t._context, {

    roof: e,
    name: n.name,
    value: n.value,
    min: n.min,
    max: n.max
});
a.show(), t._gizmos3d.push(a)
}))
}
}
}, {

key: "_clear",
value: function() {

    this._gizmos3d.forEach((function(e) {

        e.cleanup()
    })), this._gizmos3d = []
}
}, {

key: "_onCameraChanged",
value: function() {

    this._gizmos3d.forEach((function(e) {

        e.updatePosition()
    }))
}
}])
}()
}
