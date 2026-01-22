/**
 * Module: FillerManager
 * Original ID: 446
 * Exports: FillerManager
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FillerManager = void 0;
var i = n(2)
,
o = n(1);
a.prototype.clear = function() {

    var e = this;
    this.fillerData.forEach((function(t) {

        e.removeFiller((new i.PolyId).deserialize(t.pid), !0)
    }
))
}
,
a.prototype.createFiller = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = !1),
    this.host.avaiablePoly.forEach((function(n) {

        t.removeFiller(n.polyId, e);
        var r = t.host.usedPoly.every((function(e) {

            return !e.equalTo(n.polyId)
        }
));
(t.fillerData.some((function(e) {

    return e.pid.idx   == =  n.polyId.idx  &&  e.pid.pos   == =  n.polyId.pos
}
))  ||  r)  &&  t.create(n)
}
))
}
,
a.prototype.addFiller = function(e) {

    var t = this;
    if (!this.host.children.find((function(n) {

        return n instanceof o.Filler  &&  n.where   == =  t.host.type  &&  n.polygon.polyId.equalTo(e)
    }
))) {

    var n = this.host.avaiablePoly.find((function(t) {

        return t.polyId.equalTo(e)
    }
));
return this.create(n)
}
}
,
a.prototype.removeFiller = function(e, t) {

    var n = this;
    (t = void 0  ! ==   t  &&  t)  &&  -1  ! ==   (r = this.fillerData.findIndex((function(t) {

        return e.equalTo((new i.PolyId).deserialize(t.pid))
    }
)))  &&  this.fillerData.splice(r, 1);
var r = this.host.children.findIndex((function(t) {

    return t instanceof o.Filler  &&  t.where   == =  n.host.type  &&  t.polygon.polyId.equalTo(e)
}
));
return -1  ! ==   r  &&  this.host.children[r].remove(),
r
}
,
a.prototype.findFillerType = function(e) {

    var t = this.defaultType
    ,
    n = this.fillers.find((function(t) {

        return t.polygon.polyId.equalTo(e)
    }
));
return n ? n.type : t
}
,
a.prototype.changeType = function(e, t) {

    var n = this;
    e.forEach((function(e) {

        var r = n.fillerData.find((function(t) {

            return e.polyId.equalTo((new i.PolyId).deserialize(t.pid))
        }
));
r ? r.type = t : n.fillerData.push({

    pid: e.polyId,
    type: t
})
}
))
}
,
a.prototype.changeFillerType = function(e, t) {

    var n = this.fillerData.find((function(t) {

        return e.polyId.equalTo((new i.PolyId).deserialize(t.pid))
    }
))
,
r = {

    pid: e.polyId,
    type: t
};
if (!n  ||  n.type  ! ==   t)
return n = this.removeFiller(e.polyId, !0),
this.fillerData.push(r),
t = this.create(e),
-1  ! ==   n  &&  (r = this.host.children.pop(),
this.host.children.splice(n, 0, r)),
t
}
,
a.prototype.changeShadeFillerCount = function(e, t) {

    var n = this.fillerData.find((function(t) {

        return e.polyId.equalTo((new i.PolyId).deserialize(t.pid))  &&  t.type   == =  o.ShapeType.Shade
    }
));
if (n)
return this.removeFiller(e.polyId, !1),
n.mm.ct = t,
this.create(e)
}
,
a.prototype.changeShadeFillerWidth = function(e, t) {

    var n = this.fillerData.find((function(t) {

        return e.polyId.equalTo((new i.PolyId).deserialize(t.pid))  &&  t.type   == =  o.ShapeType.Shade
    }
));
if (n)
return this.removeFiller(e.polyId, !1),
n.mm.wd = t,
this.create(e)
}
,
a.prototype.mergeFiller = function() {

    var e = this
    ,
    t = []
    ,
    n = this._defaultType;
    this.fillerData.forEach((function(o) {

        var a, s, l = !1;
        try {

            for (var h = r(e.host.avaiablePoly), c = h.next(); !c.done  &&  "break"  ! ==   function(n) {

                return e.host.usedPoly.some((function(e) {

                    return e.equalTo(n.polyId)
                }
        )) ? "continue" : n.polyId.equalTo((new i.PolyId).deserialize(o.pid)) ? (t.push(o),
        l = !0,
        "break") : void 0
    }(c.value); c = h.next())
;
} catch (o) {

a = {

    error: o
}
} finally {

try {

    c  &&  !c.done  &&  (s = h.return)  &&  s.call(h)
} finally {

if (a)
throw a.error
}
}
l  ||  (n = o.type,
e.removeFiller((new i.PolyId).deserialize(o.pid)))
}
)),
this.host.avaiablePoly.forEach((function(r) {

    e.host.usedPoly.some((function(e) {

        return e.equalTo(r.polyId)
    }
))  ||  t.find((function(e) {

    return r.polyId.equalTo((new i.PolyId).deserialize(e.pid))
}
))  ||  t.push({

    pid: r.polyId,
    type: n
})
}
)),
this.fillerData = t
}
,
Object.defineProperty(a.prototype, "fillers", {

    get: function() {

        var e = this
        , t = [];
        return this.host.children.forEach((function(n) {

            n instanceof o.Filler  &&  n.where   == =  e.host.type  &&  t.push(n)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
a.prototype.toJSON = function() {

    return this.fillerData = this.fillers.map((function(e) {

        return e.toJSON()
    }
)),
{

    fls: this.fillerData
}
}
,
a.prototype.deserialize = function(e) {

    this.fillerData = e.fls
}
,
a.prototype.create = function(e) {

    var t,
    n;
    return this.fillerData.forEach((function(n) {

        (new i.PolyId).deserialize(n.pid).equalTo(e.polyId)  &&  (t = n)
    }
)),
n = t ? t.type : this._defaultType,
o.FillerCreator.Ins.create(t, this.host, e, n)
}
,
Object.defineProperty(a.prototype, "defaultType", {

    get: function() {

        return this._defaultType
    },
set: function(e) {

    this.fillerData.forEach((function(t) {

        t.type = e
    }
)),
this._defaultType = e
},
enumerable: !1,
configurable: !0
}),
n = a;
function a(e, t) {

    this.host = e,
    this._defaultType = t,
    this.fillerData = [],
    this.createFiller()
}
t.FillerManager = n
}
