/**
 * Module: DrawingSummary
 * Original ID: 294
 * Exports: DrawingSummary
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DrawingSummary = void 0;
var o = n(1);
Object.defineProperty(a.prototype, "framesCount", {

    get: function() {

        return this.frames.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "glassSashesCount", {

    get: function() {

        return this.sashes.filter((function(e) {

            return e.type   == =  o.ShapeType.Sash
        }
)).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "screenSashesCount", {

    get: function() {

        return this.sashes.filter((function(e) {

            return e.type   == =  o.ShapeType.Screen
        }
)).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "theftsCount", {

    get: function() {

        return this.frames.map((function(e) {

            return e.sashManager.thefts
        }
)).flat().length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "fixedGlassesCount", {

    get: function() {

        return this.frames.map((function(e) {

            return e.mulManager.fillerManager.fillers.filter((function(e) {

                return e instanceof o.Glass
            }
    ))
}
)).flat().length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "connectorsCount", {

    get: function() {

        return this.couples.filter((function(e) {

            return e instanceof o.Connector
        }
)).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "cornerJoinersCount", {

    get: function() {

        return this.couples.filter((function(e) {

            return e instanceof o.CornerJoiner
        }
)).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "all", {

    get: function() {

        return [{

                name: "外框数量",
                value: this.framesCount
            }, {

            name: "玻扇数量",
            value: this.glassSashesCount
        }, {

        name: "纱扇数量",
        value: this.screenSashesCount
    }, {

    name: "防盗框数量",
    value: this.theftsCount
}, {

name: "固玻数量",
value: this.fixedGlassesCount
}, {

name: "连接件数量",
value: this.connectorsCount
}, {

name: "转角数量",
value: this.cornerJoinersCount
}]
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "frames", {

    get: function() {

        return this.shapeManager.shapem
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "couples", {

    get: function() {

        return this.shapeManager.couples
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "sashes", {

    get: function() {

        return this.frames.map((function(e) {

            return i(e.sashManager.sashes, e.sashManager.doubleSashes.map((function(e) {

                return e.sashes
            }
    )).flat(), e.sashManager.slides.map((function(e) {

        return e.sashes
    }
)).flat(), e.sashManager.folds.map((function(e) {

    return e.sashes
}
)).flat())
}
)).flat()
},
enumerable: !1,
configurable: !0
}),
n = a;
function a(e) {

    this.shapeManager = e
}
t.DrawingSummary = n
}
