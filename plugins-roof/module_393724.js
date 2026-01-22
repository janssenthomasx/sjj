/**
 * Module: module_393724
 * Original ID: 393724
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
l = n(635589);
n(523697);
t.default = function() {

    return (0, i.default)((function e(t, n) {

        var a = this;
        (0, o.default)(this, e), this.context = void 0, this.inputContainer = void 0, this.input = void 0, this.roof = void 0, this._name = void 0, this._curValue = void 0, this._min = void 0, this._max = void 0, this._onMousemove = function() {

            a.inputContainer  &&  (a.inputContainer.classList.contains("move")  ||  a.inputContainer.classList.add("move"))
        }, this._onMouseout = function() {

        a.inputContainer  &&  a.inputContainer.classList.contains("move")  &&  a.inputContainer.classList.remove("move")
    }, this._onFocus = function() {

    var e;
    a.inputContainer  &&  (a.inputContainer.classList.contains("focus")  ||  a.inputContainer.classList.add("focus"), null   == =  (e = a.input)  ||  void 0   == =  e  ||  e.select())
}, this._onChange = function() {

var e, t = null   == =  (e = a.input)  ||  void 0   == =  e ? void 0 : e.value;
if (a._checkValue(t)) {

    var n = parseFloat(t);
    if (n  ! ==   a._curValue) {

        var r = HSApp.App.getApp().cmdManager,
        o = r.createCommand(HSFPConstants.CommandType.ChangeRoofParam, [a.roof, [{

                    name: a._name,
                    value: n,
                    oldValue: a._curValue
                }]]);
    r.execute(o), a._curValue = n
}
} else if (a.input) {

var i = a._curValue + "";
t  ! ==   i  &&  (a.input.value = i, a._onInput())
}
}, this._onBlur = function() {

a._onChange()
}, this._onInput = function() {

var e, t = null   == =  (e = a.input)  ||  void 0   == =  e ? void 0 : e.value;
a._checkValue(t) ? (a.inputContainer.classList.contains("error")  &&  a.inputContainer.classList.remove("error"), a.inputContainer.classList.contains("focus")  ||  a.inputContainer.classList.add("focus")) : (a.inputContainer.classList.contains("focus")  &&  a.inputContainer.classList.remove("focus"), a.inputContainer.classList.contains("error")  ||  a.inputContainer.classList.add("error"))
}, this.context = t, this.roof = n.roof, this._name = n.name, this._curValue = n.value, this._min = n.min, this._max = n.max
}), [{

    key: "_changeInputVisibility",
    value: function() {

        var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
        this.inputContainer  &&  (this.inputContainer.style.visibility = e ? "visible" : "hidden")
    }
}, {

key: "_checkValue",
value: function(e) {

    if (void 0   == =  e) return !1;
    var t = parseFloat(e);
    return !_.isNaN(t)  &&  ((t + "").length   == =  e.length  &&  (t  >=  this._min  &&  t  <=  this._max))
}
}, {

key: "_onKeydown",
value: function(e) {

    9   == =  e.keyCode  &&  e.preventDefault()
}
}, {

key: "_createDom",
value: function() {

    var e, t;
    this.inputContainer = function(e) {

        if (e) {

            var t, n = null   == =  (t = e.hscanvas)  ||  void 0   == =  t ? void 0 : t.domElement.parentNode;
            if (n) {

                var a = document.createElement("div");
                a.classList.add("angle-input-gizmo-container"), a.setAttribute("oncontextmenu", "return false;
                ");
                var r = document.createElement("div");
                return r.appendChild(document.createTextNode("°")), r.classList.add("angle-input-gizmo-suffix"), a.appendChild(r), n.appendChild(a), a
            }
    }
}(this.context), this.inputContainer  &&  (this.input = (e = this._curValue + "", (t = document.createElement("input")).setAttribute("autocomplete", "off"), t.value = e, t), this.input.addEventListener("mousemove", this._onMousemove), this.input.addEventListener("mouseout", this._onMouseout), this.input.addEventListener("focus", this._onFocus), this.input.addEventListener("change", this._onChange), this.input.addEventListener("input", this._onInput), this.input.addEventListener("blur", this._onBlur), this.input.addEventListener("keydown", this._onKeydown), this.inputContainer.appendChild(this.input))
}
}, {

key: "getLineIndex",
value: function() {

    return "angleA"   == =  this._name ? 3 : "angleB"   == =  this._name ? 1 : void 0
}
}, {

key: "updatePosition",
value: function() {

    if (this.inputContainer  &&  this.roof.parameters.roomLoop) {

        var e = this.roof.parameters.roomLoop.clone().scale(.001).getAllCurves()[this.getLineIndex()];
        if (e  &&  e.isLine2d()) {

            var t = .001 * (l.HSCore.Util.Roof.getRoofParamNodes(this.roof).find((function(e) {

                return "offset"   == =  e.name
            })).value  ||  0),
        n = l.HSCore.Util.Layer.getAltitude(this.roof.getUniqueParent()) + .001 * (this.roof.parameters.roomHeight  ||  0),
        a = e.getDirection(),
        r = e.getMidPt(),
        o = new s.Vector2(a.y, -a.x).multiply(t).add(r),
        i = HSApp.View.T3d.Util.modelSpaceToScreenSpace(new s.Vector3(o.x, o.y, n), this.context),
        u = i.x - 22.5,
        c = i.y - 10;
        this.inputContainer.style.left = u + "px", this.inputContainer.style.top = c + "px"
    }
}
}
}, {

key: "show",
value: function() {

    this.inputContainer  ||  (this._createDom(), this._changeInputVisibility(), this.updatePosition())
}
}, {

key: "hide",
value: function() {

    this._changeInputVisibility(!1)
}
}, {

key: "_clearInput",
value: function() {

    var e, t, n, a, r, o, i;
    this.inputContainer  &&  (null   == =  (e = this.input)  ||  void 0   == =  e  ||  e.removeEventListener("mousemove", this._onMousemove), null   == =  (t = this.input)  ||  void 0   == =  t  ||  t.removeEventListener("mouseout", this._onMouseout), null   == =  (n = this.input)  ||  void 0   == =  n  ||  n.removeEventListener("focus", this._onFocus), null   == =  (a = this.input)  ||  void 0   == =  a  ||  a.removeEventListener("change", this._onChange), null   == =  (r = this.input)  ||  void 0   == =  r  ||  r.removeEventListener("input", this._onInput), null   == =  (o = this.input)  ||  void 0   == =  o  ||  o.removeEventListener("blur", this._onBlur), null   == =  (i = this.input)  ||  void 0   == =  i  ||  i.removeEventListener("keydown", this._onKeydown), this.inputContainer.parentNode.removeChild(this.inputContainer))
}
}, {

key: "cleanup",
value: function() {

    this._clearInput()
}
}])
}()
}
