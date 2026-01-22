/**
 * Module: module_101818
 * Original ID: 101818
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
u = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
g = a(n(866687));

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a, o) {

        var r;
        return (0, i.default)(this, t),
        (r = f(this, t, [e, n, a.entity])).displayObj = void 0,
        r.color = void 0,
        r._borderElements = void 0,
        r._borderFillElements = void 0,
        r._baseSize = void 0,
        r._node = void 0,
        r.displayObj = a,
        r.color = o,
        r._borderElements = [],
        r._borderFillElements = [],
        r._baseSize = {

            width: 100,
            height: 100
        },
    r._node = r.context.group(),
    r
}
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onCleanup",
        value: function() {

            var e = this;
            this.layer  &&  (this._borderElements.length > 0  ||  this._borderFillElements.length > 0)  &&  (this._borderElements.forEach((function(t) {

                e.layer.removeChild(t)
            })), this._borderFillElements.forEach((function(t) {

            e.layer.removeChild(t)
        })), this._borderElements = [], this._borderFillElements = [], this._node.removeAllChildren(), this.layer.removeChild(this._node))
}
}, {

key: "draw",
value: function() {

    0   == =  this._node.children().length  &&  this.addSVGIcon()
}
}, {

key: "show",
value: function() {

    this._node.show(), m(t, "show", this, 3)([])
}
}, {

key: "hide",
value: function() {

    this._node.hide(), m(t, "hide", this, 3)([])
}
}, {

key: "addSVGIcon",
value: function() {

    var e = {

        stroke: this.color.strokeColor,
        "stroke-width": 1,
        "stroke-linejoin": "round",
        fill: this.color.fillColor,
        "fill-opacity": 1,
        "stroke-dasharray": this.color.strokeDashArray,
        "pointer-events": "none"
    },
t = {

    "fill-opacity": this.color.fillOpacity  ||  .7,
    opacity: this.color.fillOpacity  ||  1,
    "stroke-opacity": 0,
    fill: this.color.fillColor,
    "pointer-events": "none"
};
switch (this.displayObj.entity._Class) {

    case u.HSConstants.ModelClass.NCustomizedSquareColumn:
    this._baseSize.width = 27, this._baseSize.height = 27, this.squareColumn(e, t), this.layer.appendChild(this._node, 100);
    break;
    case u.HSConstants.ModelClass.NCustomizedCircleColumn:
    this._baseSize.width = 27, this._baseSize.height = 27, this.circleColumn(e, t), this.layer.appendChild(this._node, 100);
    break;
    case u.HSConstants.ModelClass.NCustomizedFlue:
    this._baseSize.width = 52, this._baseSize.height = 70, this.flue(e, t), this.layer.appendChild(this._node, 100);
    break;
    case u.HSConstants.ModelClass.NCustomizedRiser:
    this._baseSize.width = 51, this._baseSize.height = 69, this.riser(e, t), this.layer.appendChild(this._node, 100);
    break;
    default:
    this.content(e, t), this.layer.appendChild(this._node, 100)
}
}
}, {

key: "squareColumn",
value: function(e, t) {

    if (this.displayObj.entity) {

        if (0   == =  this._borderElements.length  &&  0   == =  this._borderFillElements.length) {

            var n = this.context.rect(this._baseSize.width, this._baseSize.height).attr(e).fill(t).show();
            this._borderFillElements.push(n), this._node.appendChild(n, 100)
        }
    var a = this._worldMatrix();
    this._node.attr({

        transform: a
    })
}
}
}, {

key: "circleColumn",
value: function(e, t) {

    if (this.displayObj.entity) {

        if (0   == =  this._borderElements.length  &&  0   == =  this._borderFillElements.length) {

            var n = this.context.circle(this._baseSize.width).center(this._baseSize.width / 2, this._baseSize.width / 2).attr(e).fill(t).show();
            this._borderFillElements.push(n), this._node.appendChild(n, 100)
        }
    var a = this._worldMatrix();
    this._node.attr({

        transform: a
    })
}
}
}, {

key: "flue",
value: function(e, t) {

    if (this.displayObj.entity) {

        if (0   == =  this._borderElements.length  &&  0   == =  this._borderFillElements.length) {

            var n = this.context.path("M52, 0 L52, 70 L0, 70 L0, 0 L52, 0 Z M14, 14 L14, 57 L39, 57 L39, 14 L14, 14 Z").attr(e).fill(t).show(),
            a = this.context.path("M14, 14 L14, 57 L39, 57 L39, 14 L14, 14 Z").attr(e).fill({

                color: "#fff",
                opacity: 0
            }).show(),
        o = this.context.polyline("14 56 23.1371507 24.215579 38.5739014 14").attr(e).fill({

            color: "#fff",
            opacity: 0
        }).show();
    this._borderFillElements.push(n), this._borderElements.push(a), this._borderElements.push(o);
    var i = this.context.group().attr({

        width: "52px",
        height: "70px"
    });
i.appendChild(n, 100), i.appendChild(a, 101), i.appendChild(o, 102), this._node.appendChild(i, 100)
}
var r = this._worldMatrix();
this._node.attr({

    transform: r
})
}
}
}, {

key: "riser",
value: function(e, t) {

    if (this.displayObj.entity) {

        if (0   == =  this._borderElements.length  &&  0   == =  this._borderFillElements.length) {

            var n = this.context.path("M51, 0 L51, 69 L0, 69 L0, 0 L51, 0 Z M13, 13 L13, 56 L38, 56 L38, 13 L13, 13 Z").attr(e).fill(t).show(),
            a = this.context.path("M13, 13 L13, 56 L38, 56 L38, 13 L13, 13 Z").attr(e).fill({

                color: "#fff",
                opacity: 0
            }).show();
        this._borderFillElements.push(n), this._borderElements.push(a);
        var o = this.context.group().attr({

            width: "51px",
            height: "69px"
        });
    o.appendChild(n, 100), o.appendChild(a, 100), this._node.appendChild(o, 100)
}
var i = this._worldMatrix();
this._node.attr({

    transform: i
})
}
}
}, {

key: "content",
value: function(e, t) {

    if (this.displayObj.entity) {

        var n = HSApp.View.SVG.Util.buildSVGContentGlobalBound(this.displayObj.entity);
        if (0   == =  this._borderElements.length  &&  0   == =  this._borderFillElements.length) {

            var a = this.context.rect(n.width, n.height).attr(e).fill(t).show();
            this._applyTransform(a, n), this._borderFillElements.push(a), this._node.appendChild(a, 100)
        }
}
}
}, {

key: "_applyTransform",
value: function(e, t) {

    if (t) {

        var n = HSApp.View.SVG.Util.ModelPointToCanvas(this.displayObj.entity),
        a = 0   == =  this.displayObj.entity.flip ? 1 : -1;
        e.attr({

            x: t.left,
            y: t.top,
            width: t.width,
            height: t.height
        });
    var o = (new g.default.Matrix).rotate(this.displayObj.entity.rotation, n.x, n.y).translate(2 * this.displayObj.entity.flip * n.x, 0).scale(a, 1, 0, 0);
    e.attr({

        transform: o
    })
}
}
}, {

key: "_worldMatrix",
value: function() {

    var e = this.displayObj.entity.XSize,
    t = this.displayObj.entity.YSize,
    n = HSApp.View.SVG.Util.ModelLengthToCanvas(e),
    a = HSApp.View.SVG.Util.ModelLengthToCanvas(t),
    o = new p.Vector2({

        x: this.displayObj.entity.x,
        y: this.displayObj.entity.y
    }),
i = HSApp.View.SVG.Util.ModelPointToCanvas(o),
r = (new g.default.Matrix).rotate(this.displayObj.entity.rotation, n / 2, a / 2),
l = (new g.default.Matrix).translate(i.x - n / 2, i.y - a / 2),
s = (new g.default.Matrix).scale(n / this._baseSize.width, a / this._baseSize.height);
return l.multiply(r).multiply(s)
}
}])
}(HSApp.View.Base.Gizmo)
}
