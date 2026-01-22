/**
 * Module: module_232173
 * Original ID: 232173
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addMaterialToNewDiy = function(e, t) {

    return p.apply(this, arguments)
},
t.getNewDiyPaveInfo = function(e) {

    var t = e.entity,
    n = e.Ray;
    if (!n) return;
    var i = t.instanceId,
    o = t.getTransformMatrix(),
    a = (new s.Matrix4).fromArray(o.toArray());
    if (a.isIdentity()) a = void 0;
    else {

        var r = a.getTranslation().multiply(1e3);
        a.setTranslation(r)
    }
var d = t.parent.modelingDocId,
p = new s.Vector3(n.mOrigin).transform(u).multiply(1e3),
h = new s.Vector3(n.mDirection).vecTransform(u),
f = DiySdk.DmDiyApi.suckPaveInfo(d, i, p, h, a);
if (!f) return;
var g = c.HSPaveSDK.MixPave.load(f.mixPaveObj),
m = l.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint({

    mixPave: g
}, f.pos);
if (!m  ||  !m.materialData) return;
if (m.pattern  &&  m.pattern instanceof c.HSPaveSDK.PavePattern  &&  new c.HSPaveSDK.PatternTypeDecorator(m.pattern).isGusset()) return !1;
return {

    materialData: m.materialData,
    paint: m,
    isParamPaint: !0
}
},
t.isSeekIdValid = d,
t.updateCustomizedPMInstanceModel = h;
var a = i(n(796219)),
r = i(n(751224)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
l = n(518193),
c = n(635589);
var u = s.Matrix4.makeRotateX(s.CONST.PI_2);

function d(e) {

    return e  &&  e  !=  c.HSCore.Material.MaterialIdEnum.local  &&  e  !=  c.HSCore.Material.MaterialIdEnum.customized  &&  !e.includes(c.HSPaveSDK.PaveMetaPrefix)  &&  !e.includes(c.HSCore.Material.MaterialIdEnum.modelMaterial)
}

function p() {

    return (p = (0, r.default)(a.default.mark((function e(t, n) {

        var i, o, r, p, f, g, m, v, y, b, _, C, k, x, S, w;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = n.entity, o = n.Ray, r = i.instanceId, p = i.getTransformMatrix(), (f = (new s.Matrix4).fromArray(p.toArray())).isIdentity() ? f = void 0 : (g = f.getTranslation().multiply(1e3), f.setTranslation(g)), m = i.parent.modelingDocId, v = new s.Vector3(o.mOrigin).transform(u).multiply(1e3), y = new s.Vector3(o.mDirection).vecTransform(u), (b = t.materialData.toJSON()).tileSize_x  &&  (b.tileSize_x  *=  1e3), b.tileSize_y  &&  (b.tileSize_y  *=  1e3), d(t.materialData.seekId)  ||  delete b.seekId, !t.paint) {

                    e.next = 2;
                    break
                }
            if (C = t.paint.materialData, c.HSCore.Util.Entity.isValidSeekId(C.seekId)) {

                e.next = 1;
                break
            }
        return e.abrupt("return", void 0);
        case 1:
        k = t.paint.pattern, x = new c.HSPaveSDK.PatternApi, k  ||  (S = c.HSCore.Material.Manager.instance().getMetaData(C.seekId), new c.HSPaveSDK.MetaDecorator(S).needConvertPavePattern()  ||  (k = x.createDefaultPattern(C.seekId)), c.HSPaveSDK.MiscManager.ins.getMeta(c.HSPaveSDK.PatternTypeSeekId.AlignRect)  &&  (k = l.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.createCustomizedPattern(c.HSPaveSDK.PatternTypeSeekId.AlignRect), x.setMaterial(k, C.seekId))), k  &&  (k instanceof c.HSPaveSDK.DefaultPattern  &&  x.setDefaultPatternArgs(k, {

            material: C.toMaterialObj()
        }), _ = {

        patternObj: t.paint.pattern.dump()
    });
case 2:
return e.next = 3, DiySdk.DmDiyApi.attachMaterial(m, r, {

    mtlInfo: b,
    paintInfo: _
}, v, y, f);
case 3:
return w = DiySdk.DmDiyApi.dumpDocument(m), e.abrupt("return", h(i, w, !1));
case 4:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}

function h(e, t) {

    return f.apply(this, arguments)
}

function f() {

    return f = (0, r.default)(a.default.mark((function e(t, n) {

        var i, o, r = arguments;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = !(r.length > 2  &&  void 0  ! ==   r[2])  ||  r[2], t  &&  n  &&  t.parent) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            if (o = t.parent._webCADDocument, !i) {

                e.next = 3;
                break
            }
        return t.parent._setWebCADDocument(n), e.next = 2, t.parent.openDiyDocument(!1);
        case 2:
        e.next = 4;
        break;
        case 3:
        t.parent._webCADDocument = n;
        case 4:
        return t.parent.dirtyMaterial(), t.dirtyMaterial(), e.abrupt("return", {

            oldValue: o,
            newValue: n
        });
    case 5:
    case "end":
    return e.stop()
}
}), e)
}))),
f.apply(this, arguments)
}
}
