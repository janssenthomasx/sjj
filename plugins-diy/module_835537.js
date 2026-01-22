/**
 * Module: module_835537
 * Original ID: 835537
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
        a._requestType = HSFPConstants.RequestType.EditParametricCeiling,
        a._request = void 0,
        a._profileType = n,
        a._beforeData = {
        },
    a._diyBefores = void 0,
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

key: "_updateCornerRectCeilingParameters",
value: function(e, t) {

    if (t  &&  e.moldingProfileData  &&  e.flippedMoldingProfileData) {

        var n = "flippedMoldingProfileData"   == =  t ? "moldingProfileData" : "flippedMoldingProfileData";
        e[n].profileSizeY = e[t].profileSizeX, e[n].profileSizeX = e[t].profileSizeY
    }
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = this.context.transManager;
    switch (e) {

        case "ceilingchangebegin":
        var u = this._lightsfilter(),
        p = this._content.getHost(),
        g = [this._content].concat(u).concat(p);
        HSCore.Util.Transaction.saveEntityToData(g, this._beforeData);
        var f = HSApp.PaintPluginHelper.Util.MaterialBrushUtil;
        this._content instanceof HSCore.Model.CustomizedModel  &&  (this._diyBefores = f.getDiyFaceMaterialDump(this._content));
        break;
        case "ceilingchanging":
        this._updateCornerRectCeilingParameters(n.parameters, this._profileType), this._content.metadata.parameters = n.parameters;
        return n.parameters.needUpdateMaterial = !1, this._content.updateSmartCustomizedCeiling(!0, this._content._hostPolygon), !0;
        case "ceilingchangeend":
        return this._request = d.createRequest(this._requestType, [this._content, e, n.parameters, this._profileType, this._beforeData, this._diyBefores]), this._commitRequest(), !0;
        case "deletesmartmolding":
        case "deletesmartlightslot":
        this._request = d.createRequest(this._requestType, [this._content, e, n]), this._commitRequest()
    }
return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(i, e)
} : c)([e, n])
}
}, {

key: "_lightsfilter",
value: function() {

    var e = HSApp.App.getApp().getActive2DView().displayList,
    t = [];
    if (!e) return t;
    for (var n in e) {

        var a = e[n],
        o = a  &&  a.entity;
        if (o) {

            var i = o.metadata;
            if (i) {

                var r = i.contentType;
                r  &&  (r.isTypeOf(HSCatalog.ContentTypeEnum.Lighting)  ||  r.isTypeOf(HSCatalog.ContentTypeEnum.CeilingLight)  ||  r.isTypeOf(HSCatalog.ContentTypeEnum.PendantLight))  &&  t.push(o)
            }
    }
}
return t
}
}])
}(HSApp.Cmd.Command);
p.CmdEditParametricCeiling = g
}
