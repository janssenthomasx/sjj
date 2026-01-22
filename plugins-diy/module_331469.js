/**
 * Module: module_331469
 * Original ID: 331469
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function u(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = g(this, t))._msg = void 0,
        i._content = void 0,
        i._node = void 0,
        i._newValue = void 0,
        i._content = e,
        i._msg = n,
        i._node = a.node,
        i._newValue = a.newValue,
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "doRequest",
        value: function() {

            switch (this._msg) {

                case "ceilingchangeend":
                if (this._node.onEnter) this._node.onEnter(this._node, this._newValue);
                else {

                    var e = this._getNodeById(this._node.eId);
                    if (!e  ||  !e.onEnter) return;
                    e.onEnter(e, this._newValue)
                }
            break;
            case "ceilingReset":
            if (this._node.onRightTitleClick) this._node.onRightTitleClick(this._node);
            else {

                var t = this._getNodeById(this._node.eId);
                if (!t  ||  !t.onRightTitleClick) return;
                t.onRightTitleClick(t)
            }
        break;
        case "rotationchangeend":
        this._content.setRotation(this._newValue);
        break;
        case "ceilingResetIncludeRotate":
        if (this._node.onRightTitleClick) this._node.onRightTitleClick(this._node);
        else {

            var n = this._getNodeById(this._node.eId);
            if (!n  ||  !n.onRightTitleClick) return;
            n.onRightTitleClick(n)
        }
    this._content.setRotation(0);
    break;
    case "onBoolInputDataChange":
    this._node.onEnter  &&  this._node.onEnter(this._node, this._newValue)
}
}
}, {

key: "onCommit",
value: function() {

    this.doRequest(), h(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), "rotationchangeend"   == =  this._msg  ||  "ceilingResetIncludeRotate"   == =  this._msg ? this._content.initCeilingDocument(this._content.parameters.roomLoop, !1) : this._content.constructBrep()
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), "rotationchangeend"   == =  this._msg  ||  "ceilingResetIncludeRotate"   == =  this._msg ? this._content.initCeilingDocument(this._content.parameters.roomLoop, !1) : this._content.constructBrep()
}
}, {

key: "_getNodeById",
value: function(e) {

    var t, n = function(a) {

        var o, i = u(a);
        try {

            for (i.s(); !(o = i.n()).done;) {

                var r = o.value;
                if (t) return;
                if (r.eId  &&  r.eId   == =  e) return void(t = r);
                r.children  &&  Array.isArray(r.children)  &&  r.children.length > 0  &&  n(r.children)
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
},
a = this._content.parameters.propertytree;
return n(null  ==  a ? void 0 : a.children), t
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
