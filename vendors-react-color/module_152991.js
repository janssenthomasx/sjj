/**
 * Module: module_152991
 * Original ID: 152991
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(929216)),
o = r(n(447006)),
i = n(880593),
l = function() {

    function e() {

        (0, a.default)(this, e),
        this.list = []
    }
return (0, o.default)(e, [{

        key: "set",
        value: function(e, t) {

            var n = this.list.findIndex((function(t) {

                return (0, i.matchNamePath)(t.key, e)
            }));
        - 1  ! ==   n ? this.list[n].value = t : this.list.push({

            key: e,
            value: t
        })
}
}, {

key: "get",
value: function(e) {

    var t = this.list.find((function(t) {

        return (0, i.matchNamePath)(t.key, e)
    }));
return t  &&  t.value
}
}, {

key: "update",
value: function(e, t) {

    var n = t(this.get(e));
    n ? this.set(e, n) : this.delete(e)
}
}, {

key: "delete",
value: function(e) {

    this.list = this.list.filter((function(t) {

        return !(0, i.matchNamePath)(t.key, e)
    }))
}
}, {

key: "map",
value: function(e) {

    return this.list.map(e)
}
}, {

key: "toJSON",
value: function() {

    var e = {
    };
return this.map((function(t) {

    var n = t.key,
    r = t.value;
    return e[n.join(".")] = r, null
})), e
}
}]),
e
}();
t.default = l
}
