/**
 * Module: module_941587
 * Original ID: 941587
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(420799)),
a = i(n(797560)),
r = i(n(684190)),
s = i(n(999944)),
l = n(367441);

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function u(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}(t.default = function() {

return (0, s.default)((function e() {

    (0, r.default)(this, e)
}), null, [{

    key: "createGizmoMaterial",
    value: function(e) {

        var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
        };
    return new e(u({

        renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
    }, t))
}
}, {

key: "createGizmoLineMaterial",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    },
i = HSApp.View.T3d.Constants.HS_RPG_GIZMO;
return HSApp.View.T3d.Material.OutlineMaterial(e, t, u({

    renderGroupId: i
}, n))
}
}, {

key: "convertPositionsToLineSegments",
value: function(e) {

    var t = [];
    if (e.length > 0) {

        t.push.apply(t, (0, o.default)(Object.values(e[0])));
        for (var n = 1; n < e.length - 1; n++) t.push.apply(t, (0, o.default)(Object.values(e[n]))), t.push.apply(t, (0, o.default)(Object.values(e[n])));
        t.push.apply(t, (0, o.default)(Object.values(e[e.length - 1])))
    }
return t
}
}, {

key: "createBoxMesh",
value: function(e) {

    var t = [];
    if (2   == =  e.length) t = (t = [e[0][0], e[0][1], e[0][1].clone().sub(e[0][0]).add(e[1][1].clone().sub(e[1][0])).add(e[0][0]), e[1][1]]).map((function(e) {

        var t = HSApp.View.T3d.Util.ModelSpaceToViewSpace(e);
        return new l.Vector3(t.x, t.y, t.z)
    })), t = this.convertPositionsToLineSegments(t);
else if (3  ==  e.length) {

    var n = e[2][1].clone().sub(e[2][0]);
    t = (t = [e[0][0], e[0][1], e[0][1].clone().sub(e[0][0]).add(e[1][1].clone().sub(e[1][0])).add(e[0][0]), e[1][1], e[0][0].clone().add(n), e[0][1].clone().add(n), e[0][1].clone().sub(e[0][0]).add(e[1][1].clone().sub(e[1][0])).add(e[0][0]).add(n), e[1][1].clone().add(n)]).map((function(e) {

        var t = HSApp.View.T3d.Util.ModelSpaceToViewSpace(e);
        return new l.Vector3(t.x, t.y, t.z)
    }));
var i = [];
[0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7].forEach((function(e) {

    i.push(t[e].x, t[e].y, t[e].z)
})), t = i
}
return T3Dx.Three2T3d.convertPositionsToStreamingLineMesh("box", t, [])
}
}])
}()).materials = null
}
