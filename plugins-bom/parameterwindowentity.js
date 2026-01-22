/**
 * Module: ParameterWindowEntity
 * Original ID: 104424
 * Exports: ParameterWindowEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParameterWindowEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(116057),
p = a(896049),
f = a(377347);

function m(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function h(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.ParameterWindowEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            if (e.parameters.showPocket) {

                var t, a = m(e.getWindowPockets());
                try {

                    for (a.s(); !(t = a.n()).done;) {

                        var n = t.value;
                        this.addChild((new p.ParameterWindowPocketEntity).accept(n))
                    }
            } catch (e) {

            a.e(e)
        } finally {

        a.f()
    }
}
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, d.genEntityTypeFromContent)(e)), this.setCategory((0, d.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, d.genInstanceDataFromContent)(e),
    a = {

        height: e.parameters.height,
        sideA: e.parameters.sideA,
        sideB: e.parameters.sideB,
        sideC: e.parameters.sideC,
        sideD: e.parameters.sideD
    };
t.addParameter(new u.Parameter("parameters", a, u.DataType.Object), new u.Parameter("layerId", e.parent  &&  e.parent.id, u.DataType.String), new u.Parameter("isBelongTwoRooms", (0, d.checkBelongTwoRooms)(e), u.DataType.Boolean));
var n = e.getHost(),
r = f.HSApp.App.getApp().geometryManager.getWallRoomsInfo(n),
o = r[0]  &&  r[0].floor.id;
return t.addParameter(new u.Parameter("roomId", o, u.DataType.String)), t.addParameter(new u.Parameter("hostId", e.getHost()  &&  e.getHost().id, u.DataType.String)), t
}
}])
}(s.AcceptEntity)
}
