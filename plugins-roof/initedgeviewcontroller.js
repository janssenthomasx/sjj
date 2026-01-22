/**
 * Module: InitEdgeViewController
 * Original ID: 205287
 * Exports: InitEdgeViewController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InitEdgeViewController = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589),
s = n(518193),
l = n(709452),
u = a(n(624969)),
c = n(873185);
t.InitEdgeViewController = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._app = void 0, this._context = void 0, this._canvas3d = void 0, this._gizmos3d = [], this._signalHook = new i.HSCore.Util.SignalHook(this), this._app = s.HSApp.App.getApp(), this._canvas3d = this._app.getActive3DView(), this._signalHook.listen(this._canvas3d.context.signalCameraChanged, this._onCameraChanged)
    }), [{

        key: "refresh",
        value: function(e) {

            if (this._clear(), e) {

                var t = this._app.getActive3DView().displayList[e.id];
                (0, c.isFunction)(null  ==  t ? void 0 : t.getChoiceFaceName)  &&  t.getChoiceFaceName()  ||  this._init(e)
            }
    }
}, {

key: "_init",
value: function(e) {

    var t = this;
    if (this._context = this._canvas3d.context, e.parameters.roomLoop  &&  e.parameters.roofType   == =  l.ENParamRoofType.Pitched) {

        var n = .001 * (i.HSCore.Util.Roof.getRoofParamNodes(e).find((function(e) {

            return "offset"   == =  e.name
        })).value  ||  0),
    a = i.HSCore.Util.Layer.getAltitude(e.getUniqueParent()) + .001 * e.parameters.roomHeight,
    r = e.parameters.roomLoop.clone().scale(.001).getAllCurves();
    i.HSCore.Util.Roof.getInitialCurves(r).forEach((function(o) {

        var i = new u.default(t._context, t._canvas3d.displayLayers.gizmo, o, e, a, n, 1   == =  o.equals(r[0]));
        t._gizmos3d.push(i), t._canvas3d.gizmoManager.addGizmo(i)
    }))
}
}
}, {

key: "_clear",
value: function() {

    var e = this;
    this._gizmos3d.forEach((function(t) {

        t.cleanup(), e._canvas3d.gizmoManager.removeGizmo(t)
    })), this._gizmos3d = []
}
}, {

key: "_onCameraChanged",
value: function() {

    this._gizmos3d.forEach((function(e) {

        e.updateScale()
    }))
}
}])
}()
}
