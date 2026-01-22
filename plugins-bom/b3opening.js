/**
 * Module: B3Opening
 * Original ID: 915847
 * Exports: B3Opening
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Opening = void 0;
var r = n(a(420799)),
o = n(a(797560)),
i = n(a(684190)),
l = n(a(999944)),
c = n(a(126007)),
s = n(a(474653)),
u = n(a(690294)),
d = a(44e4),
p = a(263151),
f = a(308594),
m = a(826953),
g = a(392459),
h = a(210522),
y = a(435742);

function v(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function b(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : v(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function _(e, t, a) {

    return t = (0, s.default)(t),
    (0, c.default)(e, C() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.B3Opening = function(e) {

    function t() {

        return (0, i.default)(this, t),
        _(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = this,
            a = {
            };
        a.entity = (0, p.turnEntityToBom3Entity)(e), (0, p.setObjectParameterValues)(a, e, {

            arcHole: "arcHole",
            hostId: "hostId"
        });
    var n = this.context.dbApi.findAll(e.children, new f.PocketPredicate);
    if (n.length  &&  (a.moldings = n.map((function(e) {

        return new m.B3Pocket(t.context).buildBom3Data(e)
    }))), (new f.ParametricWindowPredicate).execute(e)  ||  (new f.ParametricOpeningPredicate).execute(e)) {

    var o = this.context.dbApi.findAll(e.children, new f.ParametricPocketPredicate).map((function(e) {

        return new g.B3ParametricPocket(t.context).buildBom3Data(e)
    }));
o.length > 0  &&  (a.moldings = o)
}
a.faces = this.context.dbApi.findAll(e.children, new f.FacePredicate).filter((function(e) {

    var t = e.getParameterValue("type");
    return !t  ||  "side"   == =  t
})).map((function(e) {

return new h.B3Face(t.context).buildBom3Data(e)
}));
var i = a.faces.filter((function(t) {

    return t.entity.instance.id   == =  e.instance.getParameterValue("stoneFaceId")
}));
if (i.length > 0  &&  (i = i.map((function(e) {

    var t, a;
    e.entity.instance.id  +=  "-stone";
    var n = {

        entity: b(b({
        }, e.entity), {
    }, {

    category: {

        seekId: "6d15a4da-b6c2-40ef-a88c-309edc84b26c",
        aliModelId: "59504110",
        categoryType: "972cba12-99d7-4546-8639-63c2f41e987f",
        displayName: "过门石",
        textureUrl: ""
    }
}),
material: null   == =  (t = e["2D"])  ||  void 0   == =  t  ||  null   == =  (t = t.sketches[0])  ||  void 0   == =  t  ||  null   == =  (t = t.regions[0])  ||  void 0   == =  t  ||  null   == =  (t = t.paveInfo)  ||  void 0   == =  t ? void 0 : t.material[0],
side: "inner",
length: Math.max.apply(Math, (0, r.default)((null   == =  (a = e.entity)  ||  void 0   == =  a  ||  null   == =  (a = a.instance)  ||  void 0   == =  a ? void 0 : a.size)  ||  [0]))
};
return n.material  &&  n.material.category  &&  (n.material.category.attributeId = "attr-Quantity-Calculation-Material"), n
})), a.stones = i), (new f.OpeningPredicate).execute(e)  ||  (new f.ParametricOpeningPredicate).execute(e)  ||  (new f.ParametricWindowPredicate).execute(e)) {

var l = this.context.dbApi.findAll(e.children, new f.NParametricWindowSillPredicate).map((function(e) {

    return new y.B3Stone(t.context).buildBom3Data(e)
}));
l.length > 0  &&  (a.stones = l)
}
return a
}
}])
}(d.B3Entity)
}
