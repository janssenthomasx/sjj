/**
 * Module: NewDiyStrategy
 * Original ID: 457101
 * Exports: NewDiyStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NewDiyStrategy = void 0;
var a = i(n(796219)),
r = i(n(751224)),
o = i(n(797560)),
s = i(n(684190)),
l = i(n(999944)),
u = i(n(126007)),
c = i(n(474653)),
d = i(n(690294)),
p = n(232173),
f = i(n(85093));

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function g(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function y(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var m = Symbol("undoredoDataSymbol");
t.NewDiyStrategy = function(e) {

    function t() {

        var e;
        return (0, s.default)(this, t),
        (e = y(this, t)).type = "NewDiyStrategy",
        e
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            if (!(e.entity instanceof HSCore.Model.CustomizedPMInstanceModel)) return !1;
            var t = e.entity,
            n = e.meshId,
            i = this._getPaveInfo(e);
            return !1  ! ==   i  &&  (i  ||  this._getMaterialInfo(t, n))
        }
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = (e.meshName, e.meshId);
    if (e.entity instanceof HSCore.Model.CustomizedPMInstanceModel) {

        var i = this._getPaveInfo(e);
        if (i) return i;
        var a = this._getMaterialInfo(t, n);
        if (a) {

            var r = g(g({
            }, a), {
        }, {

        textureURI: a.texture
    });
return "blend"   == =  (null  ==  a ? void 0 : a.colorMode)  &&  (r.blendColor = a.color, delete r.color), r.seekId  ||  (r.seekId = "local"), {

    materialData: HSCore.Material.MaterialData.create(r)
}
}
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    return e.entity instanceof HSCore.Model.CustomizedPMInstanceModel
}
}, {

key: "apply",
value: (n = (0, r.default)(a.default.mark((function e(t, n) {

    var i;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, p.addMaterialToNewDiy)(n, t);
            case 1:
            (i = e.sent)  &&  (t[m] = i);
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "getUndoData",
value: function(e) {
}
}, {

key: "getRedoData",
value: function(e) {
}
}, {

key: "undo",
value: function(e, t) {

    var n;
    (0, p.updateCustomizedPMInstanceModel)(e.entity, null   == =  (n = e[m])  ||  void 0   == =  n ? void 0 : n.oldValue)
}
}, {

key: "redo",
value: function(e, t) {

    var n;
    (0, p.updateCustomizedPMInstanceModel)(e.entity, null   == =  (n = e[m])  ||  void 0   == =  n ? void 0 : n.newValue)
}
}, {

key: "_getMaterialInfo",
value: function(e, t) {

    var n;
    return null   == =  (n = e.materialMap)  ||  void 0   == =  n ? void 0 : n.get(t)
}
}, {

key: "_getPaveInfo",
value: function(e) {

    return (0, p.getNewDiyPaveInfo)(e)
}
}]);
var n
}(f.default)
}
