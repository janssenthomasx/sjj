/**
 * Module: WFABgFace
 * Original ID: 74256
 * Exports: WFABgFace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFABgFace = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(918038),
l = n(518193),
s = n(367441);
t.WFABgFace = function() {

    return (0, o.default)((function e(t) {

        (0, a.default)(this, e), this._layer = t, this._app = void 0, this._canvas3d = void 0, this._faceGizmo = void 0, this._app = l.HSApp.App.getApp(), this._canvas3d = this._app.getActive3DView()
    }), [{

        key: "init",
        value: function(e, t, n, i) {

            var a = this._canvas3d.getDisplayObjectByID(this._layer.id);
            this._faceGizmo = new r.FaceGizmo, this._faceGizmo.width = e, this._faceGizmo.height = t, this._faceGizmo.position = new s.Vector3(n.x, n.z, -n.y);
            var o = new s.Vector3(0, 0, 1),
            l = new s.Vector3(i.x, i.z, -i.y),
            c = s.Vector3.Cross(o, l).normalize(),
            u = s.Vector3.GetAngleBetweenVectors(o, l, c);
            this._faceGizmo.rotation = s.Quaternion.RotationAxis(c, u), this._faceGizmo.color = 15263976, this._faceGizmo.initialize(), this._faceGizmo.node.getComponentsInChildren(T3D.MeshComponent).forEach((function(e) {

                e.getMaterial().setRenderGroupId(0)
            })), this._faceGizmo.show(), a.groups.face.addChild(this._faceGizmo.node)
    }
}, {

key: "destroy",
value: function() {

    var e = this._canvas3d.getDisplayObjectByID(this._layer.id);
    this._faceGizmo.hide(), this._faceGizmo.node.clear(), this._faceGizmo.onCleanup(), e.groups.face.removeChild(this._faceGizmo), this._faceGizmo = void 0
}
}])
}()
}
