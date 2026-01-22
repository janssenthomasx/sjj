/**
 * Module: module_569624
 * Original ID: 569624
 */

(e, t, a) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addEntityContentToElement = function(e, t) {

    e.type  &&  e.type.contentType  &&  (t.contentType = e.type.contentType.split(", ").join("/"))
},
t.contentTypeIsTypeOf = function(e, t) {

    if (!e) return !1;
    l.has(e)  ||  l.set(e, new n.HSCatalog.ContentType(e.split(", ")));
    return l.get(e).isTypeOf(t)
},
t.dollarTransfer = function(e, t) {

    if (void 0   == =  e) return e;
    var a = +e * o;
    return void 0   == =  t ? a : t  <=  0 ? Math.round(a) : (Math.round(a * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t)
},
t.genBom2DataFromGroup = function(e, t, a) {

    var n = e.find((function(e) {

        return e.groupKey   == =  t
    }));
return n ? n.entities.map((function(e) {

    return a.buildBom2Data(e)
})) : []
},
t.getArea = function(e, t) {

    var a = 0;
    return (t ? n.HSPaveSDK.ClipperService.ins.clip(e, t, n.HSPaveSDK.ClipMode.Inter) : e).forEach((function(e) {

        var t = n.HSPaveSDK.MathService.ins.getArea(n.HSPaveSDK.MathService.ins.getVectorsFromCurves(e.outer));
        e.holes.forEach((function(e) {

            var a = n.HSPaveSDK.MathService.ins.getArea(n.HSPaveSDK.MathService.ins.getVectorsFromCurves(e));
            t  -=  a
        })), a  +=  t
})),
a
},
t.getColor = function(e) {

    var t = void 0;
    n.HSCore.Material.Util.isUseColorOfMaterial(e) ? t = e.color : n.HSCore.Material.Util.isUseBlendOfMaterial(e)  &&  (t = e.blendColor);
    return t
},
t.getEnCategoryTypeName = function(e) {

    for (var t = Object.keys(r.categoryI18n.zh_CN), a = "", n = 0; n < t.length; n++)
    if (r.categoryI18n.zh_CN[t[n]]   == =  e) {

        a = t[n];
        break
    }
return r.categoryI18n.en_US[a]
},
t.isGlobal = function() {

    return "fp"   == =  HSApp.Config.TENANT
},
t.needCalculateBrickCount = function(e) {

    var t = HSApp.App.getApp().catalogManager.getBuildingProductMeta(e);
    return t  &&  new n.HSPaveSDK.MetaDecorator(t).needConvertPavePattern()
},
t.setObjectParameterValues = function(e, t, a) {

    var n = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    for (var r in a) {

        i(e, a[r], t, r, n)
    }
},
t.turnNumberArrayToSize = function(e) {

    if (e  &&  e.length  >=  3) return {

        x: e[0],
        y: e[1],
        z: e[2]
    }
};
var n = a(635589),
r = a(291608),
o = .1571;

function i(e, t, a, n, r) {

    r  &&  (a.instance.getParameter(n)  ||  console.error("读取缺少对应的参数", n, t, a, e));
    var o = a.instance.getParameterValue(n);
    void 0  ! ==   o  &&  (e[t] = o)
}
var l = new Map
}
