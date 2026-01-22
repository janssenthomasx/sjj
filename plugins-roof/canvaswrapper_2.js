/**
 * Module: CanvasWrapper
 * Original ID: 18253
 * Exports: CanvasWrapper
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CanvasWrapper = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(518193),
s = n(635589);
t.CanvasWrapper = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._aux2DCanvas = void 0, this._aux2DContainer = void 0, this._resizeObserver = void 0, this._rootLayer = void 0, this._outdoorLayer = void 0, this._aux2DContainer = t;
        var n = i.HSApp.App.getApp().floorplan.scene;
        this._rootLayer = n.rootLayer, this._outdoorLayer = n.outdoorLayer
    }), [{

        key: "_isInheritedFromLayer",
        value: function(e, t) {

            var n = e.getParentsInPath();
            return t  &&  n.includes(t)
        }
}, {

key: "aux2DCanvas",
get: function() {

    return this._aux2DCanvas
}
}, {

key: "createAux2D",
value: function() {

    var e = this;
    if (this._aux2DContainer  &&  !this._aux2DCanvas) {

        this._aux2DCanvas = new i.HSApp.View.SVG.AuxCanvas(this._aux2DContainer);
        var t = function(t) {

            return !!e._isInheritedFromLayer(t, e._rootLayer)  ||  !!e._isInheritedFromLayer(t, e._outdoorLayer)
        },
    n = {

        canCreateEntity: function(n) {

            if (n instanceof s.HSCore.Model.Camera  ||  n instanceof s.HSCore.Model.Layer) return !0;
            if (n instanceof s.HSCore.Model.Wall) return t(n);
            if (n instanceof s.HSCore.Model.Slab  ||  n instanceof s.HSCore.Model.Face) {

                if (e._isInheritedFromLayer(n, e._rootLayer)) return !0
            } else if (n instanceof s.HSCore.Model.NCustomizedStructure  ||  n instanceof s.HSCore.Model.NCustomizedParametricRoof  ||  n instanceof s.HSCore.Model.Opening  ||  n instanceof s.HSCore.Model.ParametricOpening) {

            if (e._isInheritedFromLayer(n, e._rootLayer)) return !0;
            if (e._isInheritedFromLayer(n, e._outdoorLayer)) return !0
        }
    return !1
},
overrideViewSettings: {

    face: {

        useMixpaint: !1,
        style: {

            getStyle: function(e, t) {

                return {

                    fill: "#EAEBEF",
                    opacity: .8
                }
        }
}
},
layer: {

    canDraw: function(t) {

        return t   == =  e._rootLayer  ||  t   == =  e._outdoorLayer
    }
},
wall: {

    canDraw: t
}
}
};
this._aux2DCanvas.setupCanvas(n), this._aux2DCanvas.activate(), this._aux2DCanvas.show(), this._listenResizeObserver()
}
}
}, {

key: "_listenResizeObserver",
value: function() {

    var e = this;
    this._resizeObserver = new ResizeObserver((function(t) {

        e.resizeAux2D()
    })), this._resizeObserver.observe(this._aux2DContainer)
}
}, {

key: "destroyAux2D",
value: function() {

    var e, t;
    null   == =  (e = this._resizeObserver)  ||  void 0   == =  e  ||  e.disconnect(), this._resizeObserver = void 0, null   == =  (t = this._aux2DCanvas)  ||  void 0   == =  t  ||  t.clear(), this._aux2DCanvas = void 0, this._aux2DContainer = void 0
}
}, {

key: "resizeAux2D",
value: function() {

    this._aux2DCanvas  &&  (this._aux2DCanvas.onResized(), this._aux2DCanvas.fit())
}
}])
}()
}
