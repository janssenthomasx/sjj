/**
 * Module: CustomizedPMInstanceProxyObject
 * Original ID: 800067
 * Exports: CustomizedPMInstanceProxyObject
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInstanceProxyObject = void 0;
var o = a(n(796219)),
i = a(n(416996)),
r = a(n(751224)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
d = a(n(474653)),
u = a(n(690294)),
p = n(635589),
g = n(349388);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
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

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t, n) {

    return t = (0, d.default)(t),
    (0, c.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var _ = t.CustomizedPMInstanceProxyObject = function(e) {

    function t() {

        return (0, l.default)(this, t),
        m(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "getName",
        value: function() {

            return ResourceManager.getString("catalog_customized_model")
        }
}, {

key: "removeFromFloorplan",
value: function(e) {

    HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance([e])
}
}, {

key: "dumpForDuplicate",
value: function(e) {

    return HSApp.Util.CustomizedPMModel.dumpPMInstanceData(e.getUniqueParent(), e)
}
}, {

key: "prepareLoadResource",
value: (n = (0, r.default)(o.default.mark((function e(t) {

    var n, a, r, l, s, c, d, u;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t.data) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (n = t.data, a = [], (r = JSON.parse(n.model3d)).paveRefDatas) {

            l = f(r.paveRefDatas);
            try {

                for (l.s(); !(s = l.n()).done;) c = (0, i.default)(s.value, 2), d = c[0], ""  ! ==   (u = c[1]) ? p.HSCatalog.Manager.instance().getProductBySeekIdSync(d, {

                    data: u
                }) : a.push(p.HSCatalog.Manager.instance().getProductBySeekId(d))
        } catch (e) {

        l.e(e)
    } finally {

    l.f()
}
}
return e.next = 2, Promise.all(a);
case 2:
return e.next = 3, DiySdk.DmDiyApi.loadResource(n.model3d);
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "loadFromDuplicateData",
value: function(e) {

    if (e.data) {

        var t = e.data,
        n = p.HSCore.Doc.getDocManager().activeDocument,
        a = n.scene.getCustomizedPms(),
        o = a.length ? a[0] : void 0;
        return o  ||  ((o = HSApp.Util.CustomizedPMModel.createCustomizedPMModel({

            creator: adskUser.uid,
            unit: "mm",
            webCADDocument: DiySdk.DmDiyApi.createDocument()
        })).setFlagOn(p.HSCore.Model.EntityFlagEnum.freezed), n.scene.addChild(o), DiySdk.DmDiyApi.openDocumentSync(o.webCADDocument, .001, !0)), g.DIYUtils.importCustomizedPMInstanceSync(o, t.model3d, t.modelInfo.contentType, t.modelInfo.pos, t.modelInfo.XLength, t.modelInfo.YLength, t.modelInfo.ZLength, t.modelInfo.scale, t.modelInfo.rotation)
}
}
}, {

key: "trySetEntityToTarget",
value: function(e, t) {

    var n, a, o, i, r, l;
    void 0  ! ==   (null   == =  (n = t.targetPosition)  ||  void 0   == =  n ? void 0 : n.x)  &&  (e.x = t.targetPosition.x), void 0  ! ==   (null   == =  (a = t.targetPosition)  ||  void 0   == =  a ? void 0 : a.y)  &&  (e.y = t.targetPosition.y), void 0  ! ==   (null   == =  (o = t.targetPosition)  ||  void 0   == =  o ? void 0 : o.z)  &&  (e.z = t.targetPosition.z), Number.isNaN(null   == =  (i = t.rotation)  ||  void 0   == =  i ? void 0 : i.x)  ||  (e.XRotation = t.rotation.x), Number.isNaN(null   == =  (r = t.rotation)  ||  void 0   == =  r ? void 0 : r.y)  ||  (e.YRotation = t.rotation.y), Number.isNaN(null   == =  (l = t.rotation)  ||  void 0   == =  l ? void 0 : l.z)  ||  (e.ZRotation = t.rotation.z)
}
}, {

key: "duplicateToTarget",
value: function(e, t) {
}
}, {

key: "prepareUndoData",
value: function(e) {

    return {

        prepareRedo: function() {
        },
    undo: function() {
    },
redo: function() {
}
}
}
}, {

key: "getAnimateConfig",
value: function(e) {

    return []
}
}]);
var n
}(p.HSCore.Model.EntityProxyObject);
p.HSCore.Model.EntityProxyFactory.registeProxyObject(p.HSCore.Model.EntityProxyTypeEnum.CustomizedPMInstance, new _, "Proxy for diy2.0 model")
}
