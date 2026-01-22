/**
 * Module: module_163078
 * Original ID: 163078
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = {

    getBoundingBox: function(e) {

        if (!e) return null;
        for (var t = e.innerFaces, a = "", o = 0, i = t.length; o < i; o++) {

            a  +=  t[o].path + " "
        }
    return n.g.SVG.pathBBox(a)
},
getInstanceModel: function(e, t) {

    if (e) {

        var a = 1 * t.width,
        o = 1 * t.height,
        i = {

            width: a,
            height: o,
            x: t.cx - a / 2,
            y: t.cy - o / 2,
            x2: t.cx + a / 2,
            y2: t.cy + o / 2,
            cx: t.cx,
            cy: t.cy
        },
    r = {

        template: [],
        outterFaces: []
    },
l = (new n.g.SVG.Matrix).scale(-1, -1, t.cx, t.cy),
s = (new n.g.SVG.Matrix).translate(0 - i.x, 0 - i.y),
c = (new n.g.SVG.Matrix).scale(-1, -1, t.cx, t.cy).translate(0 - i.x, 0 - i.y);
return e.innerFaces.forEach((function(e) {

    var t = e.id,
    a = n.g.SVG.transformPath(e.path, l);
    a = n.g.SVG.transformPath(a, s);
    n.g.SVG.transformPath(e.path, c);
    r.template.push({

        id: t,
        path: a
    })
})),
e.outterFaces.forEach((function(e) {

    var t = n.g.SVG.transformPath(e.path, l);
    t = n.g.SVG.transformPath(t, s);
    n.g.SVG.transformPath(e.path, c);
    r.outterFaces.push(t)
})),
{

    mdl: r,
    instancedBBox: i
}
}
},
pathsSeperate: function(e) {

    var t = [],
    n = 0;
    e.mdl.template.forEach((function(e, a) {

        for (var o = e.path, i = (e.id, 0), r = o.length; i < r; i++) {

            var l = [];
            if ("M"   == =  o[i][0]) {

                l.push(o[i]);
                for (var s = i + 1; s < o.length  &&  "M"  ! ==   o[s][0]; s++) l.push(o[s]);
                i = s - 1
            } else if (0   == =  i) break;
        var c = {

            id: "face" + ++n,
            path: l.slice(0)
        };
    t.push(c)
}
})),
e.mdl.template = t
}
};
t.default = a
}
