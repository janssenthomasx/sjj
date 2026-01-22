/**
 * Module: module_37487
 * Original ID: 37487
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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._content = e,
        a._lightBandId = n,
        a._requestType = HSFPConstants.RequestType.EditCustomizedModelLightBand,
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

key: "changeParameters",
value: function(e, t) {

    if (e  &&  t) {

        var n = this._content.getLightBandEntityById(this._lightBandId),
        a = n.getParameters();
        if (a  &&  -1   == =  a.error) {

            var o = _.cloneDeep(a.parameters),
            i = _.cloneDeep(a.path),
            r = n.options,
            l = !1;
            if ("flip" in e  &&  (o.flip  ! ==   e.flip  &&  (l = !0), o.flip = e.flip), "offsetX" in e  &&  (("parameterchangeend"   == =  t  ||  GeLib.MathUtils.largerOrEqual(Math.abs(o.width - e.width), 1.4, .05))  &&  (l = !0), o.offsetX = e.offsetX), "offsetY" in e  &&  (("parameterchangeend"   == =  t  ||  GeLib.MathUtils.largerOrEqual(Math.abs(o.height - e.height), .8, .05))  &&  (l = !0), o.offsetY = e.offsetY), l) {

                var s = HSCore.Model.CustomizedModelLightBand.constructMetaData(i, o, r),
                c = n.getUniqueParent();
                c  &&  (c.webCADDocument.isDuringFastComputation = "parameterchanging"   == =  t, n.updateMetadata(s, !0))
            }
    }
}
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("flip"   == =  e) {

        var a = this.context.transManager;
        this._request = a.createRequest(this._requestType, [this._content, this._lightBandId]), this.changeParameters(n, "flip"), this._commitRequest()
    } else if ("parameterchangebegin"   == =  e) {

    var o = this.context.transManager;
    this._request = o.createRequest(this._requestType, [this._content, this._lightBandId])
} else "parameterchanging"   == =  e ? this.changeParameters(n, "parameterchanging") : "parameterchangeend"   == =  e  &&  (this.changeParameters(n, "parameterchangeend"), this._commitRequest());
return !!(i = t, r = "onReceive", c = this, d = 3, u = (0, s.default)((0, l.default)(1 & d ? i.prototype : i), r, c), 2 & d  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(c, e)
} : u)([e, n]);
var i, r, c, d, u
}
}])
}(HSApp.Cmd.Command)
}
