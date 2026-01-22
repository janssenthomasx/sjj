/**
 * Module: ViewController
 * Original ID: 730940
 * Exports: ViewController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ViewController = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(518193),
s = a(n(864193));
t.ViewController = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._app = void 0, this._context = void 0, this._canvas3d = void 0, this._gizmos3d = [], this._app = i.HSApp.App.getApp(), this._canvas3d = this._app.getActive3DView()
    }), [{

        key: "createGizmo",
        value: function(e) {

            var t = this;
            this._context = this._canvas3d.context, e.forEach((function(e) {

                var n = new s.default(t._context, t._canvas3d.displayLayers.gizmo, e);
                t._gizmos3d.push(n), t._canvas3d.gizmoManager.addGizmo(n)
            }))
    }
}, {

key: "hideGizmo",
value: function() {

    this._gizmos3d.forEach((function(e) {

        e.hide()
    }))
}
}, {

key: "showGizmo",
value: function() {

    this._gizmos3d.forEach((function(e) {

        e.show()
    }))
}
}, {

key: "deactiveGizmo",
value: function() {

    var e = this;
    this._gizmos3d.forEach((function(t) {

        t.cleanup(), e._canvas3d.gizmoManager.removeGizmo(t)
    })), this._gizmos3d = []
}
}, {

key: "updateGizmoByRoof",
value: function(e) {

    var t = this,
    n = e.parameters.roomLoop;
    if (this.showGizmo(), n) {

        var a = n.clone().scale(.001).getAllCurves(),
        r = e.getUniqueParent();
        if (r)
        for (var o = function() {

            var e = t._gizmos3d[i];
            if (e.getLevelLayer()   == =  r) {

                var n = e.getLoopInfo().loop.loop.getAllCurves();
                if (a.length   == =  n.length  &&  a.some((function(e) {

                    return n.some((function(t) {

                        return e.equals(t)
                    }))
            }))) return e.hide(), 1
    }
}, i = 0; i < this._gizmos3d.length  &&  !o(); i++);
}
}
}])
}()
}
