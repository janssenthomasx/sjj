/**
 * Module: module_725843
 * Original ID: 725843
 */

(e, t, n) => {

    var i = n(420799),
    a = n(684190),
    o = n(999944),
    r = n(126007),
    l = n(474653),
    s = n(713688),
    c = n(690294);

    function u(e, t, n) {

        return t = l(t),
        r(e, d() ? Reflect.construct(t, n  ||  [], l(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = function(e) {

    "use strict";

    function t(e, n) {

        var o;
        a(this, t),
        (o = u(this, t)).entity = e;
        var r = e.spaceInfos  ||  [],
        l = [];
        r.forEach((function(e) {

            return l.push.apply(l, i(e.structureFaces))
        }));
    var s = Array.from(new Set(l)).filter((function(t) {

        return t.id  ! ==   e.id
    }));
return o.faces = HSApp.PaintPluginHelper.Pave.FaceGroupHelper.groupSameLineFaces(s),
Array.isArray(n)  &&  (o.faces = [], n.forEach((function(e) {

    return Array.isArray(e) ? o.faces.push(e) : o.faces.push([e])
})), o.interiorWalls = null),
o
}
return c(t, e),
o(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = function(e, t) {

                if (e  &&  e.length) {

                    var n = HSCore.Material.Util.getEntityMaterial(e[0]);
                    if (1  ! ==   e.length  ||  !n.isSame(t)) {

                        for (var i = "", a = 0; a < e.length; a++) i  +=  0   == =  a ? e[a].id : ";
                        " + e[a].id;
                        if (!(e.length > 1  &&  t.mixpaint  &&  t.mixpaint.faceGroupId   == =  i)) {

                            var o = 1   == =  e.length ? this.mgr.createRequest(HSFPConstants.RequestType.EditWallFacePaper, [e[0], t.cloneDeep(), void 0, this.entity]) : this.mgr.createRequest(HSFPConstants.RequestType.EditWallFacePaper, [void 0, t.cloneDeep(), e, this.entity]);
                            this.append(o)
                        }
                }
        }
}.bind(this),
i = HSApp.App.getApp();
this.faces  &&  this.faces.forEach((function(t) {

    n(t, e.entity.material)
}));
var a, o, r, c, u, d = i.geometryManager.getFaceRoomInfo(this.entity);
if (d  &&  d.floor) {

    var p = d.floor.contents;
    if (Object.keys(p).length > 0) {

        var g = this.entity.material.dump()[0];
        g.flipX = !1, g.flipY = !0;
        var h = function() {

            var t = p[f];
            if (t.instanceOf(HSConstants.ModelClass.NgObstacle)  ||  t.instanceOf(HSConstants.ModelClass.NgColumn)  ||  t.instanceOf(HSConstants.ModelClass.NgFlue)  ||  t.instanceOf(HSConstants.ModelClass.NgBeam)) {

                var n = new Map,
                i = new Map;
                if (t.traverseBodyGraphicsData((function(e, t) {

                    e  &&  e.customData  &&  e.customData.fpMaterialData  &&  i.set(t, _.cloneDeep(e.customData.fpMaterialData)), n.set(t, g)
                })), JSON.stringify(i)  ! ==   JSON.stringify(n)) {

                var a = e.mgr.createRequest(HSFPConstants.RequestType.ApplyMaterialToObstacleRequest, [t, i, n]);
                e.append(a)
            }
    }
};
for (var f in p) h()
}
}
this._subRequests.length  <=  0  ||  (a = t, o = "onCommit", r = this, u = s(l(1 & (c = 3) ? a.prototype : a), o, r), 2 & c  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(r, e)
} : u)([])
}
}])
}(HSCore.Transaction.Common.CompositeRequest);
e.exports = {

    ApplyToAllWallFacePaperRequest: p
}
}
