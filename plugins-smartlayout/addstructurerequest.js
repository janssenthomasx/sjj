/**
 * Module: AddStructureRequest
 * Original ID: 955741
 * Exports: AddStructureRequest, XScale, YScale, ZScale, ZRotation, XRotation, YRotation
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddStructureRequest = void 0;
var a = o(n(416996)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = n(635589);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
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
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
}(t.AddStructureRequest = function(e) {

function t(e, n, o, a, r, l, s, c, u) {

    var p;
    (0, i.default)(this, t), (p = m(this, t)).meta = void 0, p.layer = void 0, p.position = void 0, p.rotation = void 0, p.host = void 0, p.scale = void 0, p.flip = void 0, p.materialMap = void 0, p.wallpart = void 0, p.spec = void 0, p.meta = e;
    var g = d.HSCore.Doc.getDocManager().activeDocument;
    p.layer = c  ||  g.scene.activeLayer;
    var h = e  &&  e.defaultHeight  ||  0,
    f = e  &&  e.contentType;
    return d.HSCore.Util.Math.nearlyEquals(0, h)  &&  f  &&  (f.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_Ventilation) ? h = d.HSConstants.Constants.DEFAULT_VENTILATION_Z : f.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (h = p.layer.height - e.ZLength)), p.position = n  ||  {

        x: 0,
        y: 0,
        z: h  ||  0
    }, p.rotation = o  ||  0, p.host = r, p.scale = a, p.flip = l  ||  0, p.materialMap = s  ||  new Map, p.wallpart = void 0   == =  u  ||  u, p
}
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "canTransactField",
        value: function() {

            return !0
        }
}, {

key: "onCommit",
value: function() {

    var e, n, o, a, i, r = this.createStructure();
    return (e = t, n = "onCommit", o = this, a = 3, i = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(o, e)
    } : i)([]), r
}
}, {

key: "createStructure",
value: function() {

    var e = this._getContentClass(this.meta);
    if (e) {

        var t = new e;
        if (t.initByMeta(this.meta), this.materialMap.size > 0) {

            var n, o = p(this.materialMap);
            try {

                for (o.s(); !(n = o.n()).done;) {

                    var i = (0, a.default)(n.value, 2),
                    r = i[0],
                    l = i[1];
                    t.setMaterial(r, l)
                }
        } catch (e) {

        o.e(e)
    } finally {

    o.f()
}
} else t.setDefaultMaterial();
return t.x = this.position.x, t.y = this.position.y, this.scale  &&  (t.XScale = this.scale.XScale, t.YScale = this.scale.YScale, t.ZScale = this.scale.ZScale), this.flip  &&  (t.flip = this.flip), "number"  ==  typeof this.rotation ? t.ZRotation = this.rotation : (t.XRotation = this.rotation.x, t.YRotation = this.rotation.y, t.ZRotation = this.rotation.z), this.layer.addChild(t), t.setStructureMode(this.wallpart), t.syncLayerHeight(), t
}
}
}, {

key: "_getContentClass",
value: function(e) {

    var n, o = p(t._STRUCTURE_CLASSNAME_BY_CONTENT_TYPE);
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i = (0, a.default)(n.value, 2),
            r = i[0],
            l = i[1];
            if (e.contentType.isTypeOf(r)) return d.HSCore.Model.Entity.getClass(l)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
}
}])
}(d.HSCore.Transaction.Common.StateRequest))._STRUCTURE_CLASSNAME_BY_CONTENT_TYPE = new Map([
[d.HSCatalog.ContentTypeEnum.ColumnDiyRound, d.HSConstants.ModelClass.NCustomizedCircleColumn],
[d.HSCatalog.ContentTypeEnum.ColumnDiySquare, d.HSConstants.ModelClass.NCustomizedSquareColumn],
[d.HSCatalog.ContentTypeEnum.Flue, d.HSConstants.ModelClass.NCustomizedFlue],
[d.HSCatalog.ContentTypeEnum.Riser, d.HSConstants.ModelClass.NCustomizedRiser],
[d.HSCatalog.ContentTypeEnum.Outlet, d.HSConstants.ModelClass.NCustomizedOutlet]
])
}
