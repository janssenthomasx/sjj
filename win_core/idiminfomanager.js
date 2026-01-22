/**
 * Module: IDimInfoManager
 * Original ID: 108
 * Exports: IDimInfoManager
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IDimInfoManager = t.dimModeEnum = void 0;
var r,
i = n(1),
o = n(1);
function a(e) {

    this.view = e,
    this._mode = r.normal
}
(n = r = t.dimModeEnum  ||  (t.dimModeEnum = {
})).normal = "normal",
n.calculate = "calculate",
n.order = "order",
Object.defineProperty(a.prototype, "mode", {

    get: function() {

        return this._mode
    },
set: function(e) {

    e  ! ==   this._mode  &&  (e   == =  r.calculate  &&  (this.initDimName(),
    this.view.mometoManager.checkPoint()),
    this._mode = e,
    this.view.shapeManager.shapem.forEach((function(e) {

        e instanceof i.ThreedArcFrame  &&  (e.updatePoly(),
        e.draw(e.view))
    }
)),
this.view.centerShapes())
},
enumerable: !1,
configurable: !0
}),
a.prototype.initDimName = function() {

    var e = this
    ,
    t = this.IDimInfos;
    t.forEach((function(n) {

        return e.initName(n, t)
    }
))
}
,
a.prototype.getIDimInfoValue = function(e) {

    var t = this.IDimInfos.find((function(t) {

        return t.name   == =  e
    }
));
return void 0   == =  t ? 0 : t.value
}
,
a.prototype.updateDimByName = function(e, t) {

    ""  ! ==   e.trim()  &&  (t  <=  0  ||  this.IDimInfos.filter((function(t) {

        return t.name   == =  e
    }
)).forEach((function(e) {

    e.dimShow  &&  e.applyDiff(t)
}
)))
}
,
a.prototype.initName = function(e, t) {

    e.name = e.name.trim(),
    ""   == =  e.name  &&  (e instanceof o.ExtraDim ? e.name = this.getName("e", e, t) : e instanceof o.DimInfo ? (e.type  ! ==   o.DimType.Line  &&  e.type  ! ==   o.DimType.Chord  ||  (e.name = this.getName("f", e, t)),
    e.type   == =  o.DimType.Mullion  &&  (e.name = this.getName("m", e, t)),
    e.type   == =  o.DimType.MullionProjection  &&  (e.name = this.getName("p", e, t)),
    e.type   == =  o.DimType.InnerMullion  &&  (e.name = this.getName("i", e, t)),
    e.type   == =  o.DimType.InnerSpace  &&  (e.name = this.getName("s", e, t))) : e instanceof i.TextDim ? e.name = this.getName("t", e, t) : e.name = this.getName("h", e, t))
}
,
Object.defineProperty(a.prototype, "IDimInfos", {

    get: function() {

        var e = new Set;
        return this.view.shapeManager.shapem.forEach((function(t) {

            t.getIDimInfo(!0).forEach((function(t) {

                return e.add(t)
            }
    ))
}
)),
this.view.shapeManager.walls.forEach((function(t) {

    return t.dims.forEach((function(t) {

        return e.add(t)
    }
))
}
)),
this.view.shapeManager.couples.forEach((function(t) {

    return e.add(t.dimForWidth)
}
)),
Array.from(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "visualIDimInfos", {

    get: function() {

        var e = [];
        return this.IDimInfos.filter((function(e) {

            return e.dimShow  &&  0 < e.value
        }
)).forEach((function(t) {

    0  <=  e.findIndex((function(e) {

        return e.name   == =  t.name
    }
))  ||  (t.value = Math.round(100 * t.value) / 100,
e.push(t))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
a.prototype.getName = function(e, t, n) {

    if (""  ! ==   t.name)
    return t.name;
    var r = new RegExp(e + "(\\d+)")
    ,
    i = (n = n.filter((function(e) {

        return r.test(e.name)
    }
)),
0);
return n.forEach((function(e) {

    e = +r.exec(e.name)[1],
    i < e  &&  (i = e)
}
)),
"" + e + (i + 1)
}
,
n = a,
t.IDimInfoManager = n
}
