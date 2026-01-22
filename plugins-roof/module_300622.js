/**
 * Module: module_300622
 * Original ID: 300622
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(635589),
d = a(n(771248));

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        g(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "ClassName",
        get: function() {

            return "NCustomizedModelMoldingStrategy"
        }
}, {

key: "isSuckable",
value: function(e) {

    var t = e.entity;
    if (t instanceof c.HSCore.Model.NCustomizedModelMolding) {

        var n, a = t.parent;
        return null   == =  (n = t.metadata)  ||  void 0   == =  n  ||  !n.isFromEnterprise  ||  !(t instanceof c.HSCore.Model.NCPBackgroundWallUnit  ||  t instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall  ||  HSApp.View.Util.getParentByEntityType(a, HSConstants.ModelClass.NCPBackgroundWallUnit)  ||  HSApp.View.Util.getParentByEntityType(a, HSConstants.ModelClass.NCustomizedParametricBackgroundWall))
    }
return !1
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity;
    if (t instanceof c.HSCore.Model.NCustomizedModelMolding) {

        var n = _.cloneDeep(t.parameters),
        a = t.path,
        r = t.getUniqueParent(),
        o = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(a, r);
        return "baseboard"   == =  n.contentType ? (n.flip = !n.flip, n.flipVertical = !n.flipVertical, n.flipHorizontal = !n.flipHorizontal) : 2   == =  o  &&  (n.flip = !n.flip, n.flipVertical = !n.flipVertical, n.offsetX = n.offsetX - n.profileHeight), n.metadata = _.cloneDeep(t.metadata), n
    }
}
}, {

key: "isAppliable",
value: function(e, t) {

    var n = e.entity;
    if (n instanceof c.HSCore.Model.NCustomizedModelMolding  &&  t) {

        var a = "build element/positive angle line"   == =  t.contentType,
        r = n.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.Mitre);
        if (a  &&  !r  ||  !a  &&  r) return !1;
        var o = n.parent;
        return !(o instanceof c.HSCore.Model.NCPBackgroundWallUnit  ||  o instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall)  ||  !o.metadata.isFromEnterprise
    }
return !1
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity;
    if (n instanceof c.HSCore.Model.NCustomizedModelMolding) {

        var a = n.parameters;
        if (!a) return;
        var r = _.cloneDeep(a),
        o = n.path,
        i = n.getUniqueParent(),
        s = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(o, i),
        l = "baseboard"   == =  t.contentType;
        Object.assign(r, {

            seekId: t.seekId,
            profile: t.profile,
            profileHeight: t.profileHeight,
            profileWidth: t.profileWidth,
            flipHorizontal: l ? !t.flipHorizontal : t.flipHorizontal,
            flipVertical: l  ||  2   == =  s ? !t.flipVertical : t.flipVertical,
            flip: l  ||  2   == =  s ? !t.flip : t.flip,
            offsetX: 2  ! ==   s  ||  l ? t.offsetX : t.offsetX + t.profileHeight,
            offsetY: t.offsetY,
            materialData: t.materialData,
            texture: t.texture,
            normalTexture: t.normalTexture,
            normalTextureHigh: t.normalTextureHigh,
            iconSmall: t.iconSmall,
            contentType: t.contentType
        });
    var u = f(f({
    }, t.metadata), {
}, {

contentTypeStr: t.contentType
})  ||  {

seekId: t.seekId,
contentType: t.contentType
};
n.init(u, r), n.dirtyGeometry()
}
}
}, {

key: "getUndoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "getRedoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "undo",
value: function(e, t) {

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "redo",
value: function(e, t) {

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity,
    n = _.cloneDeep(t.parameters),
    a = t.path,
    r = t.getUniqueParent(),
    o = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(a, r);
    return "baseboard"   == =  n.contentType ? (n.flip = !n.flip, n.flipVertical = !n.flipVertical, n.flipHorizontal = !n.flipHorizontal) : 2   == =  o  &&  (n.flip = !n.flip, n.flipVertical = !n.flipVertical, n.offsetX = n.offsetX - n.profileHeight), n.metadata = _.cloneDeep(t.metadata), {

        moldingParameters: n
    }
}
}])
}(d.default)
}
