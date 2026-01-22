/**
 * Module: module_914054
 * Original ID: 914054
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return r = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }  ||  function(e, t) {

    for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n])
}, r(e, t)
}, function(e, t) {

if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

function n() {

    this.constructor = e
}
r(e, t), e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype, new n)
}),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
};
Object.defineProperty(t, "__esModule", {

    value: !0
});
var a = o(n(304883)),
u = o(n(791954)),
s = o(n(691952)),
l = n(222407),
c = n(11235),
f = o(n(493180)),
d = function(e) {

    function t() {

        var t = null  ! ==   e  &&  e.apply(this, arguments)  ||  this;
        return t.id = s.default(8),
        t.hasCreated = !1,
        t.imgFile = new f.default,
        t.defaultConfig = {

            zIndex: 1
        },
    t.editor = null,
    t.__hook__run = function(e, t, n) {

        void 0   == =  e  &&  (e = []),
        void 0   == =  t  &&  (t = []),
        e.forEach((function(e, r) {

            if (e in n  &&  "function"  ==  typeof n[e]  &&  t[r]) n[e].apply(n[e], t[r]);
            else if (/^(\w+\.\w+)+$/.test(e)  &&  t[r]) {

                var i = e.split("."),
                o = [],
                a = n;
                i.forEach((function(e) {

                    o.push(a), a = a[e]
                })), o.push(a), "function"  ==  typeof a ? a.apply(o[o.length - 2], t[r]) : "function"  ==  typeof t[r]  &&  t[r].apply(t[r], o)
        }
}))
},
t.setDefaultConfigByProps = function() {

    var e = t.props,
    n = e.placeholder,
    r = e.onChange,
    i = e.onFocus,
    o = e.onBlur,
    a = e.linkImgCallback,
    u = e.onlineVideoCallback,
    s = e.localBlobImg;
    n  &&  (t.defaultConfig.placeholder = n),
    r  &&  (t.defaultConfig.onchange = r),
    i  &&  (t.defaultConfig.onfocus = i),
    o  &&  (t.defaultConfig.onblur = o),
    a  &&  (t.defaultConfig.linkImgCallback = a),
    u  &&  (t.defaultConfig.onlineVideoCallback = u),
    s  &&  (t.defaultConfig.customUploadImg = function(e, n) {

        e.forEach((function(e) {

            var r = URL.createObjectURL(e);
            t.imgFile.saveImgFiles(r, e), n(r)
        }))
})
},
t.changeCreatedFlag = function(e) {

    return t.hasCreated = e
},
t.created = function() {

    return t.changeCreatedFlag(!0)
},
t.destroyed = function() {

    return t.changeCreatedFlag(!1)
},
t.isCreated = function() {

    return !0   == =  t.hasCreated
},
t
}
return i(t, e),
t.prototype.componentDidUpdate = function(e) {

    var t = e.value;
    l.isEqualString(t, this.props.value)  ||  this.setContentByHTMLString(this.props.value)
},
t.prototype.componentDidMount = function() {

    try {

        this.init(),
        this.create()
    } catch (e) {

    console.error("[ReactWEdtior Error]: " + e)
}
},
t.prototype.componentWillUnmount = function() {

    this.editor  &&  this.editor.destroy()
},
t.prototype.__before__instanced = function() {

    var e = this.props.globalHook,
    t = void 0   == =  e ? {
    } : e,
n = Object.keys(t),
r = Object.values(t);
this.__hook__run(n, r, u.default)
},
t.prototype.__after__instanced = function() {

    if (this.check()) {

        var e = this.props.instanceHook,
        t = void 0   == =  e ? {
        } : e,
    n = Object.keys(t),
    r = Object.values(t);
    this.__hook__run(n, r, this.editor)
}
},
t.prototype.init = function() {

    document.getElementById("editor-" + this.id) ? (this.__before__instanced(), this.editor = new u.default("#editor-" + this.id), this.__after__instanced(), this.setDefaultConfigByProps(), this.setConfig(this.defaultConfig)) : console.error("[ReactWEdtior Error]: dom is not found")
},
t.prototype.check = function() {

    return !!this.editor  ||  (console.error("[ReactWEdtior Error]: editor not found"), !1)
},
t.prototype.create = function(e) {

    void 0   == =  e  &&  (e = {
    });
var t = this.props,
n = t.config,
r = t.defaultValue;
this.check()  &&  (this.setConfig(n), this.extend(e), this.editor.create(), this.created(), this.setContentByHTMLString(r))
},
t.prototype.extend = function(e, t) {

    var n = this;
    if (void 0   == =  e  &&  (e = {
    }), void 0   == =  t  &&  (t = []), this.check()) {

    var r = Object.keys(this.editor).concat(t  ||  []);
    l.difference(Object.keys(e), r).forEach((function(t) {

        return n.editor[t] = e[t]
    }))
}
},
t.prototype.destroy = function() {

    this.isCreated() ? (this.editor.destroy(), this.editor = null, this.destroyed()) : console.error("[ReactWEdtior Error]: editor has not created, don't destroy.")
},
t.prototype.setConfig = function(e) {

    e  &&  (this.editor.config = Object.assign(this.editor.config, e));
    var t = this.props.languages;
    t  &&  !l.isEmpty(t)  &&  (this.editor.config.languages = Object.assign(this.editor.config.languages, t))
},
t.prototype.setContentByHTMLString = function(e) {

    if (this.isCreated()  ||  console.error("[ReactWEdtior Error]: editor has not created"), this.check()) try {

        this.editor.txt.html(e)
    } catch (e) {

    console.error("[ReactWEdtior Error]: " + e)
}
},
t.prototype.replaceHTMLImgBlobURL = function(e, t) {

    return c.replaceHTMLImgBlobURL(e, this.imgFile.getAllImgFiles(), t)
},
t.prototype.render = function() {

    var e = this.props,
    t = e.style,
    n = e.className;
    return a.default.createElement("div", {

        style: t,
        className: n,
        id: "editor-" + this.id
    })
},
t
}(a.default.PureComponent);
t.default = d
}
