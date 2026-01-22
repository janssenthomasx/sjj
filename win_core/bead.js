/**
 * Module: Bead
 * Original ID: 361
 * Exports: Bead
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Bead = void 0;
var a,
s = o(n(0)),
l = n(13),
h = n(2),
c = n(7),
u = n(1);
a = u.Shape,
i(p, a),
Object.defineProperty(p.prototype, "dragModify", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "usedPoly", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "avaiablePoly", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "inactive", {

    get: function() {

        return this.frameManager.bars.every((function(e) {

            return !e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
p.prototype.translate = function(e) {

    this.frameManager.translate(e)
}
,
p.prototype.highlight = function(e) {

    this.frameManager.bars.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
p.prototype.hitTest = function(e) {

    return this.frameManager.bars.some((function(t) {

        return t.hitTest(e)
    }
))
}
,
p.prototype.hitBar = function(e, t) {

    return e = this.frameManager.hitBar(e, t),
    e   == =  h.HitResult.All ? (t.eventBus.emit({

        type: c.EventType.bead_settings,
        payload: new c.BeadSettings(this, t)
    }),
h.HitResult.Bead) : e
}
,
p.prototype.updateFrame = function(e) {

    void 0   == =  e  &&  (e = !1),
    this.frameManager.recreateBars()
}
,
p.prototype.hideAssist = function() {

    this.frameManager.hideAssist()
}
,
p.prototype.findBarByPolyId = function(e) {

    return this.frameManager.bars.find((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
p.prototype.toJSON = function() {

    return {

        type: this.type,
        fm: this.frameManager.toJSON()
    }
}
,
p.prototype.deserialize = function(e) {

    e  &&  (this.frameManager.deserialize(e.fm),
    this.frameManager.recreated(this.polygon),
    this.add(this.borders)),
    this.borders.updatePoly()
}
,
i = p;
function p(e) {

    var t = a.call(this, u.ShapeType.Bead, e.polygon)  ||  this;
    return t.innerPoly = [],
    t.offvec = s.default.vector(),
    e.add(t),
    t.frameManager = new l.FrameManager(t),
    t.borders = new u.Border(t),
    t.borders.updatePoly(),
    t
}
t.Bead = i
}
