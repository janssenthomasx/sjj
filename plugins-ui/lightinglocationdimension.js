/**
 * Module: LightingLocationDimension
 * Original ID: 942493
 * Exports: LightingLocationDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightingLocationDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(279861),
u = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.LightingLocationDimension = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.LightingLocationDimension",
        a.lightingAlignmentHelper = void 0,
        a.lightingAlignmentHelper = new u.HSApp.Util.LightingLocationHelper(i),
        a.updateIsEnable(),
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_onSettingChanged",
        value: function(e) {

            var t = e.data;
            if ("lightingLocationVisible"   == =  t.fieldName  ||  "viewMode"   == =  t.name) {

                if (t.oldValue   == =  t.value) return;
                this.updateIsEnable(), this.update()
            }
    }
}, {

key: "updateIsEnable",
value: function() {

    this.isEnable = !0
}
}, {

key: "computeChildGizmoInfo",
value: function() {

    var e = this.lightingAlignmentHelper.getDimensionData();
    e  &&  e.lightDimensionInfo  &&  (this.extendsHelperLinearData = e.extendsHelperLinearData, e.lightDimensionInfo.forEach((function(e) {

        this.linearDimensionGizmoDatas.push({

            startPoint: e.from,
            endPoint: e.to
        })
}), this))
}
}])
}(c.ContentDimension)
}
