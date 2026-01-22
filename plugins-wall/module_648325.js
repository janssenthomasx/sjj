/**
 * Module: module_648325
 * Original ID: 648325
 */

(e, t, n) => {

    var i = n(420799),
    a = n(684190),
    o = n(999944),
    r = n(126007),
    l = n(474653),
    s = n(713688),
    c = n(690294);

    function u(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return d(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var i = 0,
    a = function() {
    };
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function p(e, t, n) {

    return t = l(t),
    r(e, g() ? Reflect.construct(t, n  ||  [], l(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var h = function(e) {

    "use strict";

    function t(e, n) {

        var o;
        a(this, t),
        (o = p(this, t)).entity = e;
        var r = [],
        l = [];
        return e.roomInfos.forEach((function(e) {

            r.push.apply(r, i(e.faces)), l.push.apply(l, i(e.beamFaces))
        })),
    o.faces = Array.from(new Set(r)),
    o.beamFaces = Array.from(new Set(l)),
    o.wallMoldingType = n,
    o
}
return c(t, e),
o(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o, r = function(e, t, n) {

                var i = e.getMolding(t);
                if (i  &&  0  ! ==   i.length  ||  n) {

                    var a = this.mgr.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [n, e, t]);
                    this.append(a)
                }
        }.bind(this),
    c = function(e, t) {

        var n, i = e.entity.getMolding(t)  ||  [];
        null   == =  (n = e.faces)  ||  void 0   == =  n  ||  n.forEach((function(e) {

            r(e, t, i[0])
        })), e.beamFaces  &&  i  &&  i.length  >=  0  &&  t   == =  HSCore.Model.MoldingTypeEnum.Cornice  &&  e.beamFaces.forEach((function(e) {

        var n = e.getMaster();
        if (n) {

            var a = new HSMath.Loop(n.profile),
            o = n.parent;
            if (o) {

                var l, s = HSCore.Util.TgSlab.getLayerTopRoomPaths(o),
                c = !0,
                d = u(s);
                try {

                    var p = function() {

                        var e = l.value,
                        t = new HSMath.Loop(e.outer);
                        HSMath.MathAlg.PositionJudge.loopToLoop(a, t)   == =  HSMath.MathAlg.LoopLoopPositonType.IN  &&  n.profile.every((function(e) {

                            return HSMath.MathAlg.PositionJudge.ptToLoop(e.getMidPt(), t).type   == =  HSMath.MathAlg.PtLoopPositonType.IN
                        }))  &&  (c = !1)
                };
            for (d.s(); !(l = d.n()).done;) p()
        } catch (e) {

        d.e(e)
    } finally {

    d.f()
}
c  &&  r(e, t, i[0])
}
}
}));
var a = HSApp.App.getApp().geometryManager.getFaceRoomInfo(e.entity);
if (a  &&  i  &&  i.length > 0  &&  a.floor  &&  a.floor.instanceOf(HSConstants.ModelClass.NgFloor)  &&  a.floor.contents)
for (var o in a.floor.contents) {

    var l = a.floor.contents[o];
    if (l  &&  l.instanceOf(HSConstants.ModelClass.NgObstacle)) {

        var s = l.getMolding ? l.getMolding(t) : void 0;
        if (i[0]  &&  !i[0].isSameMolding(s)  ||  s  &&  !s.isSameMolding(i[0])) {

            var c = e.mgr.createRequest(HSFPConstants.RequestType.SetObstacleMolding, [i[0], l, t]);
            e.append(c)
        }
}
}
};
(void 0   == =  this.wallMoldingType ? (c(this, HSCore.Model.MoldingTypeEnum.Baseboard), c(this, HSCore.Model.MoldingTypeEnum.Cornice)) : c(this, this.wallMoldingType), this._subRequests.length  <=  0)  ||  (e = t, n = "onCommit", i = this, o = s(l(1 & (a = 3) ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([])
}
}])
}(HSCore.Transaction.Common.CompositeRequest);
e.exports = {

    ApplyToAllWallFaceMoldingRequest: h
}
}
