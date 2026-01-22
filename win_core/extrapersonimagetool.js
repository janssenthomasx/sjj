/**
 * Module: ExtraPersonImageTool
 * Original ID: 232
 * Exports: ExtraPersonImageTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExtraPersonImageTool = void 0;
var s,
l = a(n(0)),
h = n(5),
c = (a = n(45),
n(2));
s = a.DragDrawTool,
i(u, s),
u.prototype.createExtraPersonImage = function() {

    var e = u.getImageInfo();
    if (this.tool   == =  h.ToolType.extraManImage) {

        var t = e.get(c.FillPatternType.Man);
        return [c.FillPatternType.Man,
            t[0],
            t[1],
            t[2],
            t[3],
            t[4],
            t[5]]
    }
if (this.tool   == =  h.ToolType.extraWomenImage)
return t = e.get(c.FillPatternType.Woman),
[c.FillPatternType.Woman,
    t[0],
    t[1],
    t[2],
    t[3],
    t[4],
    t[5]];
throw new Error("unknown type")
}
,
u.getImageInfo = function() {

    var e = new Map;
    return e.set(c.FillPatternType.Man, [352, 633, 1750, 609 / 633, l.default.vector(280, 16), l.default.vector(230, 617)]),
    e.set(c.FillPatternType.Woman, [349, 597, 1650, 562 / 597, l.default.vector(80, 20), l.default.vector(130, 580)]),
    e
}
,
u.prototype.finishDrag = function(e) {

    var t = o(this.createExtraPersonImage(), 7)
    ,
    n = t[0]
    ,
    r = t[1]
    ,
    i = t[2]
    ,
    a = t[3]
    ,
    s = t[4]
    ,
    l = t[5];
    t = t[6];
    this.view.shapeManager.addExtraPersonImage(n, r, i, s, a, e.box.center, l, t),
    this.view.toolManager.releaseTool()
}
,
i = u;
function u(e, t) {

    var n = s.call(this, e, t)  ||  this;
    return n.tool = e,
    n.view = t,
    n.vshapes = [],
    n.snapDist = n.view.params.extraDimSnapDist,
    n
}
t.ExtraPersonImageTool = i
}
