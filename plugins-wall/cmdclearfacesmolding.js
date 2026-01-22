/**
 * Module: CmdClearFacesMolding
 * Original ID: 129749
 * Exports: CmdClearFacesMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdClearFacesMolding = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(635589),
d = n(815362);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CmdClearFacesMolding = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t))._facesInfo = void 0,
        n._facesInfo = e,
        n
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e, t = this,
            n = HSApp.App.getApp().transManager.startSession(),
            i = p(this._facesInfo);
            try {

                var o = function() {

                    var n = e.value,
                    i = n.face,
                    o = n.moldingType,
                    r = i.getMolding(o)  ||  [],
                    l = [],
                    s = [];
                    i.roomInfos.forEach((function(e) {

                        l.push.apply(l, (0, a.default)(e.faces)), s.push.apply(s, (0, a.default)(e.beamFaces))
                    }));
                var c = Array.from(new Set(l)),
                g = Array.from(new Set(s));
                null  ==  c  ||  c.forEach((function(e) {

                    t._applyClearMoldingRequest(e, o)
                })), g  &&  r  &&  r.length  >=  0  &&  o   == =  u.HSCore.Model.MoldingTypeEnum.Cornice  &&  g.forEach((function(e) {

                var n = e.getMaster();
                if (n) {

                    var i = new d.Loop(n.profile),
                    a = n.parent;
                    if (a) {

                        var r, l = u.HSCore.Util.TgSlab.getLayerTopRoomPaths(a),
                        s = !0,
                        c = p(l);
                        try {

                            var g = function() {

                                var e = r.value,
                                t = new d.Loop(e.path.outer);
                                d.MathAlg.PositionJudge.loopToLoop(i, t)   == =  d.MathAlg.LoopLoopPositonType.IN  &&  n.profile.every((function(e) {

                                    return HSMath.MathAlg.PositionJudge.ptToLoop(e.getMidPt(), t).type   == =  HSMath.MathAlg.PtLoopPositonType.IN
                                }))  &&  (s = !1)
                        };
                    for (c.s(); !(r = c.n()).done;) g()
                } catch (e) {

                c.e(e)
            } finally {

            c.f()
        }
    s  &&  t._applyClearMoldingRequest(e, o)
}
}
}))
};
for (i.s(); !(e = i.n()).done;) o()
} catch (e) {

i.e(e)
} finally {

i.f()
}
n.commit()
}
}, {

key: "_applyClearMoldingRequest",
value: function(e, t) {

    var n = HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [void 0, e, t]);
    HSApp.App.getApp().transManager.commit(n)
}
}, {

key: "getDescription",
value: function() {

    return "清空房间线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
