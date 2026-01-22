/**
 * Module: Parameter
 * Original ID: 321465
 * Exports: Parameter, InstanceData, Entity, DefaultSubType, DataType, BomData, AllSubType
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Parameter = t.InstanceData = t.Entity = t.DefaultSubType = t.DataType = t.BomData = t.AllSubType = void 0,
t.verifyEntity = h;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944));

function l(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return c(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? c(e, t) : void 0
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

function c(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}
var s = t.DefaultSubType = "default",
u = t.AllSubType = "*",
d = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.type = void 0, this.subType = void 0, this.rootEntities = void 0, this.entityIds = new Set
    }), [{

        key: "setEntities",
        value: function(e, t) {

            var a = this;
            this.rootEntities = e.filter((function(e) {

                return e.legal
            })), this.entityIds = new Set;
        var n, r = l(this.rootEntities);
        try {

            for (r.s(); !(n = r.n()).done;) {

                var o = n.value;
                o.legal  &&  (o.traverse((function(e) {

                    return h(e)
                })), o.traverse((function(e) {

                return a.entityIds.add(e.getId()), t.set(e.getId(), e), !0
            })))
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
}
}, {

key: "contain",
value: function(e) {

    return e instanceof g ? this.entityIds.has(e.getId()) : this.entityIds.has(e)
}
}, {

key: "getBusinessType",
value: function() {

    return {

        type: this.type,
        subType: this.subType
    }
}
}])
}(),
p = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.items = [], this.rootEntities = [], this.entityMap = new Map
    }), [{

        key: "addBusinessEntities",
        value: function(e, t, a) {

            var n, o, i = l(this.items);
            try {

                for (i.s(); !(o = i.n()).done;) {

                    var c = o.value;
                    if (c.type   == =  e  &&  c.subType   == =  t) return void c.setEntities(a, this.entityMap)
                }
        } catch (e) {

        i.e(e)
    } finally {

    i.f()
}
var s = new d;
s.type = e, s.subType = t, s.setEntities(a, this.entityMap), this.items.push(s), (n = this.rootEntities).push.apply(n, (0, r.default)(a))
}
}, {

key: "getItems",
value: function(e) {

    var t, a = [],
    n = e  &&  e.exclude ? e.exclude : [],
    r = e  &&  e.include ? e.include : void 0,
    o = l(this.items);
    try {

        var i = function() {

            var e = t.value,
            o = e.getBusinessType();
            if (n.length > 0  &&  n.some((function(e) {

                return f(o, e)
            }))) return 1;
        r ? r.some((function(e) {

            return f(o, e)
        }))  &&  a.push(e) : a.push(e)
};
for (o.s(); !(t = o.n()).done;) i()
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a
}
}, {

key: "getEntities",
value: function(e) {

    var t, a = [],
    n = l(this.getItems(e));
    try {

        for (n.s(); !(t = n.n()).done;) {

            var o = t.value;
            a.push.apply(a, (0, r.default)(o.rootEntities))
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
return a
}
}, {

key: "getEntityBusinessType",
value: function(e) {

    var t, a = l(this.items);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var n = t.value;
            if (n.contain(e)) return n.getBusinessType()
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
}
}])
}();

function f(e, t) {

    if (e.type   == =  t.type) {

        var a = t.subType ? t.subType : s;
        if (a   == =  u) return !0;
        if (a   == =  e.subType) return !0
    }
return !1
}
t.BomData = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.collection = new p
    }), [{

        key: "addBusinessEntities",
        value: function(e, t) {

            var a = e.type,
            n = e.subType,
            r = void 0   == =  n ? s : n;
            this.collection.addBusinessEntities(a, r, t)
        }
}, {

key: "getEntity",
value: function(e) {

    return this.collection.entityMap.get(e)
}
}, {

key: "getBusinessEntities",
value: function(e) {

    var t = [];
    return this.collection.items.forEach((function(a) {

        a.type  ! ==   e.type  ||  e.subType  &&  a.subType  ! ==   e.subType  ||  t.push.apply(t, (0, r.default)(a.rootEntities))
    })), t
}
}, {

key: "isEntityMatchOption",
value: function(e, t) {

    return !t  ||  (!(t.include  ||  t.exclude  &&  t.exclude.length)  ||  this.collection.getItems(t).some((function(t) {

        return t.contain(e)
    })))
}
}, {

key: "getRootEntities",
value: function() {

    return this.collection.rootEntities
}
}])
}();
var m = t.DataType = function(e) {

    return e[e.Unknown = 0] = "Unknown",
    e[e.String = 1] = "String",
    e[e.Boolean = 2] = "Boolean",
    e[e.Int = 3] = "Int",
    e[e.Number = 4] = "Number",
    e[e.Object = 5] = "Object",
    e[e.ArrayPoint2D = 6] = "ArrayPoint2D",
    e[e.ArrayPoint3D = 7] = "ArrayPoint3D",
    e[e.StringArray = 8] = "StringArray",
    e[e.NumberArray = 9] = "NumberArray",
    e
}({
}),
g = (t.Parameter = (0, i.default)((function e(t, a) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : m.Unknown;
    (0, o.default)(this, e), this.name = void 0, this.value = void 0, this.type = void 0, this.name = t, this.type = n, this.value = a
})), t.InstanceData = function() {

return (0, i.default)((function e(t) {

    (0, o.default)(this, e), this.id = void 0, this.parameters = new Map, this.id = t
}), [{

    key: "addParameter",
    value: function(e) {

        var t = this;
        this.parameters.set(e.name, e);
        for (var a = arguments.length, n = new Array(a > 1 ? a - 1 : 0), r = 1; r < a; r++) n[r - 1] = arguments[r];
        n.forEach((function(e) {

            return t.parameters.set(e.name, e)
        }))
}
}, {

key: "getParameter",
value: function(e) {

    return this.parameters.get(e)
}
}, {

key: "getParameterValue",
value: function(e) {

    var t = this.getParameter(e);
    if (t) return t.value
}
}])
}(), t.Entity = function() {

function e() {

    (0, o.default)(this, e), this._prefix = "", this._parent = void 0, this.children = [], this._instance = void 0, this._type = void 0, this._category = void 0, this.legal = !0, this.errorMsg = ""
}
return (0, i.default)(e, [{

        key: "traverse",
        value: function(e) {

            if (e(this)) {

                var t, a = l(this.children);
                try {

                    for (a.s(); !(t = a.n()).done;) {

                        t.value.traverse(e)
                    }
            } catch (e) {

            a.e(e)
        } finally {

        a.f()
    }
}
}
}, {

key: "setPrefix",
value: function(e) {

    this._prefix = e
}
}, {

key: "prefix",
get: function() {

    return this._prefix
}
}, {

key: "setParent",
value: function(e) {

    this._parent = e
}
}, {

key: "getParent",
value: function() {

    return this._parent
}
}, {

key: "setInstanceData",
value: function(e) {

    this._instance = e
}
}, {

key: "instance",
get: function() {

    return this._instance
}
}, {

key: "setType",
value: function(e) {

    this._type = e
}
}, {

key: "type",
get: function() {

    return this._type
}
}, {

key: "setCategory",
value: function(e) {

    this._category = e
}
}, {

key: "category",
get: function() {

    return this._category
}
}, {

key: "addChild",
value: function(e) {

    for (var t, a = this, n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    (t = this.children).push.apply(t, [e].concat(r)), [e].concat(r).forEach((function(e) {

        return e.setParent(a)
    }))
}
}, {

key: "setChildren",
value: function(e) {

    this.children.length = 0, e.length  &&  this.addChild.apply(this, (0, r.default)(e))
}
}, {

key: "removeFromParent",
value: function() {

    this.getParent()  &&  this.getParent().removeChild(this)
}
}, {

key: "removeChild",
value: function(e) {

    var t = this.children.findIndex((function(t) {

        return t   == =  e
    }));
- 1  ! ==   t  &&  (this.children.splice(t, 1), e.setParent(void 0))
}
}, {

key: "getChildren",
value: function() {

    return this.children
}
}, {

key: "getId",
value: function() {

    return this.prefix + this.instance.id
}
}, {

key: "getInstanceId",
value: function() {

    return this.instance.id
}
}, {

key: "getParameterValue",
value: function(e) {

    return this.instance.getParameterValue(e)
}
}, {

key: "clone",
value: function(t) {

    var a = new e;
    return a.setInstanceData(this.instance), a.setType(this.type), a.setCategory(this.category), t  &&  this.children.forEach((function(e) {

        return a.addChild(e.clone(t))
    })), a
}
}])
}());

function h(e) {

    return !!e.legal  ||  (e.removeFromParent(), !1)
}
}
