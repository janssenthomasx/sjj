/**
 * Module: module_731648
 * Original ID: 731648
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
        a._lightSlotId = n,
        a._requestType = HSFPConstants.RequestType.EditCustomizedModelLightSlot,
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
value: function(e, t) {

    if (e  &&  t) {

        var n = this._content.getLightSlotEntityById(this._lightSlotId),
        a = n.getParameters();
        if (a  &&  -1   == =  a.error) {

            var o = _.cloneDeep(a.parameters),
            i = _.cloneDeep(a.path),
            r = n.options,
            l = !1;
            if ("flip" in e  &&  (o.flip  ! ==   e.flip  &&  (l = !0), o.flip = e.flip), "hasLightBand" in e  &&  (o.hasLightBand  ! ==   e.hasLightBand  &&  (l = !0), o.hasLightBand = e.hasLightBand), "width" in e  &&  (("ceilingchangeend"   == =  t  ||  GeLib.MathUtils.largerOrEqual(Math.abs(o.width - e.width), 1.4, .05))  &&  (l = !0), o.width = e.width), "height" in e  &&  (("ceilingchangeend"   == =  t  ||  GeLib.MathUtils.largerOrEqual(Math.abs(o.height - e.height), .8, .05))  &&  (l = !0), o.height = e.height), l) {

                var s = HSCore.Model.CustomizedModelLightSlot.constructMetaData(i, o, r),
                c = n.getUniqueParent();
                c  &&  (c.webCADDocument.isDuringFastComputation = "ceilingchanging"   == =  t, n.updateMetadata(s, !0), "ceilingchangeend"   == =  t  &&  HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(c))
            }
    }
}
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("ceilingchangebegin"   == =  e) {

        var a = this.context.transManager;
        this._request = a.createRequest(this._requestType, [this._content, this._lightSlotId])
    } else "ceilingchanging"   == =  e ? this.changeProfileData(n, "ceilingchanging") : "ceilingchangeend"   == =  e  &&  (this.changeProfileData(n, "ceilingchangeend"), this._commitRequest());
return !!(o = t, i = "onReceive", r = this, c = 3, d = (0, s.default)((0, l.default)(1 & c ? o.prototype : o), i, r), 2 & c  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(r, e)
} : d)([e, n]);
var o, i, r, c, d
}
}])
}(HSApp.Cmd.Command);
p.CmdEditCustomizedModelLightSlot = g
}
