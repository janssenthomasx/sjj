/**
 * Module: module_82639
 * Original ID: 82639
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var p = HSApp.Util.Core.define("hsw.plugin.customizedmodeling.cmd"),
g = t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._content = e,
        a._moldId = n,
        a._requestType = HSFPConstants.RequestType.EditCustomizedMolding,
        a._request = void 0,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this.context.transManager.commit(this._request)
        }
}, {

key: "onExecute",
value: function() {
}
}, {

key: "changeProfileData",
value: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    if (e  &&  t) {

        var o = _.cloneDeep(e.flipNormal),
        i = _.cloneDeep(e.profileData),
        r = _.cloneDeep(e.materialData),
        l = _.cloneDeep(e.flip),
        s = e.profileData.profileSizeY > e.profileData.profileSizeX,
        c = !1;
        if ("profileWidth" in t  &&  (("ceilingchangeend"   == =  n  ||  GeLib.MathUtils.largerOrEqual(Math.abs(i.profileWidth - t.profileWidth), .02, .005))  &&  (c = !0), i.profileWidth = t.profileWidth, !s  &&  GeLib.MathUtils.nearlyEqual(100 * e.profileData.profileWidth, e.profileData.offsetX)  &&  (i.offsetX = 100 * t.profileWidth)), "profileHeight" in t  &&  (("ceilingchangeend"   == =  n  ||  GeLib.MathUtils.largerOrEqual(Math.abs(i.profileHeight - t.profileHeight), .02, .005))  &&  (c = !0), i.profileHeight = t.profileHeight, s  &&  GeLib.MathUtils.nearlyEqual(100 * e.profileData.profileHeight, e.profileData.offsetX)  &&  (i.offsetX = 100 * t.profileHeight)), "rotateAngle" in t) {

            var d = (r.rotation + t.rotateAngle) % 360;
            r.rotation = d, c = !0
        }
    if ("offsetX" in t  &&  (i.offsetX = t.offsetX, c = !0), "offsetY" in t  &&  (i.offsetY = t.offsetY, c = !0), "flipHorizontal" in t  &&  (i.flipHorizontal = t.flipHorizontal, c = !0), "flipNormal" in t  &&  (o = t.flipNormal, c = !0), "flip" in t  &&  (i.flip = t.flip, l = t.flip, c = !0), c) {

        var u = this._content.getMoldingEntityById(this._moldId),
        p = {

            data: i,
            materialData: r,
            normalTexture: i.normalTexture,
            normalTextureHigh: i.normalTextureHigh,
            flipHorizontal: null  !=  i.flipHorizontal ? i.flipHorizontal : u.flipHorizontal,
            considerYRayNegate: !0
        };
    i.data  &&  (p.data = i.data);
    var g = u.getUniqueParent(),
    f = u.moldingId  &&  u.moldingId.includes("manualAddMolding"),
    h = g  &&  g.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling),
    m = g  &&  g.metadata  &&  g.metadata.parameters ? g.metadata.parameters.parametricCeilingType : "";
    h  &&  !f  &&  u.flipHorizontal  &&  Math.abs(u.metadata.offsetX) > 0  &&  (p.data.offsetX = 100 * p.data.profileHeight);
    var y = HSCore.Model.CustomizedModelMolding.constructMetaData(u.path, u.wholePath, p, l, o, !!u.keepProfileCordinate, this._moldId, u.options);
    if (u.updateMetadata(y), a  &&  h  &&  !f)
    if (m  ==  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling  ||  m  ==  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling) g.getMoldingEntities().forEach((function(e) {

        var t = e.moldingId;
        if (!t.includes("manualAddMolding")  &&  t  ! ==   u.moldingId) {

            p.flipHorizontal = e.flipHorizontal, m  ==  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling  &&  (p.data.offsetX = 100 * p.data.profileHeight);
            var n = HSCore.Model.CustomizedModelMolding.constructMetaData(e.path, e.wholePath, p, e.flip, e.flipVertical, !!e.keepProfileCordinate, e.moldingId, e.options);
            e.updateMetadata(n)
        }
}))
}
}
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = this._content.getMoldingEntityById(this._moldId);
    if ("ceilingchangebegin"   == =  e) {

        var u = this.context.transManager;
        this._request = u.createRequest(this._requestType, [this._content, this._moldId])
    } else if ("ceilingchanging"   == =  e) {

    var p = d.getParameters();
    p  &&  -1   == =  p.error  &&  this.changeProfileData(p, n)
} else if ("ceilingchangeend"   == =  e) {

var g = d.getParameters();
g  &&  -1   == =  g.error  &&  this.changeProfileData(g, n, "ceilingchangeend", !0), this._commitRequest()
} else if ("deletemolding"   == =  e) {

var f = this.context.transManager;
this._request = f.createRequest(this._requestType, [this._content, this._moldId]);
var h = WebCADModelAPI.removeMolding(this._content.webCADDocument, this._moldId);
this._content.updateCustomizedCeiling(h), this._commitRequest()
} else if ("rotatetexture"   == =  e  ||  "flipHorizontal"   == =  e  ||  "flipNormal"   == =  e  ||  "flip"   == =  e) {

var m = this.context.transManager;
this._request = m.createRequest(this._requestType, [this._content, this._moldId]);
var y = d.getParameters();
y  &&  -1   == =  y.error  &&  this.changeProfileData(y, n), this._commitRequest()
}
return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(i, e)
} : c)([e, n])
}
}])
}(HSApp.Cmd.Command);
p.CmdEditCustomizedMolding = g
}
