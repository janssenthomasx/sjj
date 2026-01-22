/**
 * Module: Json2d
 * Original ID: 272
 * Exports: Json2d
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Json2d = void 0;
var i = r(n(0))
,
o = n(1)
,
a = n(13);
s.prototype.serialize = function() {

    var e = this
    ,
    t = this.shapeManager.shapem.map((function(t) {

        var n;
        return t.gshape  &&  t.gshape.parent  &&  (n = t.gshape.parent.getTransform().m,
        e.pointMatrix = i.default.matrix(n[0], n[1], n[2], n[3], n[4], n[5])),
        t = {

            frame: t.frameManager.bars.map((function(t) {

                return e.barToData(t)
            }
    )),
    mullions: t.mulManager.bars.map((function(t) {

        return e.barToData(t)
    }
)),
beads: t.mulManager.glasses.filter((function(e) {

    return e.bead
}
)).map((function(t) {

    return t.bead.frameManager.bars.map((function(t) {

        return e.barToData(t)
    }
))
}
)),
glasses: t.mulManager.glasses.filter((function(e) {

    return e.bead
}
)).map((function(t) {

    return t.bead.frameManager.innerPoly[0].edges.map((function(t) {

        return e.edgeToData(t)
    }
))
}
)),
sashes: t.sashManager.allSashes.map((function(t) {

    return {

        type: t.type,
        frame: t.frameManager.bars.map((function(t) {

            return e.barToData(t)
        }
)),
mullions: t.mulManager.bars.map((function(t) {

    return e.barToData(t)
}
)),
beads: t.mulManager.glasses.filter((function(e) {

    return e.bead
}
)).map((function(t) {

    return t.bead.frameManager.bars.map((function(t) {

        return e.barToData(t)
    }
))
}
)),
glasses: t.mulManager.glasses.filter((function(e) {

    return e.bead
}
)).map((function(t) {

    return t.bead.frameManager.innerPoly[0].edges.map((function(t) {

        return e.edgeToData(t)
    }
))
}
)),
hardware: e.hardwareToData(t.hardwareManager)
}
}
))
},
e.pointMatrix = new i.default.Matrix,
t
}
))
,
n = this.shapeManager.walls.map((function(t) {

    return t.polygon.edges.map((function(t) {

        return e.edgeToData(t)
    }
))
}
))
,
r = this.shapeManager.couples.map((function(t) {

    return e.coupleToData(t)
}
));
return {

    box: this.boxToData(this.shapeManager.shapeBox),
    main: t,
    walls: n,
    couples: r
}
}
,
s.prototype.coupleToData = function(e) {

    return {

        polygon: this.barToData(e),
        angle: e instanceof o.CornerJoiner ? e.skewAngle : 180
    }
}
,
s.prototype.hardwareToData = function(e) {

    var t = this
    ,
    n = {

        handle: void 0,
        hinges: []
    };
return e instanceof a.PushSashHardwareManager  ||  e instanceof a.FoldHardwareManager ? e.handle instanceof o.HardwareOnFrame  &&  (e.handle.edge  &&  (n.handle = this.pointToData(e.handle.handlePosition)),
n.hinges = e.hinges.map((function(e) {

    return t.pointToData(e.position)
}
))) : e instanceof a.SlideHardwareManager  &&  0 < e.locks.length  &&  (n.handle = this.pointToData(e.locks[0].position)),
n
}
,
s.prototype.barToData = function(e) {

    var t = this;
    return e.polygon.edges.map((function(e) {

        return t.edgeToData(e)
    }
))
}
,
s.prototype.edgeToData = function(e) {

    return e instanceof i.default.Arc ? this.arcToData(e) : this.segmentToData(e)
}
,
s.prototype.segmentToData = function(e) {

    return {

        start: this.pointToData(e.start),
        end: this.pointToData(e.end)
    }
}
,
s.prototype.arcToData = function(e) {

    return {

        radius: e.r.valueOf(),
        center: this.pointToData(e.center),
        startAngle: e.startAngle,
        endAngle: e.endAngle,
        counterClockwise: e.counterClockwise
    }
}
,
s.prototype.pointToData = function(e) {

    return {

        x: (e = e.clone().transform(this.pointMatrix)).x,
        y: e.y
    }
}
,
s.prototype.boxToData = function(e) {

    return {

        xmin: e.xmin,
        xmax: e.xmax,
        ymin: e.ymin,
        ymax: e.ymax
    }
}
,
n = s;
function s(e) {

    this.shapeManager = e,
    this.pointMatrix = new i.default.Matrix
}
t.Json2d = n
}
