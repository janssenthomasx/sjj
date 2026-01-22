/**
 * Module: module_522201
 * Original ID: 522201
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getConstraintLine = function(e, t) {

    var n = r.HSApp.App.getApp().floorplan.wallJointManager.getWallEndJoint(e, t);
    if (!n) return;
    var i = n.walls.filter((function(t) {

        return t  ! ==   e
    }))[0];
if (!i) return;
if (a.HSCore.Util.Joint.isTType(n.type)) return i.curve;
return new o.Line2d(i.from, i.to)
},
t.showCeilingGeoChangeDiag = function(e) {

    MessageBox.create(ResourceManager.getString("plugin_ceiling_divide_geo_change_content"), [ResourceManager.getString("plugin_ceiling_divide_geo_change_cancel"), ResourceManager.getString("plugin_ceiling_divide_geo_change_ok")], 0, {

        title: ResourceManager.getString("plugin_ceiling_divide_geo_change_title"),
        disablemask: !0,
        dontShowAgain: !1
    }).show((function(t) {

    e(t)
}))
};
var a = n(635589),
o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
r = n(518193)
}
