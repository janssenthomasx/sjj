/**
 * Module: SvgContents
 * Original ID: 241721
 * Exports: SvgContents
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgContents = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = n(157475),
u = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.SvgContents = function(e) {

    function t(e, n) {

        var a,
        i = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
        return (0, o.default)(this, t),
        (a = p(this, t, [e, n])).isNoContents = void 0,
        a.sucessCount = void 0,
        a.errorCount = void 0,
        a.paddingSet = void 0,
        a.strokeStyle = void 0,
        a.virtualStyle = void 0,
        a._node = void 0,
        a.isNoContents = i,
        a.sucessCount = 0,
        a.errorCount = 0,
        a.paddingSet = new Set,
        a.strokeStyle = {

            fill: "#e7e7e7",
            stroke: "#333333",
            "stroke-width": 1,
            "fill-opacity": 1
        },
    a.virtualStyle = {

        fill: "#c5daeb",
        "fill-opacity": .01,
        stroke: "#4d9bd6",
        "stroke-width": .25,
        "stroke-opacity": .01
    },
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_isTargetContent",
        value: function(e) {

            return !!(e instanceof u.HSCore.Model.NCustomizedStructure  &&  e.isWallPart())  ||  !this.isNoContents  &&  (!!this.isItemValid(e)  &&  !(!e.contentType  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  ||  e instanceof u.HSCore.Model.Opening  ||  e instanceof u.HSCore.Model.CornerWindow  ||  e instanceof u.HSCore.Model.Door  ||  e instanceof u.HSCore.Model.Window  ||  e instanceof u.HSCore.Model.Opening  ||  e instanceof u.HSCore.Model.BayWindow  ||  e instanceof u.HSCore.Model.CornerFlatWindow  ||  e instanceof u.HSCore.Model.POrdinaryWindow  ||  e instanceof u.HSCore.Model.ParametricOpening))
        }
}, {

key: "getTargetContent",
value: function(e, t) {

    var n = this;
    e instanceof Array ? e.forEach((function(e) {

        n.getTargetContent(e, t)
    })) : e instanceof u.HSCore.Model.Group ? e.forEachMembers((function(e) {

    n.getTargetContent(e, t)
})) : e.instanceOf(HSConstants.ModelClass.NgContent)  &&  this._isTargetContent(e)  &&  t.push(e)
}
}, {

key: "initialized",
value: function() {

    var e = this,
    t = this._node = this._ctx.layers().contents,
    n = this.unitScale(),
    a = [],
    o = [],
    i = Object.values(this._app.floorplan.scene.activeLayer.contents),
    r = Object.values(this._app.floorplan.scene.activeLayer.structures);
    return this.getTargetContent([].concat(i, r), o), o.sort((function(e, t) {

        return e.z + e.ZSize - t.z - t.ZSize
    })).forEach((function(t) {

    a.push(e.getTopImageDataUrl(t).then((function(t) {

        e.paddingSet.delete(t.content.ID);
        var n = void 0;
        return "error"   == =  t.dataType ? (e.errorCount++, n = t.error) : (e.sucessCount++, n = "success"), d.Util.logger.debug("fetch status ".concat(n, " ID ").concat(t.content.ID, " data errorNum").concat(e.errorCount, " successNum").concat(++e.sucessCount, ", the padding ").concat(e.paddingSet.toJSON())), t
    })))
})), d.Util.logger.debug("fetch data start, total ".concat(a.length)), Promise.all(a).then((function(a) {

d.Util.logger.debug("fetch data end"), a.forEach((function(a) {

    var o = a.dataType,
    i = a.img;
    if (i) {

        var r = a.content;
        if ("svg"   == =  o) {

            var l = t.group().id(r.ID);
            l.svg(a.img);
            l.attr({

                preserveAspectRatio: "none"
            }), l.move(r.x * n, -r.y * n), l.transform({

            scale: .7352941176470589,
            relative: !0
        }), l.transform({

        rotation: r.rotation,
        relative: !0
    })
} else if ("path"   == =  o) {

var s = t.group().id(r.ID);
if (!i) return;
var c = i[0],
u = i[1];
c.forEach((function(t) {

    var n = e.buildSvgString(t, !0);
    s.path(n).attr(e.strokeStyle)
})), u.forEach((function(t) {

var n = e.buildSvgString(t, !0);
s.path(n).attr(e.virtualStyle)
})), s.attr({

preserveAspectRatio: "none"
}), s.move(r.x * n, -r.y * n), s.transform({

rotation: r.rotation,
relative: !0
})
} else if ("worldpath"   == =  o) {

var p = t.group().id(r.ID),
g = i[0],
f = i[1];
g.forEach((function(t) {

    var n = e.buildSvgString(t, !0);
    p.path(n).attr(e.strokeStyle)
})), f.forEach((function(t) {

var n = e.buildSvgString(t, !0);
p.path(n).attr(e.virtualStyle)
})), p.attr({

preserveAspectRatio: "none"
})
} else if ("PAssPath"   == =  o) {

var h = t.group().id(r.ID);
if (!i) return;
var m = i[0],
y = i[1];
m.forEach((function(t) {

    var n = e.buildSvgString(t, !0);
    h.path(n).attr(e.strokeStyle)
})), y.forEach((function(t) {

var n = e.buildSvgString(t, !0);
h.path(n).attr(e.virtualStyle)
})), h.attr({

preserveAspectRatio: "none"
}), h.move(r.x * n, -r.y * n)
} else if ("pathString"   == =  o) {

var _ = t.group().id(r.ID);
if (!i) return;
var v = i;
_.path(v).attr({

    stroke: "#333333",
    "stroke-width": 1
}), _.attr({

preserveAspectRatio: "none"
}), _.move(r.x * n, -r.y * n), _.transform({

rotation: r.rotation,
relative: !0
})
} else if ("png"   == =  o) {

if (!i) return;
var C = HSApp.View.SVG.Util.buildSVGContentBound(r, n),
b = HSApp.View.SVG.Util.buildSVGContentClipBound(r, n),
S = t.image(i, C.width, C.height).move(C.left, C.top);
S.attr({

    preserveAspectRatio: "none"
});
var w = HSApp.View.SVG.Util.ModelPointToCanvas(r, n),
I = 0   == =  r.flip ? 1 : -1,
M = (new SVG.Matrix).rotate(r.rotation, w.x, w.y).translate(2 * r.flip * w.x, 0).scale(I, 1, 0, 0);
S.attr({

    transform: M
}), b ? (S.attr({

"clip-rect": [C.left + b.offsetLeft, C.top, b.width, b.height]
}), S._clip.removeAttribute("transform")) : S.attr("clip-path", null)
} else d.Util.logger.debug("draw data type error contentID".concat(r.ID, " error:").concat(a.error, " "))
}
})), d.Util.logger.debug("draw data end")
}))
}
}, {

key: "getTopImageDataUrl",
value: function(e) {

    var t = this;
    return new Promise((function(n, a) {

        if (t.paddingSet.add(e.ID), d.Util.logger.debug("fetch ".concat(e.ID, " data start")), e instanceof u.HSCore.Model.PAssembly  ||  e instanceof u.HSCore.Model.PAssembly) n({

            dataType: "PAssPath",
            img: t.getPAssemblyElementView(e),
            content: e
        });
    else if (e instanceof u.HSCore.Model.CustomizedModel) n({

        dataType: "path",
        img: t.getDIYData(e),
        content: e
    });
else if (e instanceof u.HSCore.Model.NCustomizedStructure) n({

    dataType: "worldpath",
    img: t.getStructureData(e),
    content: e
});
else {

    e.topView  ||  n({

        dataType: "error",
        error: "content.topView is not defined",
        content: e
    });
var o, i = (e.metadata.model  &&  e.metadata.model.topviewcolorUrl  ||  e.topView.replace("Top", "Top_color")) + "?x-oss-process=style/iso-normal";
if (u.HSCore.IsNodeVersion) fetch(i).then((function(e) {

    return o = e, e.buffer()
})).then((function(t) {

var a = "data:" + (o.headers.get("content-type")  ||  "image/png") + ";
base64, " + t.toString("base64");
n({

    dataType: "png",
    img: a,
    content: e
})
})).catch((function(t) {

n({

    dataType: "error",
    error: t,
    content: e
})
}));
else fetch(i).then((function(e) {

    return e.blob()
})).then((function(t) {

var a = new FileReader;
a.onloadend = function(t) {

    n({

        dataType: "png",
        img: a.result,
        content: e
    })
}, a.readAsDataURL(t)
})).catch((function(t) {

n({

    dataType: "error",
    error: t,
    content: e
})
}))
}
}))
}
}, {

key: "buildSvgString",
value: function(e, t) {

    for (var n = "", a = 0, o = e.length; a < o; ++a) {

        var i = {

            x: e[a].x  ||  e[a].X,
            y: e[a].y  ||  e[a].Y
        };
    assert(!isNaN(i.x)  &&  !isNaN(i.y)), n  +=  (0   == =  a ? "M" : "L") + (100 * i.x).toFixed(2) + ", " + (100 * -i.y).toFixed(2)
}
return t  &&  (n  +=  "Z "), n
}
}, {

key: "getPAssemblyElementView",
value: function(e) {

    var t = [];
    return [HSApp.Util.Content.getPAssemblyElementPaths(e, t), t]
}
}, {

key: "getDIYData",
value: function(e) {

    var t = e.getTopProjection(!1);
    if (t) {

        var n = [];
        return t ? (t.forEach((function(e) {

            n = n.concat(e.paths[0].paths)
        }), this), [n, []]) : void 0
}
}
}, {

key: "getStructureData",
value: function(e) {

    var t = e.profile;
    if (t) {

        if (e instanceof u.HSCore.Model.NCustomizedFlue  ||  e instanceof u.HSCore.Model.NCustomizedRiser) {

            var n = new HSMath.Loop(t),
            a = HSMath.Matrix3.makeScale(new HSMath.Vector2(e.middle), .7),
            o = n.transformed(a);
            return [
                [n.toPath(), o.toPath()],
                []
            ]
    }
return [
    [e.geometry],
    []
]
}
}
}, {

key: "build",
value: function() {
}
}])
}(c.SvgBase)
}
