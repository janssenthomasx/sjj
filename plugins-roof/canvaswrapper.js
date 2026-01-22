/**
 * Module: CanvasWrapper
 * Original ID: 592687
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

    return (0, o.default)((function e(t, n) {

        (0, r.default)(this, e), this._aux2DCanvas = void 0, this._aux2DContainer = void 0, this._resizeObserver = void 0, this._layer = void 0, this._belowLayers = void 0, this._aux2DContainer = t, this.updatelayer(n)
    }), [{

        key: "updatelayer",
        value: function(e) {

            this._layer = e, this._belowLayers = this._getBelowLayersInOrder(this._layer, 2)
        }
}, {

key: "_getBelowLayersInOrder",
value: function(e, t) {

    var n = e.getUniqueParent().getActualLayersOnGround(),
    a = n.indexOf(e);
    if (a > -1) {

        var r = a - t;
        return r < 0  &&  (r = 0), n.slice(r, a)
    }
}
}, {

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

            var n;
            return !!e._isInheritedFromLayer(t, e._layer)  ||  (null   == =  (n = e._belowLayers)  ||  void 0   == =  n ? void 0 : n.some((function(n) {

                return e._isInheritedFromLayer(t, n)
            })))
    },
n = {

    canCreateEntity: function(n) {

        return n instanceof s.HSCore.Model.Camera  ||  n instanceof s.HSCore.Model.Layer  ||  (n instanceof s.HSCore.Model.Wall ? t(n) : (n instanceof s.HSCore.Model.Slab  ||  n instanceof s.HSCore.Model.Face  ||  n instanceof s.HSCore.Model.NCustomizedStructure  ||  n instanceof s.HSCore.Model.NCustomizedParametricRoof  ||  n instanceof s.HSCore.Model.Opening  ||  n instanceof s.HSCore.Model.ParametricOpening)  &&  e._isInheritedFromLayer(n, e._layer))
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

        var n;
        return t   == =  e._layer  ||  (null   == =  (n = e._belowLayers)  ||  void 0   == =  n ? void 0 : n.includes(t))
    }
},
wall: {

    canDraw: t,
    style: {

        getStyle: function(t) {

            var n, a, r, o, i = void 0;
            t.wallType   == =  s.HSCore.Model.WallTypeEnum.generic  &&  (t.isLoadBearing ? e._isInheritedFromLayer(t, e._layer) ? i = {

                fill: "#838486",
                stroke: "#838486"
            } : e._isInheritedFromLayer(t, null   == =  (n = e._belowLayers)  ||  void 0   == =  n ? void 0 : n[1]) ? i = {

            fill: "#AAACAF",
            stroke: "#AAACAF"
        } : e._isInheritedFromLayer(t, null   == =  (a = e._belowLayers)  ||  void 0   == =  a ? void 0 : a[0])  &&  (i = {

        fill: "#D3D5D9",
        stroke: "#ABACB2"
    }) : e._isInheritedFromLayer(t, e._layer) ? i = {

    fill: "#D4D5DA",
    stroke: "#818288"
} : e._isInheritedFromLayer(t, null   == =  (r = e._belowLayers)  ||  void 0   == =  r ? void 0 : r[1]) ? i = {

fill: "#DDDEE3",
stroke: "#ABACB2"
} : e._isInheritedFromLayer(t, null   == =  (o = e._belowLayers)  ||  void 0   == =  o ? void 0 : o[0])  &&  (i = {

fill: "#E4E6EC",
stroke: "#BFC1C6"
}));
return i
}
}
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
