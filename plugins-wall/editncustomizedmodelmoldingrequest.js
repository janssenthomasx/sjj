/**
 * Module: EditNCustomizedModelMoldingRequest
 * Original ID: 905984
 * Exports: EditNCustomizedModelMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditNCustomizedModelMoldingRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function f(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.EditNCustomizedModelMoldingRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t))._molding = e,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            switch (e) {

                case "onParametersChange":
                case "onParametersChangeEnd":
                this.changeProfileData(n);
                break;
                case "onPositionChange":
                case "onPositionChangeEnd":
                this.onChangePosition(n);
                break;
                case "onAlignDataChange":
                this.onAlignDataChange(n);
                break;
                case "onPositionReset":
                this.onPositionReset(n);
                break;
                case "onChangeColorMode":
                this.onChangeColorMode(n);
                break;
                case "onChangeBlendColor":
                this.onChangeBlendColor(n);
                break;
                case "onScaleChange":
                case "onScaleChangeEnd":
                case "onScaleReset":
                this.onScaleChange(n);
                break;
                case "onPictureChange":
                this.onPictureChange(n);
                break;
                case "onPictureFlipChange":
                this.onPictureFlipChange(n);
                break;
                case "applyAllMoldings":
                this.applyAllMoldings(n)
            }
        return f(t, "onReceive", this, 3)([e, n])
    }
}, {

key: "onCommit",
value: function() {

    f(t, "onCommit", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "changeProfileData",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i = t.value;
                if (!i.parameters) return;
                var a = _.cloneDeep(i.parameters);
                Object.assign(a, e), i.parameters = a, i.dirtyGeometry()
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onChangePosition",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (e.rotation ? o.rotation = e.rotation : e.offsetX ? o.offsetX = e.offsetX : e.offsetY  &&  (o.offsetY = e.offsetY), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onAlignDataChange",
value: function(e) {

    if (e  &&  e.alignType) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                if (o) {

                    var r = HSApp.App.getApp().getActive3DView().displayList[a.id];
                    if (!r) return;
                    var l = r.allMeshes[0],
                    s = HSApp.View.T3d.Util.getMeshGeometryBoundingBox(l),
                    c = 0,
                    p = 0;
                    if (u.HSCore.Util.Math.nearlyEquals(s.max.x, s.min.x) ? (c = Math.abs(s.max.y - s.min.y), p = Math.abs(s.max.z - s.min.z)) : u.HSCore.Util.Math.nearlyEquals(s.max.y, s.min.y) ? (c = Math.abs(s.max.x - s.min.x), p = Math.abs(s.max.z - s.min.z)) : u.HSCore.Util.Math.nearlyEquals(s.max.z, s.min.z)  &&  (c = Math.abs(s.max.x - s.min.x), p = Math.abs(s.max.y - s.min.y)), !(c  <=  0  ||  p  <=  0))
                    if (o.isCustomized) {

                        switch (e.alignType) {

                            case u.HSConstants.Position.TopLeft:
                            o.tileSize_y  &&  (o.offsetY = 1 - 100 * (p - o.tileSize_y) / 2 / p / 100), o.tileSize_x  &&  (o.offsetX = 100 * (c - o.tileSize_x) / 2 / c / 100);
                            break;
                            case u.HSConstants.Position.TopRight:
                            o.tileSize_y  &&  (o.offsetY = 1 - 100 * (p - o.tileSize_y) / 2 / p / 100), o.tileSize_x  &&  (o.offsetX = 1 - 100 * (c - o.tileSize_x) / 2 / c / 100);
                            break;
                            case u.HSConstants.Position.BottomLeft:
                            o.tileSize_y  &&  (o.offsetY = 100 * (p - o.tileSize_y) / 2 / p / 100), o.tileSize_x  &&  (o.offsetX = 100 * (c - o.tileSize_x) / 2 / c / 100);
                            break;
                            case u.HSConstants.Position.BottomRight:
                            o.tileSize_y  &&  (o.offsetY = 100 * (p - o.tileSize_y) / 2 / p / 100), o.tileSize_x  &&  (o.offsetX = 1 - 100 * (c - o.tileSize_x) / 2 / c / 100);
                            break;
                            case u.HSConstants.Position.TopCenter:
                            o.tileSize_y  &&  (o.offsetY = 1 - 100 * (p - o.tileSize_y) / 2 / p / 100), o.offsetX = 0;
                            break;
                            case u.HSConstants.Position.BottomCenter:
                            o.tileSize_y  &&  (o.offsetY = 100 * (p - o.tileSize_y) / 2 / p / 100), o.offsetX = 0;
                            break;
                            case u.HSConstants.Position.LeftMiddle:
                            o.tileSize_x  &&  (o.offsetX = 100 * (c - o.tileSize_x) / 2 / c / 100), o.offsetY = 0;
                            break;
                            case u.HSConstants.Position.RightMiddle:
                            o.tileSize_x  &&  (o.offsetX = 1 - 100 * (c - o.tileSize_x) / 2 / c / 100), o.offsetY = 0;
                            break;
                            case u.HSConstants.Position.CenterMiddle:
                            o.offsetX = 0, o.offsetY = 0
                        }
                    a.materialData = o, a.dirtyGeometry()
                } else o = Object.assign(o, u.HSCore.Material.Util.quickAlignMaterialForDiy(o, {

                min: {

                    x: 0,
                    y: 0
                },
            max: {

                x: c,
                y: p
            }
    }, e.alignType)), a.materialData = o, a.dirtyGeometry()
}
}
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onPositionReset",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (o.rotation = e.rotation, o.offsetX = e.offsetX, o.offsetY = e.offsetY, a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onChangeColorMode",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (e.colorMode  &&  (o.colorMode = e.colorMode), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onChangeBlendColor",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (e.colorMode  &&  (o.colorMode = e.colorMode), e.blendColor  &&  (o.blendColor = e.blendColor), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onScaleChange",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (e.scaleParams.tileSize_x  &&  (o.tileSize_x = e.scaleParams.tileSize_x), e.scaleParams.tileSize_y  &&  (o.tileSize_y = e.scaleParams.tileSize_y), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onPictureChange",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (e.pictureParams.tileSize_x  &&  (o.tileSize_x = e.pictureParams.tileSize_x), e.pictureParams.tileSize_y  &&  (o.tileSize_y = e.pictureParams.tileSize_y), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "onPictureFlipChange",
value: function(e) {

    if (e) {

        var t, n = d(this._molding);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i, a = t.value,
                o = null   == =  (i = a.getMaterialData())  ||  void 0   == =  i ? void 0 : i.clone();
                o  &&  (void 0  ! ==   e.flipX ? o.flipX = e.flipX : void 0  ! ==   e.flipY  &&  (o.flipY = e.flipY), a.materialData = o, a.dirtyGeometry())
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "applyAllMoldings",
value: function(e) {

    var t;
    if (e  &&  e.allMoldings) {

        var n, i = null   == =  (t = this._molding[0].getMaterialData())  ||  void 0   == =  t ? void 0 : t.clone(),
        a = d(e.allMoldings);
        try {

            for (a.s(); !(n = a.n()).done;) {

                var o = n.value;
                o.materialData = i, o.dirtyGeometry()
            }
    } catch (e) {

    a.e(e)
} finally {

a.f()
}
}
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
