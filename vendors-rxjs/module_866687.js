/**
 * Module: module_866687
 * Original ID: 866687
 */

function(e, t, n) {

    var r,
    i,
    o = n(194243);
    i = "undefined"  !=  typeof window ? window : this,
    r = function() {

        return function(e, t) {

            var n = (void 0  ! ==   this ? this : e).SVG = function(e) {

                if (n.supported) return e = new n.Doc(e),
                n.parser.draw  ||  n.prepare(),
                e
            };
        if (n.ns = "http://www.w3.org/2000/svg", n.xmlns = "http://www.w3.org/2000/xmlns/", n.xlink = "http://www.w3.org/1999/xlink", n.svgjs = "http://svgjs.com/svgjs", n.supported = !!t.createElementNS  &&  !!t.createElementNS(n.ns, "svg").createSVGRect, !n.supported) return !1;
        n.did = 1e3,
        n.eid = function(e) {

            return "Svgjs" + h(e) + n.did++
        },
    n.create = function(e) {

        var n = t.createElementNS(this.ns, e);
        return n.setAttribute("id", this.eid(e)),
        n
    },
n.extend = function() {

    var e,
    t,
    r,
    i;
    for (t = (e = [].slice.call(arguments)).pop(), i = e.length - 1; i  >=  0; i--)
    if (e[i])
    for (r in t) e[i].prototype[r] = t[r];
    n.Set  &&  n.Set.inherit  &&  n.Set.inherit()
},
n.invent = function(e) {

    var t = "function"  ==  typeof e.create ? e.create : function() {

        this.constructor.call(this, n.create(e.create))
    };
return e.inherit  &&  (t.prototype = new e.inherit),
e.extend  &&  n.extend(t, e.extend),
e.construct  &&  n.extend(e.parent  ||  n.Container, e.construct),
t
},
n.adopt = function(t) {

    return t ? t.instance ? t.instance : ((r = "svg"  ==  t.nodeName ? t.parentNode instanceof e.SVGElement ? new n.Nested : new n.Doc : "linearGradient"  ==  t.nodeName ? new n.Gradient("linear") : "radialGradient"  ==  t.nodeName ? new n.Gradient("radial") : n[h(t.nodeName)] ? new(n[h(t.nodeName)]) : new n.Element(t)).type = t.nodeName, r.node = t, t.instance = r, r instanceof n.Doc  &&  r.namespace().defs(), r.setData(JSON.parse(t.getAttribute("svgjs:data"))  ||  {
    }), r) : null;
var r
},
n.prepare = function() {

    var e = t.getElementsByTagName("body")[0],
    r = (e ? new n.Doc(e) : n.adopt(t.documentElement).nested()).size(2, 0);
    n.parser = {

        body: e  ||  t.documentElement,
        draw: r.style("opacity:0;
        position:absolute;
        left:-100%;
        top:-100%;
        overflow:hidden").attr("focusable", "false").node,
        poly: r.polyline().node,
        path: r.path().node,
        native: n.create("svg")
    }
},
n.parser = {

    native: n.create("svg")
},
t.addEventListener("DOMContentLoaded", (function() {

    n.parser.draw  ||  n.prepare()
}), !1),
n.regex = {

    numberAndUnit: /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i,
    hex: /^#?([a-f\d]{
        2
    })([a-f\d]{
    2
})([a-f\d]{
2
})$/i,
rgb: /rgb\((\d+), (\d+), (\d+)\)/,
reference: /#([a-z0-9\-_]+)/i,
transforms: /\)\s*, ?\s*/,
whitespace: /\s/g,
isHex: /^#[a-f0-9]{
    3, 6
}$/i,
isRgb: /^rgb\(/,
isCss: /[^:]+:[^;]+;?/,
isBlank: /^(\s+)?$/,
isNumber: /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
isPercent: /^-?[\d\.]+%$/,
isImage: /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i,
delimiter: /[\s,
]+/,
hyphen: /([^e])\-/gi,
pathLetters: /[MLHVCSQTAZ]/gi,
isPathLetter: /[MLHVCSQTAZ]/i,
numbersWithDots: /((\d?\.\d+(?:e[+-]?\d+)?)((?:\.\d+(?:e[+-]?\d+)?)+))+/gi,
dots: /\./g
},
n.utils = {

    map: function(e, t) {

        var n,
        r = e.length,
        i = [];
        for (n = 0; n < r; n++) i.push(t(e[n]));
        return i
    },
filter: function(e, t) {

    var n,
    r = e.length,
    i = [];
    for (n = 0; n < r; n++) t(e[n])  &&  i.push(e[n]);
    return i
},
radians: function(e) {

    return e % 360 * Math.PI / 180
},
degrees: function(e) {

    return 180 * e / Math.PI % 360
},
filterSVGElements: function(t) {

    return this.filter(t, (function(t) {

        return t instanceof e.SVGElement
    }))
}
},
n.defaults = {

    attrs: {

        "fill-opacity": 1,
        "stroke-opacity": 1,
        "stroke-width": 0,
        "stroke-linejoin": "miter",
        "stroke-linecap": "butt",
        fill: "#000000",
        stroke: "#000000",
        opacity: 1,
        x: 0,
        y: 0,
        cx: 0,
        cy: 0,
        width: 0,
        height: 0,
        r: 0,
        rx: 0,
        ry: 0,
        offset: 0,
        "stop-opacity": 1,
        "stop-color": "#000000",
        "font-size": 16,
        "font-family": "Helvetica, Arial, sans-serif",
        "text-anchor": "start"
    }
},
n.Color = function(e) {

    var t;
    this.r = 0,
    this.g = 0,
    this.b = 0,
    e  &&  ("string"  ==  typeof e ? n.regex.isRgb.test(e) ? (t = n.regex.rgb.exec(e.replace(n.regex.whitespace, "")), this.r = parseInt(t[1]), this.g = parseInt(t[2]), this.b = parseInt(t[3])) : n.regex.isHex.test(e)  &&  (t = n.regex.hex.exec(v(e)), this.r = parseInt(t[1], 16), this.g = parseInt(t[2], 16), this.b = parseInt(t[3], 16)) : "object"   == =  o(e)  &&  (this.r = e.r, this.g = e.g, this.b = e.b))
},
n.extend(n.Color, {

    toString: function() {

        return this.toHex()
    },
toHex: function() {

    return "#" + m(this.r) + m(this.g) + m(this.b)
},
toRgb: function() {

    return "rgb(" + [this.r, this.g, this.b].join() + ")"
},
brightness: function() {

    return this.r / 255 * .3 + this.g / 255 * .59 + this.b / 255 * .11
},
morph: function(e) {

    return this.destination = new n.Color(e), this
},
at: function(e) {

    return this.destination ? (e = e < 0 ? 0 : e > 1 ? 1 : e, new n.Color({

        r: ~~(this.r + (this.destination.r - this.r) * e),
        g: ~~(this.g + (this.destination.g - this.g) * e),
        b: ~~(this.b + (this.destination.b - this.b) * e)
    })) : this
}
}),
n.Color.test = function(e) {

    return e  +=  "",
    n.regex.isHex.test(e)  ||  n.regex.isRgb.test(e)
},
n.Color.isRgb = function(e) {

    return e  &&  "number"  ==  typeof e.r  &&  "number"  ==  typeof e.g  &&  "number"  ==  typeof e.b
},
n.Color.isColor = function(e) {

    return n.Color.isRgb(e)  ||  n.Color.test(e)
},
n.Array = function(e, t) {

    0  ==  (e = (e  ||  []).valueOf()).length  &&  t  &&  (e = t.valueOf()),
    this.value = this.parse(e)
},
n.extend(n.Array, {

    morph: function(e) {

        if (this.destination = this.parse(e), this.value.length  !=  this.destination.length) {

            for (var t = this.value[this.value.length - 1], n = this.destination[this.destination.length - 1]; this.value.length > this.destination.length;) this.destination.push(n);
            for (; this.value.length < this.destination.length;) this.value.push(t)
        }
    return this
},
settle: function() {

    for (var e = 0, t = this.value.length, n = []; e < t; e++) - 1  ==  n.indexOf(this.value[e])  &&  n.push(this.value[e]);
    return this.value = n
},
at: function(e) {

    if (!this.destination) return this;
    for (var t = 0, r = this.value.length, i = []; t < r; t++) i.push(this.value[t] + (this.destination[t] - this.value[t]) * e);
    return new n.Array(i)
},
toString: function() {

    return this.value.join(" ")
},
valueOf: function() {

    return this.value
},
parse: function(e) {

    return e = e.valueOf(), Array.isArray(e) ? e : this.split(e)
},
split: function(e) {

    return e.trim().split(n.regex.delimiter).map(parseFloat)
},
reverse: function() {

    return this.value.reverse(), this
},
clone: function() {

    var e = new this.constructor;
    return e.value = c(this.value), e
}
}),
n.PointArray = function(e, t) {

    n.Array.call(this, e, t  ||  [
        [0, 0]
    ])
},
n.PointArray.prototype = new n.Array,
n.PointArray.prototype.constructor = n.PointArray,
n.extend(n.PointArray, {

    toString: function() {

        for (var e = 0, t = this.value.length, n = []; e < t; e++) n.push(this.value[e].join(", "));
        return n.join(" ")
    },
toLine: function() {

    return {

        x1: this.value[0][0],
        y1: this.value[0][1],
        x2: this.value[1][0],
        y2: this.value[1][1]
    }
},
at: function(e) {

    if (!this.destination) return this;
    for (var t = 0, r = this.value.length, i = []; t < r; t++) i.push([this.value[t][0] + (this.destination[t][0] - this.value[t][0]) * e, this.value[t][1] + (this.destination[t][1] - this.value[t][1]) * e]);
    return new n.PointArray(i)
},
parse: function(e) {

    var t = [];
    if (e = e.valueOf(), Array.isArray(e)) {

        if (Array.isArray(e[0])) return e.map((function(e) {

            return e.slice()
        }));
    if (null  !=  e[0].x) return e.map((function(e) {

        return [e.x, e.y]
    }))
} else e = e.trim().split(n.regex.delimiter).map(parseFloat);
e.length % 2  !=  0  &&  e.pop();
for (var r = 0, i = e.length; r < i; r  +=  2) t.push([e[r], e[r + 1]]);
return t
},
move: function(e, t) {

    var n = this.bbox();
    if (e  -=  n.x, t  -=  n.y, !isNaN(e)  &&  !isNaN(t))
    for (var r = this.value.length - 1; r  >=  0; r--) this.value[r] = [this.value[r][0] + e, this.value[r][1] + t];
    return this
},
size: function(e, t) {

    var n, r = this.bbox();
    for (n = this.value.length - 1; n  >=  0; n--) r.width  &&  (this.value[n][0] = (this.value[n][0] - r.x) * e / r.width + r.x), r.height  &&  (this.value[n][1] = (this.value[n][1] - r.y) * t / r.height + r.y);
    return this
},
bbox: function() {

    return n.parser.poly.setAttribute("points", this.toString()), n.parser.poly.getBBox()
}
});
for (var r = {

    M: function(e, t, n) {

        return t.x = n.x = e[0], t.y = n.y = e[1], ["M", t.x, t.y]
    },
L: function(e, t) {

    return t.x = e[0], t.y = e[1], ["L", e[0], e[1]]
},
H: function(e, t) {

    return t.x = e[0], ["H", e[0]]
},
V: function(e, t) {

    return t.y = e[0], ["V", e[0]]
},
C: function(e, t) {

    return t.x = e[4], t.y = e[5], ["C", e[0], e[1], e[2], e[3], e[4], e[5]]
},
S: function(e, t) {

    return t.x = e[2], t.y = e[3], ["S", e[0], e[1], e[2], e[3]]
},
Q: function(e, t) {

    return t.x = e[2], t.y = e[3], ["Q", e[0], e[1], e[2], e[3]]
},
T: function(e, t) {

    return t.x = e[0], t.y = e[1], ["T", e[0], e[1]]
},
Z: function(e, t, n) {

    return t.x = n.x, t.y = n.y, ["Z"]
},
A: function(e, t) {

    return t.x = e[5], t.y = e[6], ["A", e[0], e[1], e[2], e[3], e[4], e[5], e[6]]
}
}, i = "mlhvqtcsaz".split(""), a = 0, u = i.length; a < u; ++a) r[i[a]] = function(e) {

return function(t, n, i) {

    if ("H"  ==  e) t[0] = t[0] + n.x;
    else if ("V"  ==  e) t[0] = t[0] + n.y;
    else if ("A"  ==  e) t[5] = t[5] + n.x,
    t[6] = t[6] + n.y;
    else
    for (var o = 0, a = t.length; o < a; ++o) t[o] = t[o] + (o % 2 ? n.y : n.x);
    return r[e](t, n, i)
}
}(i[a].toUpperCase());
n.PathArray = function(e, t) {

    n.Array.call(this, e, t  ||  [
        ["M", 0, 0]
    ])
},
n.PathArray.prototype = new n.Array,
n.PathArray.prototype.constructor = n.PathArray,
n.extend(n.PathArray, {

    toString: function() {

        return w(this.value)
    },
move: function(e, t) {

    var n = this.bbox();
    if (e  -=  n.x, t  -=  n.y, !isNaN(e)  &&  !isNaN(t))
    for (var r, i = this.value.length - 1; i  >=  0; i--) "M"  ==  (r = this.value[i][0])  ||  "L"  ==  r  ||  "T"  ==  r ? (this.value[i][1]  +=  e, this.value[i][2]  +=  t) : "H"  ==  r ? this.value[i][1]  +=  e : "V"  ==  r ? this.value[i][1]  +=  t : "C"  ==  r  ||  "S"  ==  r  ||  "Q"  ==  r ? (this.value[i][1]  +=  e, this.value[i][2]  +=  t, this.value[i][3]  +=  e, this.value[i][4]  +=  t, "C"  ==  r  &&  (this.value[i][5]  +=  e, this.value[i][6]  +=  t)) : "A"  ==  r  &&  (this.value[i][6]  +=  e, this.value[i][7]  +=  t);
    return this
},
size: function(e, t) {

    var n, r, i = this.bbox();
    for (n = this.value.length - 1; n  >=  0; n--) "M"  ==  (r = this.value[n][0])  ||  "L"  ==  r  ||  "T"  ==  r ? (this.value[n][1] = (this.value[n][1] - i.x) * e / i.width + i.x, this.value[n][2] = (this.value[n][2] - i.y) * t / i.height + i.y) : "H"  ==  r ? this.value[n][1] = (this.value[n][1] - i.x) * e / i.width + i.x : "V"  ==  r ? this.value[n][1] = (this.value[n][1] - i.y) * t / i.height + i.y : "C"  ==  r  ||  "S"  ==  r  ||  "Q"  ==  r ? (this.value[n][1] = (this.value[n][1] - i.x) * e / i.width + i.x, this.value[n][2] = (this.value[n][2] - i.y) * t / i.height + i.y, this.value[n][3] = (this.value[n][3] - i.x) * e / i.width + i.x, this.value[n][4] = (this.value[n][4] - i.y) * t / i.height + i.y, "C"  ==  r  &&  (this.value[n][5] = (this.value[n][5] - i.x) * e / i.width + i.x, this.value[n][6] = (this.value[n][6] - i.y) * t / i.height + i.y)) : "A"  ==  r  &&  (this.value[n][1] = this.value[n][1] * e / i.width, this.value[n][2] = this.value[n][2] * t / i.height, this.value[n][6] = (this.value[n][6] - i.x) * e / i.width + i.x, this.value[n][7] = (this.value[n][7] - i.y) * t / i.height + i.y);
    return this
},
equalCommands: function(e) {

    var t, r, i;
    for (e = new n.PathArray(e), i = this.value.length   == =  e.value.length, t = 0, r = this.value.length; i  &&  t < r; t++) i = this.value[t][0]   == =  e.value[t][0];
    return i
},
morph: function(e) {

    return e = new n.PathArray(e), this.equalCommands(e) ? this.destination = e : this.destination = null, this
},
at: function(e) {

    if (!this.destination) return this;
    var t, r, i, o, a = this.value,
    u = this.destination.value,
    s = [],
    l = new n.PathArray;
    for (t = 0, r = a.length; t < r; t++) {

        for (s[t] = [a[t][0]], i = 1, o = a[t].length; i < o; i++) s[t][i] = a[t][i] + (u[t][i] - a[t][i]) * e;
        "A"   == =  s[t][0]  &&  (s[t][4] = +(0  !=  s[t][4]), s[t][5] = +(0  !=  s[t][5]))
    }
return l.value = s, l
},
parse: function(e) {

    if (e instanceof n.PathArray) return e.valueOf();
    var t, i = {

        M: 2,
        L: 2,
        H: 1,
        V: 1,
        C: 6,
        S: 4,
        Q: 4,
        T: 2,
        A: 7,
        Z: 0
    };
e = "string"  ==  typeof e ? e.replace(n.regex.numbersWithDots, l).replace(n.regex.pathLetters, " $& ").replace(n.regex.hyphen, "$1 -").trim().split(n.regex.delimiter) : e.reduce((function(e, t) {

    return [].concat.call(e, t)
}), []);
var o = [],
a = new n.Point,
u = new n.Point,
s = 0,
c = e.length;
do {

    n.regex.isPathLetter.test(e[s]) ? (t = e[s], ++s) : "M"  ==  t ? t = "L" : "m"  ==  t  &&  (t = "l"), o.push(r[t].call(null, e.slice(s, s  +=  i[t.toUpperCase()]).map(parseFloat), a, u))
} while (c > s);
return o
},
bbox: function() {

    return n.parser.path.setAttribute("d", this.toString()), n.parser.path.getBBox()
}
}),
n.Number = n.invent({

    create: function(e, t) {

        this.value = 0, this.unit = t  ||  "", "number"  ==  typeof e ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : "string"  ==  typeof e ? (t = e.match(n.regex.numberAndUnit))  &&  (this.value = parseFloat(t[1]), "%"  ==  t[5] ? this.value  /=  100 : "s"  ==  t[5]  &&  (this.value  *=  1e3), this.unit = t[5]) : e instanceof n.Number  &&  (this.value = e.valueOf(), this.unit = e.unit)
    },
extend: {

    toString: function() {

        return ("%"  ==  this.unit ? ~~(1e8 * this.value) / 1e6 : "s"  ==  this.unit ? this.value / 1e3 : this.value) + this.unit
    },
toJSON: function() {

    return this.toString()
},
valueOf: function() {

    return this.value
},
plus: function(e) {

    return e = new n.Number(e), new n.Number(this + e, this.unit  ||  e.unit)
},
minus: function(e) {

    return e = new n.Number(e), new n.Number(this - e, this.unit  ||  e.unit)
},
times: function(e) {

    return e = new n.Number(e), new n.Number(this * e, this.unit  ||  e.unit)
},
divide: function(e) {

    return e = new n.Number(e), new n.Number(this / e, this.unit  ||  e.unit)
},
to: function(e) {

    var t = new n.Number(this);
    return "string"  ==  typeof e  &&  (t.unit = e), t
},
morph: function(e) {

    return this.destination = new n.Number(e), e.relative  &&  (this.destination.value  +=  this.value), this
},
at: function(e) {

    return this.destination ? new n.Number(this.destination).minus(this).times(e).plus(this) : this
}
}
}),
n.Element = n.invent({

    create: function(e) {

        this._stroke = n.defaults.attrs.stroke, this._event = null, this._events = {
        }, this.dom = {
    }, (this.node = e)  &&  (this.type = e.nodeName, this.node.instance = this, this._events = e._events  ||  {
}, this._stroke = e.getAttribute("stroke")  ||  this._stroke)
},
extend: {

    x: function(e) {

        return this.attr("x", e)
    },
y: function(e) {

    return this.attr("y", e)
},
cx: function(e) {

    return null  ==  e ? this.x() + this.width() / 2 : this.x(e - this.width() / 2)
},
cy: function(e) {

    return null  ==  e ? this.y() + this.height() / 2 : this.y(e - this.height() / 2)
},
move: function(e, t) {

    return this.x(e).y(t)
},
center: function(e, t) {

    return this.cx(e).cy(t)
},
width: function(e) {

    return this.attr("width", e)
},
height: function(e) {

    return this.attr("height", e)
},
size: function(e, t) {

    var r = g(this, e, t);
    return this.width(new n.Number(r.width)).height(new n.Number(r.height))
},
clone: function(e) {

    this.writeDataToDom();
    var t = x(this.node.cloneNode(!0));
    return e ? e.add(t) : this.after(t), t
},
remove: function() {

    return this.parent()  &&  this.parent().removeElement(this), this
},
replace: function(e) {

    return this.after(e).remove(), e
},
addTo: function(e) {

    return e.put(this)
},
putIn: function(e) {

    return e.add(this)
},
id: function(e) {

    return this.attr("id", e)
},
inside: function(e, t) {

    var n = this.bbox();
    return e > n.x  &&  t > n.y  &&  e < n.x + n.width  &&  t < n.y + n.height
},
show: function() {

    return this.style("display", "")
},
hide: function() {

    return this.style("display", "none")
},
visible: function() {

    return "none"  !=  this.style("display")
},
toString: function() {

    return this.attr("id")
},
classes: function() {

    var e = this.attr("class");
    return null  ==  e ? [] : e.trim().split(n.regex.delimiter)
},
hasClass: function(e) {

    return -1  !=  this.classes().indexOf(e)
},
addClass: function(e) {

    if (!this.hasClass(e)) {

        var t = this.classes();
        t.push(e), this.attr("class", t.join(" "))
    }
return this
},
removeClass: function(e) {

    return this.hasClass(e)  &&  this.attr("class", this.classes().filter((function(t) {

        return t  !=  e
    })).join(" ")), this
},
toggleClass: function(e) {

    return this.hasClass(e) ? this.removeClass(e) : this.addClass(e)
},
reference: function(e) {

    return n.get(this.attr(e))
},
parent: function(t) {

    var r = this;
    if (!r.node.parentNode) return null;
    if (r = n.adopt(r.node.parentNode), !t) return r;
    for (; r  &&  r.node instanceof e.SVGElement;) {

        if ("string"  ==  typeof t ? r.matches(t) : r instanceof t) return r;
        if (!r.node.parentNode  ||  "#document"  ==  r.node.parentNode.nodeName  ||  "#document-fragment"  ==  r.node.parentNode.nodeName) return null;
        r = n.adopt(r.node.parentNode)
    }
},
doc: function() {

    return this instanceof n.Doc ? this : this.parent(n.Doc)
},
parents: function(e) {

    var t = [],
    n = this;
    do {

        if (!(n = n.parent(e))  ||  !n.node) break;
        t.push(n)
    } while (n.parent);
return t
},
matches: function(e) {

    return d(this.node, e)
},
native: function() {

    return this.node
},
svg: function(e) {

    var r = t.createElement("svg");
    if (!(e  &&  this instanceof n.Parent)) return r.appendChild(e = t.createElement("svg")), this.writeDataToDom(), e.appendChild(this.node.cloneNode(!0)), r.innerHTML.replace(/^<svg>/, "").replace(/<\/svg>$/, "");
    r.innerHTML = "<svg>" + e.replace(/\n/, "").replace(/<([\w:-]+)([^<]+?)\/>/g, "<$1$2></$1>") + "</svg>";
    for (var i = 0, o = r.firstChild.childNodes.length; i < o; i++) this.node.appendChild(r.firstChild.firstChild);
    return this
},
writeDataToDom: function() {

    return (this.each  ||  this.lines)  &&  (this.each ? this : this.lines()).each((function() {

        this.writeDataToDom()
    })), this.node.removeAttribute("svgjs:data"), Object.keys(this.dom).length  &&  this.node.setAttribute("svgjs:data", JSON.stringify(this.dom)), this
},
setData: function(e) {

    return this.dom = e, this
},
is: function(e) {

    return f(this, e)
}
}
}),
n.easing = {

    "-": function(e) {

        return e
    },
"<>": function(e) {

    return -Math.cos(e * Math.PI) / 2 + .5
},
">": function(e) {

    return Math.sin(e * Math.PI / 2)
},
"<": function(e) {

    return 1 - Math.cos(e * Math.PI / 2)
}
},
n.morph = function(e) {

    return function(t, r) {

        return new n.MorphObj(t, r).at(e)
    }
},
n.Situation = n.invent({

    create: function(e) {

        this.init = !1, this.reversed = !1, this.reversing = !1, this.duration = new n.Number(e.duration).valueOf(), this.delay = new n.Number(e.delay).valueOf(), this.start = +new Date + this.delay, this.finish = this.start + this.duration, this.ease = e.ease, this.loop = 0, this.loops = !1, this.animations = {
        }, this.attrs = {
    }, this.styles = {
}, this.transforms = [], this.once = {
}
}
}),
n.FX = n.invent({

    create: function(e) {

        this._target = e, this.situations = [], this.active = !1, this.situation = null, this.paused = !1, this.lastPos = 0, this.pos = 0, this.absPos = 0, this._speed = 1
    },
extend: {

    animate: function(e, t, r) {

        "object"  ==  o(e)  &&  (t = e.ease, r = e.delay, e = e.duration);
        var i = new n.Situation({

            duration: e  ||  1e3,
            delay: r  ||  0,
            ease: n.easing[t  ||  "-"]  ||  t
        });
    return this.queue(i), this
},
delay: function(e) {

    var t = new n.Situation({

        duration: e,
        delay: 0,
        ease: n.easing["-"]
    });
return this.queue(t)
},
target: function(e) {

    return e  &&  e instanceof n.Element ? (this._target = e, this) : this._target
},
timeToAbsPos: function(e) {

    return (e - this.situation.start) / (this.situation.duration / this._speed)
},
absPosToTime: function(e) {

    return this.situation.duration / this._speed * e + this.situation.start
},
startAnimFrame: function() {

    this.stopAnimFrame(), this.animationFrame = e.requestAnimationFrame(function() {

        this.step()
    }.bind(this))
},
stopAnimFrame: function() {

    e.cancelAnimationFrame(this.animationFrame)
},
start: function() {

    return !this.active  &&  this.situation  &&  (this.active = !0, this.startCurrent()), this
},
startCurrent: function() {

    return this.situation.start = +new Date + this.situation.delay / this._speed, this.situation.finish = this.situation.start + this.situation.duration / this._speed, this.initAnimations().step()
},
queue: function(e) {

    return ("function"  ==  typeof e  ||  e instanceof n.Situation)  &&  this.situations.push(e), this.situation  ||  (this.situation = this.situations.shift()), this
},
dequeue: function() {

    return this.stop(), this.situation = this.situations.shift(), this.situation  &&  (this.situation instanceof n.Situation ? this.start() : this.situation.call(this)), this
},
initAnimations: function() {

    var e, t, r, i = this.situation;
    if (i.init) return this;
    for (e in i.animations)
    for (r = this.target()[e](), Array.isArray(r)  ||  (r = [r]), Array.isArray(i.animations[e])  ||  (i.animations[e] = [i.animations[e]]), t = r.length; t--;) i.animations[e][t] instanceof n.Number  &&  (r[t] = new n.Number(r[t])), i.animations[e][t] = r[t].morph(i.animations[e][t]);
    for (e in i.attrs) i.attrs[e] = new n.MorphObj(this.target().attr(e), i.attrs[e]);
    for (e in i.styles) i.styles[e] = new n.MorphObj(this.target().style(e), i.styles[e]);
    return i.initialTransformation = this.target().matrixify(), i.init = !0, this
},
clearQueue: function() {

    return this.situations = [], this
},
clearCurrent: function() {

    return this.situation = null, this
},
stop: function(e, t) {

    var n = this.active;
    return this.active = !1, t  &&  this.clearQueue(), e  &&  this.situation  &&  (!n  &&  this.startCurrent(), this.atEnd()), this.stopAnimFrame(), this.clearCurrent()
},
reset: function() {

    if (this.situation) {

        var e = this.situation;
        this.stop(), this.situation = e, this.atStart()
    }
return this
},
finish: function() {

    for (this.stop(!0, !1); this.dequeue().situation  &&  this.stop(!0, !1););
    return this.clearQueue().clearCurrent(), this
},
atStart: function() {

    return this.at(0, !0)
},
atEnd: function() {

    return !0   == =  this.situation.loops  &&  (this.situation.loops = this.situation.loop + 1), "number"  ==  typeof this.situation.loops ? this.at(this.situation.loops, !0) : this.at(1, !0)
},
at: function(e, t) {

    var n = this.situation.duration / this._speed;
    return this.absPos = e, t  ||  (this.situation.reversed  &&  (this.absPos = 1 - this.absPos), this.absPos  +=  this.situation.loop), this.situation.start = +new Date - this.absPos * n, this.situation.finish = this.situation.start + n, this.step(!0)
},
speed: function(e) {

    return 0   == =  e ? this.pause() : e ? (this._speed = e, this.at(this.absPos, !0)) : this._speed
},
loop: function(e, t) {

    var n = this.last();
    return n.loops = null  ==  e  ||  e, n.loop = 0, t  &&  (n.reversing = !0), this
},
pause: function() {

    return this.paused = !0, this.stopAnimFrame(), this
},
play: function() {

    return this.paused ? (this.paused = !1, this.at(this.absPos, !0)) : this
},
reverse: function(e) {

    var t = this.last();
    return t.reversed = void 0   == =  e ? !t.reversed : e, this
},
progress: function(e) {

    return e ? this.situation.ease(this.pos) : this.pos
},
after: function(e) {

    var t = this.last(),
    n = function n(r) {

        r.detail.situation  ==  t  &&  (e.call(this, t), this.off("finished.fx", n))
    };
return this.target().on("finished.fx", n), this._callStart()
},
during: function(e) {

    var t = this.last(),
    r = function(r) {

        r.detail.situation  ==  t  &&  e.call(this, r.detail.pos, n.morph(r.detail.pos), r.detail.eased, t)
    };
return this.target().off("during.fx", r).on("during.fx", r), this.after((function() {

    this.off("during.fx", r)
})), this._callStart()
},
afterAll: function(e) {

    var t = function t(n) {

        e.call(this), this.off("allfinished.fx", t)
    };
return this.target().off("allfinished.fx", t).on("allfinished.fx", t), this._callStart()
},
duringAll: function(e) {

    var t = function(t) {

        e.call(this, t.detail.pos, n.morph(t.detail.pos), t.detail.eased, t.detail.situation)
    };
return this.target().off("during.fx", t).on("during.fx", t), this.afterAll((function() {

    this.off("during.fx", t)
})), this._callStart()
},
last: function() {

    return this.situations.length ? this.situations[this.situations.length - 1] : this.situation
},
add: function(e, t, n) {

    return this.last()[n  ||  "animations"][e] = t, this._callStart()
},
step: function(e) {

    var t, n, r;
    e  ||  (this.absPos = this.timeToAbsPos(+new Date)), !1  ! ==   this.situation.loops ? (t = Math.max(this.absPos, 0), n = Math.floor(t), !0   == =  this.situation.loops  ||  n < this.situation.loops ? (this.pos = t - n, r = this.situation.loop, this.situation.loop = n) : (this.absPos = this.situation.loops, this.pos = 1, r = this.situation.loop - 1, this.situation.loop = this.situation.loops), this.situation.reversing  &&  (this.situation.reversed = this.situation.reversed  !=  Boolean((this.situation.loop - r) % 2))) : (this.absPos = Math.min(this.absPos, 1), this.pos = this.absPos), this.pos < 0  &&  (this.pos = 0), this.situation.reversed  &&  (this.pos = 1 - this.pos);
    var i = this.situation.ease(this.pos);
    for (var o in this.situation.once) o > this.lastPos  &&  o  <=  i  &&  (this.situation.once[o].call(this.target(), this.pos, i), delete this.situation.once[o]);
    return this.active  &&  this.target().fire("during", {

        pos: this.pos,
        eased: i,
        fx: this,
        situation: this.situation
    }), this.situation ? (this.eachAt(), 1  ==  this.pos  &&  !this.situation.reversed  ||  this.situation.reversed  &&  0  ==  this.pos ? (this.stopAnimFrame(), this.target().fire("finished", {

    fx: this,
    situation: this.situation
}), this.situations.length  ||  (this.target().fire("allfinished"), this.situations.length  ||  (this.target().off(".fx"), this.active = !1)), this.active ? this.dequeue() : this.clearCurrent()) : !this.paused  &&  this.active  &&  this.startAnimFrame(), this.lastPos = i, this) : this
},
eachAt: function() {

    var e, t, r, i = this,
    o = this.target(),
    a = this.situation;
    for (e in a.animations) r = [].concat(a.animations[e]).map((function(e) {

        return "string"  !=  typeof e  &&  e.at ? e.at(a.ease(i.pos), i.pos) : e
    })), o[e].apply(o, r);
for (e in a.attrs) r = [e].concat(a.attrs[e]).map((function(e) {

    return "string"  !=  typeof e  &&  e.at ? e.at(a.ease(i.pos), i.pos) : e
})), o.attr.apply(o, r);
for (e in a.styles) r = [e].concat(a.styles[e]).map((function(e) {

    return "string"  !=  typeof e  &&  e.at ? e.at(a.ease(i.pos), i.pos) : e
})), o.style.apply(o, r);
if (a.transforms.length) {

    for (r = a.initialTransformation, e = 0, t = a.transforms.length; e < t; e++) {

        var u = a.transforms[e];
        u instanceof n.Matrix ? r = u.relative ? r.multiply((new n.Matrix).morph(u).at(a.ease(this.pos))) : r.morph(u).at(a.ease(this.pos)) : (u.relative  ||  u.undo(r.extract()), r = r.multiply(u.at(a.ease(this.pos))))
    }
o.matrix(r)
}
return this
},
once: function(e, t, n) {

    var r = this.last();
    return n  ||  (e = r.ease(e)), r.once[e] = t, this
},
_callStart: function() {

    return setTimeout(function() {

        this.start()
    }.bind(this), 0), this
}
},
parent: n.Element,
construct: {

    animate: function(e, t, r) {

        return (this.fx  ||  (this.fx = new n.FX(this))).animate(e, t, r)
    },
delay: function(e) {

    return (this.fx  ||  (this.fx = new n.FX(this))).delay(e)
},
stop: function(e, t) {

    return this.fx  &&  this.fx.stop(e, t), this
},
finish: function() {

    return this.fx  &&  this.fx.finish(), this
},
pause: function() {

    return this.fx  &&  this.fx.pause(), this
},
play: function() {

    return this.fx  &&  this.fx.play(), this
},
speed: function(e) {

    if (this.fx) {

        if (null  ==  e) return this.fx.speed();
        this.fx.speed(e)
    }
return this
}
}
}),
n.MorphObj = n.invent({

    create: function(e, t) {

        return n.Color.isColor(t) ? new n.Color(e).morph(t) : n.regex.delimiter.test(e) ? n.regex.pathLetters.test(e) ? new n.PathArray(e).morph(t) : new n.Array(e).morph(t) : n.regex.numberAndUnit.test(t) ? new n.Number(e).morph(t) : (this.value = e, void(this.destination = t))
    },
extend: {

    at: function(e, t) {

        return t < 1 ? this.value : this.destination
    },
valueOf: function() {

    return this.value
}
}
}),
n.extend(n.FX, {

    attr: function(e, t, n) {

        if ("object"  ==  o(e))
        for (var r in e) this.attr(r, e[r]);
        else this.add(e, t, "attrs");
        return this
    },
style: function(e, t) {

    if ("object"  ==  o(e))
    for (var n in e) this.style(n, e[n]);
    else this.add(e, t, "styles");
    return this
},
x: function(e, t) {

    if (this.target() instanceof n.G) return this.transform({

        x: e
    }, t), this;
var r = new n.Number(e);
return r.relative = t, this.add("x", r)
},
y: function(e, t) {

    if (this.target() instanceof n.G) return this.transform({

        y: e
    }, t), this;
var r = new n.Number(e);
return r.relative = t, this.add("y", r)
},
cx: function(e) {

    return this.add("cx", new n.Number(e))
},
cy: function(e) {

    return this.add("cy", new n.Number(e))
},
move: function(e, t) {

    return this.x(e).y(t)
},
center: function(e, t) {

    return this.cx(e).cy(t)
},
size: function(e, t) {

    var r;
    return this.target() instanceof n.Text ? this.attr("font-size", e) : (e  &&  t  ||  (r = this.target().bbox()), e  ||  (e = r.width / r.height * t), t  ||  (t = r.height / r.width * e), this.add("width", new n.Number(e)).add("height", new n.Number(t))), this
},
width: function(e) {

    return this.add("width", new n.Number(e))
},
height: function(e) {

    return this.add("height", new n.Number(e))
},
plot: function(e, t, n, r) {

    return 4  ==  arguments.length ? this.plot([e, t, n, r]) : this.add("plot", new(this.target().morphArray)(e))
},
leading: function(e) {

    return this.target().leading ? this.add("leading", new n.Number(e)) : this
},
viewbox: function(e, t, r, i) {

    return this.target() instanceof n.Container  &&  this.add("viewbox", new n.ViewBox(e, t, r, i)), this
},
update: function(e) {

    if (this.target() instanceof n.Stop) {

        if ("number"  ==  typeof e  ||  e instanceof n.Number) return this.update({

            offset: arguments[0],
            color: arguments[1],
            opacity: arguments[2]
        });
    null  !=  e.opacity  &&  this.attr("stop-opacity", e.opacity), null  !=  e.color  &&  this.attr("stop-color", e.color), null  !=  e.offset  &&  this.attr("offset", e.offset)
}
return this
}
}),
n.Box = n.invent({

    create: function(e, t, r, i) {

        if (!("object"  !=  o(e)  ||  e instanceof n.Element)) return n.Box.call(this, null  !=  e.left ? e.left : e.x, null  !=  e.top ? e.top : e.y, e.width, e.height);
        4  ==  arguments.length  &&  (this.x = e, this.y = t, this.width = r, this.height = i), E(this)
    },
extend: {

    merge: function(e) {

        var t = new this.constructor;
        return t.x = Math.min(this.x, e.x), t.y = Math.min(this.y, e.y), t.width = Math.max(this.x + this.width, e.x + e.width) - t.x, t.height = Math.max(this.y + this.height, e.y + e.height) - t.y, E(t)
    },
transform: function(e) {

    var t, r = 1 / 0,
    i = -1 / 0,
    o = 1 / 0,
    a = -1 / 0;
    return [new n.Point(this.x, this.y), new n.Point(this.x2, this.y), new n.Point(this.x, this.y2), new n.Point(this.x2, this.y2)].forEach((function(t) {

        t = t.transform(e), r = Math.min(r, t.x), i = Math.max(i, t.x), o = Math.min(o, t.y), a = Math.max(a, t.y)
    })), (t = new this.constructor).x = r, t.width = i - r, t.y = o, t.height = a - o, E(t), t
}
}
}),
n.BBox = n.invent({

    create: function(e) {

        if (n.Box.apply(this, [].slice.call(arguments)), e instanceof n.Element) {

            var r;
            try {

                if (t.documentElement.contains) {

                    if (!t.documentElement.contains(e.node)) throw new Exception("Element not in the dom")
                } else {

                for (var i = e.node; i.parentNode;) i = i.parentNode;
                if (i  !=  t) throw new Exception("Element not in the dom")
            }
        r = e.node.getBBox()
    } catch (t) {

    if (e instanceof n.Shape) {

        var o = e.clone(n.parser.draw.instance).show();
        r = o.node.getBBox(), o.remove()
    } else r = {

    x: e.node.clientLeft,
    y: e.node.clientTop,
    width: e.node.clientWidth,
    height: e.node.clientHeight
}
}
n.Box.call(this, r)
}
},
inherit: n.Box,
parent: n.Element,
construct: {

    bbox: function() {

        return new n.BBox(this)
    }
}
}),
n.BBox.prototype.constructor = n.BBox,
n.extend(n.Element, {

    tbox: function() {

        return console.warn("Use of TBox is deprecated and mapped to RBox. Use .rbox() instead."), this.rbox(this.doc())
    }
}),
n.RBox = n.invent({

    create: function(e) {

        n.Box.apply(this, [].slice.call(arguments)), e instanceof n.Element  &&  n.Box.call(this, e.node.getBoundingClientRect())
    },
inherit: n.Box,
parent: n.Element,
extend: {

    addOffset: function() {

        return this.x  +=  e.pageXOffset, this.y  +=  e.pageYOffset, this
    }
},
construct: {

    rbox: function(e) {

        return e ? new n.RBox(this).transform(e.screenCTM().inverse()) : new n.RBox(this).addOffset()
    }
}
}),
n.RBox.prototype.constructor = n.RBox,
n.Matrix = n.invent({

    create: function(e) {

        var t, r = y([1, 0, 0, 1, 0, 0]);
        for (e = e instanceof n.Element ? e.matrixify() : "string"  ==  typeof e ? y(e.split(n.regex.delimiter).map(parseFloat)) : 6  ==  arguments.length ? y([].slice.call(arguments)) : Array.isArray(e) ? y(e) : "object"   == =  o(e) ? e : r, t = M.length - 1; t  >=  0; --t) this[M[t]] = null  !=  e[M[t]] ? e[M[t]] : r[M[t]]
    },
extend: {

    extract: function() {

        var e = b(this, 0, 1),
        t = b(this, 1, 0),
        r = 180 / Math.PI * Math.atan2(e.y, e.x) - 90;
        return {

            x: this.e,
            y: this.f,
            transformedX: (this.e * Math.cos(r * Math.PI / 180) + this.f * Math.sin(r * Math.PI / 180)) / Math.sqrt(this.a * this.a + this.b * this.b),
            transformedY: (this.f * Math.cos(r * Math.PI / 180) + this.e * Math.sin(-r * Math.PI / 180)) / Math.sqrt(this.c * this.c + this.d * this.d),
            skewX: -r,
            skewY: 180 / Math.PI * Math.atan2(t.y, t.x),
            scaleX: Math.sqrt(this.a * this.a + this.b * this.b),
            scaleY: Math.sqrt(this.c * this.c + this.d * this.d),
            rotation: r,
            a: this.a,
            b: this.b,
            c: this.c,
            d: this.d,
            e: this.e,
            f: this.f,
            matrix: new n.Matrix(this)
        }
},
clone: function() {

    return new n.Matrix(this)
},
morph: function(e) {

    return this.destination = new n.Matrix(e), this
},
at: function(e) {

    return this.destination ? new n.Matrix({

        a: this.a + (this.destination.a - this.a) * e,
        b: this.b + (this.destination.b - this.b) * e,
        c: this.c + (this.destination.c - this.c) * e,
        d: this.d + (this.destination.d - this.d) * e,
        e: this.e + (this.destination.e - this.e) * e,
        f: this.f + (this.destination.f - this.f) * e
    }) : this
},
multiply: function(e) {

    return new n.Matrix(this.native().multiply(A(e).native()))
},
inverse: function() {

    return new n.Matrix(this.native().inverse())
},
translate: function(e, t) {

    return new n.Matrix(this.native().translate(e  ||  0, t  ||  0))
},
scale: function(e, t, r, i) {

    return 1  ==  arguments.length ? t = e : 3  ==  arguments.length  &&  (i = r, r = t, t = e), this.around(r, i, new n.Matrix(e, 0, 0, t, 0, 0))
},
rotate: function(e, t, r) {

    return e = n.utils.radians(e), this.around(t, r, new n.Matrix(Math.cos(e), Math.sin(e), -Math.sin(e), Math.cos(e), 0, 0))
},
flip: function(e, t) {

    return "x"  ==  e ? this.scale(-1, 1, t, 0) : "y"  ==  e ? this.scale(1, -1, 0, t) : this.scale(-1, -1, e, null  !=  t ? t : e)
},
skew: function(e, t, r, i) {

    return 1  ==  arguments.length ? t = e : 3  ==  arguments.length  &&  (i = r, r = t, t = e), e = n.utils.radians(e), t = n.utils.radians(t), this.around(r, i, new n.Matrix(1, Math.tan(t), Math.tan(e), 1, 0, 0))
},
skewX: function(e, t, n) {

    return this.skew(e, 0, t, n)
},
skewY: function(e, t, n) {

    return this.skew(0, e, t, n)
},
around: function(e, t, r) {

    return this.multiply(new n.Matrix(1, 0, 0, 1, e  ||  0, t  ||  0)).multiply(r).multiply(new n.Matrix(1, 0, 0, 1, -e  ||  0, -t  ||  0))
},
native: function() {

    for (var e = n.parser.native.createSVGMatrix(), t = M.length - 1; t  >=  0; t--) e[M[t]] = this[M[t]];
    return e
},
toString: function() {

    return "matrix(" + O(this.a) + ", " + O(this.b) + ", " + O(this.c) + ", " + O(this.d) + ", " + O(this.e) + ", " + O(this.f) + ")"
}
},
parent: n.Element,
construct: {

    ctm: function() {

        return new n.Matrix(this.node.getCTM())
    },
screenCTM: function() {

    if (this instanceof n.Nested) {

        var e = this.rect(1, 1),
        t = e.node.getScreenCTM();
        return e.remove(), new n.Matrix(t)
    }
return new n.Matrix(this.node.getScreenCTM())
}
}
}),
n.Point = n.invent({

    create: function(e, t) {

        var n, r = {

            x: 0,
            y: 0
        };
    n = Array.isArray(e) ? {

        x: e[0],
        y: e[1]
    } : "object"   == =  o(e) ? {

    x: e.x,
    y: e.y
} : null  !=  e ? {

x: e,
y: null  !=  t ? t : e
} : r, this.x = n.x, this.y = n.y
},
extend: {

    clone: function() {

        return new n.Point(this)
    },
morph: function(e, t) {

    return this.destination = new n.Point(e, t), this
},
at: function(e) {

    return this.destination ? new n.Point({

        x: this.x + (this.destination.x - this.x) * e,
        y: this.y + (this.destination.y - this.y) * e
    }) : this
},
native: function() {

    var e = n.parser.native.createSVGPoint();
    return e.x = this.x, e.y = this.y, e
},
transform: function(e) {

    return new n.Point(this.native().matrixTransform(e.native()))
}
}
}),
n.extend(n.Element, {

    point: function(e, t) {

        return new n.Point(e, t).transform(this.screenCTM().inverse())
    }
}),
n.extend(n.Element, {

    attr: function(e, t, r) {

        if (null  ==  e) {

            for (e = {
            }, r = (t = this.node.attributes).length - 1; r  >=  0; r--) e[t[r].nodeName] = n.regex.isNumber.test(t[r].nodeValue) ? parseFloat(t[r].nodeValue) : t[r].nodeValue;
        return e
    }
if ("object"  ==  o(e))
for (t in e) this.attr(t, e[t]);
else if (null   == =  t) this.node.removeAttribute(e);
else {

    if (null  ==  t) return null  ==  (t = this.node.getAttribute(e)) ? n.defaults.attrs[e] : n.regex.isNumber.test(t) ? parseFloat(t) : t;
    "stroke-width"  ==  e ? this.attr("stroke", parseFloat(t) > 0 ? this._stroke : null) : "stroke"  ==  e  &&  (this._stroke = t), "fill"  !=  e  &&  "stroke"  !=  e  ||  (n.regex.isImage.test(t)  &&  (t = this.doc().defs().image(t, 0, 0)), t instanceof n.Image  &&  (t = this.doc().defs().pattern(0, 0, (function() {

        this.add(t)
    })))), "number"  ==  typeof t ? t = new n.Number(t) : n.Color.isColor(t) ? t = new n.Color(t) : Array.isArray(t)  &&  (t = new n.Array(t)), "leading"  ==  e ? this.leading  &&  this.leading(t) : "string"  ==  typeof r ? this.node.setAttributeNS(r, e, t.toString()) : this.node.setAttribute(e, t.toString()), !this.rebuild  ||  "font-size"  !=  e  &&  "x"  !=  e  ||  this.rebuild(e, t)
}
return this
}
}),
n.extend(n.Element, {

    transform: function(e, t) {

        var r, i, a = this;
        if ("object"  ! ==   o(e)) return r = new n.Matrix(a).extract(), "string"  ==  typeof e ? r[e] : r;
        if (r = new n.Matrix(a), t = !!t  ||  !!e.relative, null  !=  e.a) r = t ? r.multiply(new n.Matrix(e)) : new n.Matrix(e);
        else if (null  !=  e.rotation) _(e, a), r = t ? r.rotate(e.rotation, e.cx, e.cy) : r.rotate(e.rotation - r.extract().rotation, e.cx, e.cy);
        else if (null  !=  e.scale  ||  null  !=  e.scaleX  ||  null  !=  e.scaleY) {

            if (_(e, a), e.scaleX = null  !=  e.scale ? e.scale : null  !=  e.scaleX ? e.scaleX : 1, e.scaleY = null  !=  e.scale ? e.scale : null  !=  e.scaleY ? e.scaleY : 1, !t) {

                var u = r.extract();
                e.scaleX = 1 * e.scaleX / u.scaleX, e.scaleY = 1 * e.scaleY / u.scaleY
            }
        r = r.scale(e.scaleX, e.scaleY, e.cx, e.cy)
    } else null  !=  e.skew  ||  null  !=  e.skewX  ||  null  !=  e.skewY ? (_(e, a), e.skewX = null  !=  e.skew ? e.skew : null  !=  e.skewX ? e.skewX : 0, e.skewY = null  !=  e.skew ? e.skew : null  !=  e.skewY ? e.skewY : 0, t  ||  (u = r.extract(), r = r.multiply((new n.Matrix).skew(u.skewX, u.skewY, e.cx, e.cy).inverse())), r = r.skew(e.skewX, e.skewY, e.cx, e.cy)) : e.flip ? ("x"  ==  e.flip  ||  "y"  ==  e.flip ? e.offset = null  ==  e.offset ? a.bbox()["c" + e.flip] : e.offset : null  ==  e.offset ? (i = a.bbox(), e.flip = i.cx, e.offset = i.cy) : e.flip = e.offset, r = (new n.Matrix).flip(e.flip, e.offset)) : null  ==  e.x  &&  null  ==  e.y  ||  (t ? r = r.translate(e.x, e.y) : (null  !=  e.x  &&  (r.e = e.x), null  !=  e.y  &&  (r.f = e.y)));
return this.attr("transform", r)
}
}),
n.extend(n.FX, {

    transform: function(e, t) {

        var r, i, a = this.target();
        return "object"  ! ==   o(e) ? (r = new n.Matrix(a).extract(), "string"  ==  typeof e ? r[e] : r) : (t = !!t  ||  !!e.relative, null  !=  e.a ? r = new n.Matrix(e) : null  !=  e.rotation ? (_(e, a), r = new n.Rotate(e.rotation, e.cx, e.cy)) : null  !=  e.scale  ||  null  !=  e.scaleX  ||  null  !=  e.scaleY ? (_(e, a), e.scaleX = null  !=  e.scale ? e.scale : null  !=  e.scaleX ? e.scaleX : 1, e.scaleY = null  !=  e.scale ? e.scale : null  !=  e.scaleY ? e.scaleY : 1, r = new n.Scale(e.scaleX, e.scaleY, e.cx, e.cy)) : null  !=  e.skewX  ||  null  !=  e.skewY ? (_(e, a), e.skewX = null  !=  e.skewX ? e.skewX : 0, e.skewY = null  !=  e.skewY ? e.skewY : 0, r = new n.Skew(e.skewX, e.skewY, e.cx, e.cy)) : e.flip ? ("x"  ==  e.flip  ||  "y"  ==  e.flip ? e.offset = null  ==  e.offset ? a.bbox()["c" + e.flip] : e.offset : null  ==  e.offset ? (i = a.bbox(), e.flip = i.cx, e.offset = i.cy) : e.flip = e.offset, r = (new n.Matrix).flip(e.flip, e.offset)) : null  ==  e.x  &&  null  ==  e.y  ||  (r = new n.Translate(e.x, e.y)), r ? (r.relative = t, this.last().transforms.push(r), this._callStart()) : this)
    }
}),
n.extend(n.Element, {

    untransform: function() {

        return this.attr("transform", null)
    },
matrixify: function() {

    return (this.attr("transform")  ||  "").split(n.regex.transforms).slice(0, -1).map((function(e) {

        var t = e.trim().split("(");
        return [t[0], t[1].split(n.regex.delimiter).map((function(e) {

                return parseFloat(e)
            }))]
})).reduce((function(e, t) {

return "matrix"  ==  t[0] ? e.multiply(y(t[1])) : e[t[0]].apply(e, t[1])
}), new n.Matrix)
},
toParent: function(e) {

    if (this  ==  e) return this;
    var t = this.screenCTM(),
    n = e.screenCTM().inverse();
    return this.addTo(e).untransform().transform(n.multiply(t)), this
},
toDoc: function() {

    return this.toParent(this.doc())
}
}),
n.Transformation = n.invent({

    create: function(e, t) {

        if (arguments.length > 1  &&  "boolean"  !=  typeof t) return this.constructor.call(this, [].slice.call(arguments));
        if (Array.isArray(e))
        for (var n = 0, r = this.arguments.length; n < r; ++n) this[this.arguments[n]] = e[n];
        else if ("object"  ==  o(e))
        for (n = 0, r = this.arguments.length; n < r; ++n) this[this.arguments[n]] = e[this.arguments[n]];
        this.inversed = !1, !0   == =  t  &&  (this.inversed = !0)
    },
extend: {

    arguments: [],
    method: "",
    at: function(e) {

        for (var t = [], r = 0, i = this.arguments.length; r < i; ++r) t.push(this[this.arguments[r]]);
        var o = this._undo  ||  new n.Matrix;
        return o = (new n.Matrix).morph(n.Matrix.prototype[this.method].apply(o, t)).at(e), this.inversed ? o.inverse() : o
    },
undo: function(e) {

    for (var t = 0, r = this.arguments.length; t < r; ++t) e[this.arguments[t]] = void 0   == =  this[this.arguments[t]] ? 0 : e[this.arguments[t]];
    return e.cx = this.cx, e.cy = this.cy, this._undo = new(n[h(this.method)])(e, !0).at(1), this
}
}
}),
n.Translate = n.invent({

    parent: n.Matrix,
    inherit: n.Transformation,
    create: function(e, t) {

        this.constructor.apply(this, [].slice.call(arguments))
    },
extend: {

    arguments: ["transformedX", "transformedY"],
    method: "translate"
}
}),
n.Rotate = n.invent({

    parent: n.Matrix,
    inherit: n.Transformation,
    create: function(e, t) {

        this.constructor.apply(this, [].slice.call(arguments))
    },
extend: {

    arguments: ["rotation", "cx", "cy"],
    method: "rotate",
    at: function(e) {

        var t = (new n.Matrix).rotate((new n.Number).morph(this.rotation - (this._undo ? this._undo.rotation : 0)).at(e), this.cx, this.cy);
        return this.inversed ? t.inverse() : t
    },
undo: function(e) {

    return this._undo = e, this
}
}
}),
n.Scale = n.invent({

    parent: n.Matrix,
    inherit: n.Transformation,
    create: function(e, t) {

        this.constructor.apply(this, [].slice.call(arguments))
    },
extend: {

    arguments: ["scaleX", "scaleY", "cx", "cy"],
    method: "scale"
}
}),
n.Skew = n.invent({

    parent: n.Matrix,
    inherit: n.Transformation,
    create: function(e, t) {

        this.constructor.apply(this, [].slice.call(arguments))
    },
extend: {

    arguments: ["skewX", "skewY", "cx", "cy"],
    method: "skew"
}
}),
n.extend(n.Element, {

    style: function(e, t) {

        if (0  ==  arguments.length) return this.node.style.cssText  ||  "";
        if (arguments.length < 2)
        if ("object"  ==  o(e))
        for (t in e) this.style(t, e[t]);
        else {

            if (!n.regex.isCss.test(e)) return this.node.style[p(e)];
            for (e = e.split(/\s*;\s*/).filter((function(e) {

                return !!e
            })).map((function(e) {

            return e.split(/\s*:\s*/)
        })); t = e.pop();) this.style(t[0], t[1])
}
else this.node.style[p(e)] = null   == =  t  ||  n.regex.isBlank.test(t) ? "" : t;
return this
}
}),
n.Parent = n.invent({

    create: function(e) {

        this.constructor.call(this, e)
    },
inherit: n.Element,
extend: {

    children: function() {

        return n.utils.map(n.utils.filterSVGElements(this.node.childNodes), (function(e) {

            return n.adopt(e)
        }))
},
add: function(e, t) {

    return null  ==  t ? this.node.appendChild(e.node) : e.node  !=  this.node.childNodes[t]  &&  this.node.insertBefore(e.node, this.node.childNodes[t]), this
},
put: function(e, t) {

    return this.add(e, t), e
},
has: function(e) {

    return this.index(e)  >=  0
},
index: function(e) {

    return [].slice.call(this.node.childNodes).indexOf(e.node)
},
get: function(e) {

    return n.adopt(this.node.childNodes[e])
},
first: function() {

    return this.get(0)
},
last: function() {

    return this.get(this.node.childNodes.length - 1)
},
each: function(e, t) {

    var r, i, o = this.children();
    for (r = 0, i = o.length; r < i; r++) o[r] instanceof n.Element  &&  e.apply(o[r], [r, o]), t  &&  o[r] instanceof n.Container  &&  o[r].each(e, t);
    return this
},
removeElement: function(e) {

    return this.node.removeChild(e.node), this
},
clear: function() {

    for (; this.node.hasChildNodes();) this.node.removeChild(this.node.lastChild);
    return delete this._defs, this
},
defs: function() {

    return this.doc().defs()
}
}
}),
n.extend(n.Parent, {

    ungroup: function(e, t) {

        return 0   == =  t  ||  this instanceof n.Defs  ||  this.node  ==  n.parser.draw  ||  (e = e  ||  (this instanceof n.Doc ? this : this.parent(n.Parent)), t = t  ||  1 / 0, this.each((function() {

            return this instanceof n.Defs ? this : this instanceof n.Parent ? this.ungroup(e, t - 1) : this.toParent(e)
        })), this.node.firstChild  ||  this.remove()), this
},
flatten: function(e, t) {

    return this.ungroup(e, t)
}
}),
n.Container = n.invent({

    create: function(e) {

        this.constructor.call(this, e)
    },
inherit: n.Parent
}),
n.ViewBox = n.invent({

    create: function(e) {

        var t, r, i, a, u, s, l, c = [0, 0, 0, 0],
        f = 1,
        d = 1,
        p = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/gi;
        if (e instanceof n.Element) {

            for (s = e, l = e, u = (e.attr("viewBox")  ||  "").match(p), e.bbox, i = new n.Number(e.width()), a = new n.Number(e.height());
            "%"  ==  i.unit;) f  *=  i.value, i = new n.Number(s instanceof n.Doc ? s.parent().offsetWidth : s.parent().width()), s = s.parent();
            for (;
            "%"  ==  a.unit;) d  *=  a.value, a = new n.Number(l instanceof n.Doc ? l.parent().offsetHeight : l.parent().height()), l = l.parent();
            this.x = 0, this.y = 0, this.width = i * f, this.height = a * d, this.zoom = 1, u  &&  (t = parseFloat(u[0]), r = parseFloat(u[1]), i = parseFloat(u[2]), a = parseFloat(u[3]), this.zoom = this.width / this.height > i / a ? this.height / a : this.width / i, this.x = t, this.y = r, this.width = i, this.height = a)
        } else e = "string"  ==  typeof e ? e.match(p).map((function(e) {

        return parseFloat(e)
    })) : Array.isArray(e) ? e : "object"  ==  o(e) ? [e.x, e.y, e.width, e.height] : 4  ==  arguments.length ? [].slice.call(arguments) : c, this.x = e[0], this.y = e[1], this.width = e[2], this.height = e[3]
},
extend: {

    toString: function() {

        return this.x + " " + this.y + " " + this.width + " " + this.height
    },
morph: function(e, t, r, i) {

    return this.destination = new n.ViewBox(e, t, r, i), this
},
at: function(e) {

    return this.destination ? new n.ViewBox([this.x + (this.destination.x - this.x) * e, this.y + (this.destination.y - this.y) * e, this.width + (this.destination.width - this.width) * e, this.height + (this.destination.height - this.height) * e]) : this
}
},
parent: n.Container,
construct: {

    viewbox: function(e, t, r, i) {

        return 0  ==  arguments.length ? new n.ViewBox(this) : this.attr("viewBox", new n.ViewBox(e, t, r, i))
    }
}
}),
["click",
    "dblclick",
    "mousedown",
    "mouseup",
    "mouseover",
    "mouseout",
    "mousemove",
    "mouseenter",
    "mouseleave",
    "touchstart",
    "touchmove",
    "touchleave",
    "touchend",
    "touchcancel"].forEach((function(e) {

    n.Element.prototype[e] = function(t) {

        return null  ==  t ? n.off(this, e) : n.on(this, e, t), this
    }
})),
n.listenerId = 0,
n.on = function(e, t, r, i, o) {

    var a = r.bind(i  ||  e),
    u = e instanceof n.Element ? e.node : e;
    u.instance = u.instance  ||  {

        _events: {
        }
};
var s = u.instance._events;
r._svgjsListenerId  ||  (r._svgjsListenerId = ++n.listenerId),
t.split(n.regex.delimiter).forEach((function(e) {

    var t = e.split(".")[0],
    n = e.split(".")[1]  ||  "*";
    s[t] = s[t]  ||  {
    }, s[t][n] = s[t][n]  ||  {
}, s[t][n][r._svgjsListenerId] = a, u.addEventListener(t, a, o  ||  !1)
}))
},
n.off = function(e, t, r, i) {

    var o = e instanceof n.Element ? e.node : e;
    if (o.instance  &&  ("function"  !=  typeof r  ||  (r = r._svgjsListenerId))) {

        var a = o.instance._events;
        (t  ||  "").split(n.regex.delimiter).forEach((function(e) {

            var t, u, s = e  &&  e.split(".")[0],
            l = e  &&  e.split(".")[1];
            if (r) a[s]  &&  a[s][l  ||  "*"]  &&  (o.removeEventListener(s, a[s][l  ||  "*"][r], i  ||  !1), delete a[s][l  ||  "*"][r]);
            else if (s  &&  l) {

                if (a[s]  &&  a[s][l]) {

                    for (u in a[s][l]) n.off(o, [s, l].join("."), u);
                    delete a[s][l]
                }
        } else if (l)
    for (e in a)
    for (t in a[e]) l   == =  t  &&  n.off(o, [e, l].join("."));
    else if (s) {

        if (a[s]) {

            for (t in a[s]) n.off(o, [s, t].join("."));
            delete a[s]
        }
} else {

for (e in a) n.off(o, e);
o.instance._events = {
}
}
}))
}
},
n.extend(n.Element, {

    on: function(e, t, r, i) {

        return n.on(this, e, t, r, i), this
    },
off: function(e, t) {

    return n.off(this.node, e, t), this
},
fire: function(t, r) {

    return t instanceof e.Event ? this.node.dispatchEvent(t) : this.node.dispatchEvent(t = new n.CustomEvent(t, {

        detail: r,
        cancelable: !0
    })), this._event = t, this
},
event: function() {

    return this._event
}
}),
n.Defs = n.invent({

    create: "defs",
    inherit: n.Container
}),
n.G = n.invent({

    create: "g",
    inherit: n.Container,
    extend: {

        x: function(e) {

            return null  ==  e ? this.transform("x") : this.transform({

                x: e - this.x()
            }, !0)
    },
y: function(e) {

    return null  ==  e ? this.transform("y") : this.transform({

        y: e - this.y()
    }, !0)
},
cx: function(e) {

    return null  ==  e ? this.gbox().cx : this.x(e - this.gbox().width / 2)
},
cy: function(e) {

    return null  ==  e ? this.gbox().cy : this.y(e - this.gbox().height / 2)
},
gbox: function() {

    var e = this.bbox(),
    t = this.transform();
    return e.x  +=  t.x, e.x2  +=  t.x, e.cx  +=  t.x, e.y  +=  t.y, e.y2  +=  t.y, e.cy  +=  t.y, e
}
},
construct: {

    group: function() {

        return this.put(new n.G)
    }
}
}),
n.Doc = n.invent({

    create: function(e) {

        e  &&  ("svg"  ==  (e = "string"  ==  typeof e ? t.getElementById(e) : e).nodeName ? this.constructor.call(this, e) : (this.constructor.call(this, n.create("svg")), e.appendChild(this.node), this.size("100%", "100%")), this.namespace().defs())
    },
inherit: n.Container,
extend: {

    namespace: function() {

        return this.attr({

            xmlns: n.ns,
            version: "1.1"
        }).attr("xmlns:xlink", n.xlink, n.xmlns).attr("xmlns:svgjs", n.svgjs, n.xmlns)
},
defs: function() {

    var e;
    return this._defs  ||  ((e = this.node.getElementsByTagName("defs")[0]) ? this._defs = n.adopt(e) : this._defs = new n.Defs, this.node.appendChild(this._defs.node)), this._defs
},
parent: function() {

    return this.node.parentNode  &&  "#document"  !=  this.node.parentNode.nodeName  &&  "#document-fragment"  !=  this.node.parentNode.nodeName ? this.node.parentNode : null
},
spof: function() {

    var e = this.node.getScreenCTM();
    return e  &&  this.style("left", -e.e % 1 + "px").style("top", -e.f % 1 + "px"), this
},
remove: function() {

    return this.parent()  &&  this.parent().removeChild(this.node), this
},
clear: function() {

    for (; this.node.hasChildNodes();) this.node.removeChild(this.node.lastChild);
    return delete this._defs, n.parser.draw.parentNode  ||  this.node.appendChild(n.parser.draw), this
},
clone: function(e) {

    this.writeDataToDom();
    var t = this.node,
    n = x(t.cloneNode(!0));
    return e ? (e.node  ||  e).appendChild(n.node) : t.parentNode.insertBefore(n.node, t.nextSibling), n
}
}
}),
n.extend(n.Element, {

    siblings: function() {

        return this.parent().children()
    },
position: function() {

    return this.parent().index(this)
},
next: function() {

    return this.siblings()[this.position() + 1]
},
previous: function() {

    return this.siblings()[this.position() - 1]
},
forward: function() {

    var e = this.position() + 1,
    t = this.parent();
    return t.removeElement(this).add(this, e), t instanceof n.Doc  &&  t.node.appendChild(t.defs().node), this
},
backward: function() {

    var e = this.position();
    return e > 0  &&  this.parent().removeElement(this).add(this, e - 1), this
},
front: function() {

    var e = this.parent();
    return e.node.appendChild(this.node), e instanceof n.Doc  &&  e.node.appendChild(e.defs().node), this
},
back: function() {

    return this.position() > 0  &&  this.parent().removeElement(this).add(this, 0), this
},
before: function(e) {

    e.remove();
    var t = this.position();
    return this.parent().add(e, t), this
},
after: function(e) {

    e.remove();
    var t = this.position();
    return this.parent().add(e, t + 1), this
}
}),
n.Mask = n.invent({

    create: function() {

        this.constructor.call(this, n.create("mask")), this.targets = []
    },
inherit: n.Container,
extend: {

    remove: function() {

        for (var e = this.targets.length - 1; e  >=  0; e--) this.targets[e]  &&  this.targets[e].unmask();
        return this.targets = [], n.Element.prototype.remove.call(this), this
    }
},
construct: {

    mask: function() {

        return this.defs().put(new n.Mask)
    }
}
}),
n.extend(n.Element, {

    maskWith: function(e) {

        return this.masker = e instanceof n.Mask ? e : this.parent().mask().add(e), this.masker.targets.push(this), this.attr("mask", 'url("#' + this.masker.attr("id") + '")')
    },
unmask: function() {

    return delete this.masker, this.attr("mask", null)
}
}),
n.ClipPath = n.invent({

    create: function() {

        this.constructor.call(this, n.create("clipPath")), this.targets = []
    },
inherit: n.Container,
extend: {

    remove: function() {

        for (var e = this.targets.length - 1; e  >=  0; e--) this.targets[e]  &&  this.targets[e].unclip();
        return this.targets = [], this.parent().removeElement(this), this
    }
},
construct: {

    clip: function() {

        return this.defs().put(new n.ClipPath)
    }
}
}),
n.extend(n.Element, {

    clipWith: function(e) {

        return this.clipper = e instanceof n.ClipPath ? e : this.parent().clip().add(e), this.clipper.targets.push(this), this.attr("clip-path", 'url("#' + this.clipper.attr("id") + '")')
    },
unclip: function() {

    return delete this.clipper, this.attr("clip-path", null)
}
}),
n.Gradient = n.invent({

    create: function(e) {

        this.constructor.call(this, n.create(e + "Gradient")), this.type = e
    },
inherit: n.Container,
extend: {

    at: function(e, t, r) {

        return this.put(new n.Stop).update(e, t, r)
    },
update: function(e) {

    return this.clear(), "function"  ==  typeof e  &&  e.call(this, this), this
},
fill: function() {

    return "url(#" + this.id() + ")"
},
toString: function() {

    return this.fill()
},
attr: function(e, t, r) {

    return "transform"  ==  e  &&  (e = "gradientTransform"), n.Container.prototype.attr.call(this, e, t, r)
}
},
construct: {

    gradient: function(e, t) {

        return this.defs().gradient(e, t)
    }
}
}),
n.extend(n.Gradient, n.FX, {

    from: function(e, t) {

        return "radial"  ==  (this._target  ||  this).type ? this.attr({

            fx: new n.Number(e),
            fy: new n.Number(t)
        }) : this.attr({

        x1: new n.Number(e),
        y1: new n.Number(t)
    })
},
to: function(e, t) {

    return "radial"  ==  (this._target  ||  this).type ? this.attr({

        cx: new n.Number(e),
        cy: new n.Number(t)
    }) : this.attr({

    x2: new n.Number(e),
    y2: new n.Number(t)
})
}
}),
n.extend(n.Defs, {

    gradient: function(e, t) {

        return this.put(new n.Gradient(e)).update(t)
    }
}),
n.Stop = n.invent({

    create: "stop",
    inherit: n.Element,
    extend: {

        update: function(e) {

            return ("number"  ==  typeof e  ||  e instanceof n.Number)  &&  (e = {

                offset: arguments[0],
                color: arguments[1],
                opacity: arguments[2]
            }), null  !=  e.opacity  &&  this.attr("stop-opacity", e.opacity), null  !=  e.color  &&  this.attr("stop-color", e.color), null  !=  e.offset  &&  this.attr("offset", new n.Number(e.offset)), this
    }
}
}),
n.Pattern = n.invent({

    create: "pattern",
    inherit: n.Container,
    extend: {

        fill: function() {

            return "url(#" + this.id() + ")"
        },
    update: function(e) {

        return this.clear(), "function"  ==  typeof e  &&  e.call(this, this), this
    },
toString: function() {

    return this.fill()
},
attr: function(e, t, r) {

    return "transform"  ==  e  &&  (e = "patternTransform"), n.Container.prototype.attr.call(this, e, t, r)
}
},
construct: {

    pattern: function(e, t, n) {

        return this.defs().pattern(e, t, n)
    }
}
}),
n.extend(n.Defs, {

    pattern: function(e, t, r) {

        return this.put(new n.Pattern).update(r).attr({

            x: 0,
            y: 0,
            width: e,
            height: t,
            patternUnits: "userSpaceOnUse"
        })
}
}),
n.Shape = n.invent({

    create: function(e) {

        this.constructor.call(this, e)
    },
inherit: n.Element
}),
n.Bare = n.invent({

    create: function(e, t) {

        if (this.constructor.call(this, n.create(e)), t)
        for (var r in t.prototype) "function"  ==  typeof t.prototype[r]  &&  (this[r] = t.prototype[r])
    },
inherit: n.Element,
extend: {

    words: function(e) {

        for (; this.node.hasChildNodes();) this.node.removeChild(this.node.lastChild);
        return this.node.appendChild(t.createTextNode(e)), this
    }
}
}),
n.extend(n.Parent, {

    element: function(e, t) {

        return this.put(new n.Bare(e, t))
    }
}),
n.Symbol = n.invent({

    create: "symbol",
    inherit: n.Container,
    construct: {

        symbol: function() {

            return this.put(new n.Symbol)
        }
}
}),
n.Use = n.invent({

    create: "use",
    inherit: n.Shape,
    extend: {

        element: function(e, t) {

            return this.attr("href", (t  ||  "") + "#" + e, n.xlink)
        }
},
construct: {

    use: function(e, t) {

        return this.put(new n.Use).element(e, t)
    }
}
}),
n.Rect = n.invent({

    create: "rect",
    inherit: n.Shape,
    construct: {

        rect: function(e, t) {

            return this.put(new n.Rect).size(e, t)
        }
}
}),
n.Circle = n.invent({

    create: "circle",
    inherit: n.Shape,
    construct: {

        circle: function(e) {

            return this.put(new n.Circle).rx(new n.Number(e).divide(2)).move(0, 0)
        }
}
}),
n.extend(n.Circle, n.FX, {

    rx: function(e) {

        return this.attr("r", e)
    },
ry: function(e) {

    return this.rx(e)
}
}),
n.Ellipse = n.invent({

    create: "ellipse",
    inherit: n.Shape,
    construct: {

        ellipse: function(e, t) {

            return this.put(new n.Ellipse).size(e, t).move(0, 0)
        }
}
}),
n.extend(n.Ellipse, n.Rect, n.FX, {

    rx: function(e) {

        return this.attr("rx", e)
    },
ry: function(e) {

    return this.attr("ry", e)
}
}),
n.extend(n.Circle, n.Ellipse, {

    x: function(e) {

        return null  ==  e ? this.cx() - this.rx() : this.cx(e + this.rx())
    },
y: function(e) {

    return null  ==  e ? this.cy() - this.ry() : this.cy(e + this.ry())
},
cx: function(e) {

    return null  ==  e ? this.attr("cx") : this.attr("cx", e)
},
cy: function(e) {

    return null  ==  e ? this.attr("cy") : this.attr("cy", e)
},
width: function(e) {

    return null  ==  e ? 2 * this.rx() : this.rx(new n.Number(e).divide(2))
},
height: function(e) {

    return null  ==  e ? 2 * this.ry() : this.ry(new n.Number(e).divide(2))
},
size: function(e, t) {

    var r = g(this, e, t);
    return this.rx(new n.Number(r.width).divide(2)).ry(new n.Number(r.height).divide(2))
}
}),
n.Line = n.invent({

    create: "line",
    inherit: n.Shape,
    extend: {

        array: function() {

            return new n.PointArray([
                [this.attr("x1"), this.attr("y1")],
                [this.attr("x2"), this.attr("y2")]
            ])
    },
plot: function(e, t, r, i) {

    return null  ==  e ? this.array() : (e = void 0  ! ==   t ? {

        x1: e,
        y1: t,
        x2: r,
        y2: i
    } : new n.PointArray(e).toLine(), this.attr(e))
},
move: function(e, t) {

    return this.attr(this.array().move(e, t).toLine())
},
size: function(e, t) {

    var n = g(this, e, t);
    return this.attr(this.array().size(n.width, n.height).toLine())
}
},
construct: {

    line: function(e, t, r, i) {

        return n.Line.prototype.plot.apply(this.put(new n.Line), null  !=  e ? [e, t, r, i] : [0, 0, 0, 0])
    }
}
}),
n.Polyline = n.invent({

    create: "polyline",
    inherit: n.Shape,
    construct: {

        polyline: function(e) {

            return this.put(new n.Polyline).plot(e  ||  new n.PointArray)
        }
}
}),
n.Polygon = n.invent({

    create: "polygon",
    inherit: n.Shape,
    construct: {

        polygon: function(e) {

            return this.put(new n.Polygon).plot(e  ||  new n.PointArray)
        }
}
}),
n.extend(n.Polyline, n.Polygon, {

    array: function() {

        return this._array  ||  (this._array = new n.PointArray(this.attr("points")))
    },
plot: function(e) {

    return null  ==  e ? this.array() : this.clear().attr("points", "string"  ==  typeof e ? e : this._array = new n.PointArray(e))
},
clear: function() {

    return delete this._array, this
},
move: function(e, t) {

    return this.attr("points", this.array().move(e, t))
},
size: function(e, t) {

    var n = g(this, e, t);
    return this.attr("points", this.array().size(n.width, n.height))
}
}),
n.extend(n.Line, n.Polyline, n.Polygon, {

    morphArray: n.PointArray,
    x: function(e) {

        return null  ==  e ? this.bbox().x : this.move(e, this.bbox().y)
    },
y: function(e) {

    return null  ==  e ? this.bbox().y : this.move(this.bbox().x, e)
},
width: function(e) {

    var t = this.bbox();
    return null  ==  e ? t.width : this.size(e, t.height)
},
height: function(e) {

    var t = this.bbox();
    return null  ==  e ? t.height : this.size(t.width, e)
}
}),
n.Path = n.invent({

    create: "path",
    inherit: n.Shape,
    extend: {

        morphArray: n.PathArray,
        array: function() {

            return this._array  ||  (this._array = new n.PathArray(this.attr("d")))
        },
    plot: function(e) {

        return null  ==  e ? this.array() : this.clear().attr("d", "string"  ==  typeof e ? e : this._array = new n.PathArray(e))
    },
clear: function() {

    return delete this._array, this
},
move: function(e, t) {

    return this.attr("d", this.array().move(e, t))
},
x: function(e) {

    return null  ==  e ? this.bbox().x : this.move(e, this.bbox().y)
},
y: function(e) {

    return null  ==  e ? this.bbox().y : this.move(this.bbox().x, e)
},
size: function(e, t) {

    var n = g(this, e, t);
    return this.attr("d", this.array().size(n.width, n.height))
},
width: function(e) {

    return null  ==  e ? this.bbox().width : this.size(e, this.bbox().height)
},
height: function(e) {

    return null  ==  e ? this.bbox().height : this.size(this.bbox().width, e)
}
},
construct: {

    path: function(e) {

        return this.put(new n.Path).plot(e  ||  new n.PathArray)
    }
}
}),
n.Image = n.invent({

    create: "image",
    inherit: n.Shape,
    extend: {

        load: function(t) {

            if (!t) return this;
            var r = this,
            i = new e.Image;
            return n.on(i, "load", (function() {

                n.off(i);
                var e = r.parent(n.Pattern);
                null  ! ==   e  &&  (0  ==  r.width()  &&  0  ==  r.height()  &&  r.size(i.width, i.height), e  &&  0  ==  e.width()  &&  0  ==  e.height()  &&  e.size(r.width(), r.height()), "function"  ==  typeof r._loaded  &&  r._loaded.call(r, {

                    width: i.width,
                    height: i.height,
                    ratio: i.width / i.height,
                    url: t
                }))
        })), n.on(i, "error", (function(e) {

        n.off(i), "function"  ==  typeof r._error  &&  r._error.call(r, e)
    })), this.attr("href", i.src = this.src = t, n.xlink)
},
loaded: function(e) {

    return this._loaded = e, this
},
error: function(e) {

    return this._error = e, this
}
},
construct: {

    image: function(e, t, r) {

        return this.put(new n.Image).load(e).size(t  ||  0, r  ||  t  ||  0)
    }
}
}),
n.Text = n.invent({

    create: function() {

        this.constructor.call(this, n.create("text")), this.dom.leading = new n.Number(1.3), this._rebuild = !0, this._build = !1, this.attr("font-family", n.defaults.attrs["font-family"])
    },
inherit: n.Shape,
extend: {

    x: function(e) {

        return null  ==  e ? this.attr("x") : this.attr("x", e)
    },
y: function(e) {

    var t = this.attr("y"),
    n = "number"  ==  typeof t ? t - this.bbox().y : 0;
    return null  ==  e ? "number"  ==  typeof t ? t - n : t : this.attr("y", "number"  ==  typeof e.valueOf() ? e + n : e)
},
cx: function(e) {

    return null  ==  e ? this.bbox().cx : this.x(e - this.bbox().width / 2)
},
cy: function(e) {

    return null  ==  e ? this.bbox().cy : this.y(e - this.bbox().height / 2)
},
text: function(e) {

    if (void 0   == =  e) {

        e = "";
        for (var t = this.node.childNodes, r = 0, i = t.length; r < i; ++r) 0  !=  r  &&  3  !=  t[r].nodeType  &&  1  ==  n.adopt(t[r]).dom.newLined  &&  (e  +=  "\n"), e  +=  t[r].textContent;
        return e
    }
if (this.clear().build(!0), "function"  ==  typeof e) e.call(this, this);
else {

    r = 0;
    for (var o = (e = e.split("\n")).length; r < o; r++) this.tspan(e[r]).newLine()
}
return this.build(!1).rebuild()
},
size: function(e) {

    return this.attr("font-size", e).rebuild()
},
leading: function(e) {

    return null  ==  e ? this.dom.leading : (this.dom.leading = new n.Number(e), this.rebuild())
},
lines: function() {

    var e = (this.textPath  &&  this.textPath()  ||  this).node,
    t = n.utils.map(n.utils.filterSVGElements(e.childNodes), (function(e) {

        return n.adopt(e)
    }));
return new n.Set(t)
},
rebuild: function(e) {

    if ("boolean"  ==  typeof e  &&  (this._rebuild = e), this._rebuild) {

        var t = this,
        r = 0,
        i = this.dom.leading * new n.Number(this.attr("font-size"));
        this.lines().each((function() {

            this.dom.newLined  &&  (t.textPath()  ||  this.attr("x", t.attr("x")), "\n"  ==  this.text() ? r  +=  i : (this.attr("dy", i + r), r = 0))
        })), this.fire("rebuild")
}
return this
},
build: function(e) {

    return this._build = !!e, this
},
setData: function(e) {

    return this.dom = e, this.dom.leading = new n.Number(e.leading  ||  1.3), this
}
},
construct: {

    text: function(e) {

        return this.put(new n.Text).text(e)
    },
plain: function(e) {

    return this.put(new n.Text).plain(e)
}
}
}),
n.Tspan = n.invent({

    create: "tspan",
    inherit: n.Shape,
    extend: {

        text: function(e) {

            return null  ==  e ? this.node.textContent + (this.dom.newLined ? "\n" : "") : ("function"  ==  typeof e ? e.call(this, this) : this.plain(e), this)
        },
    dx: function(e) {

        return this.attr("dx", e)
    },
dy: function(e) {

    return this.attr("dy", e)
},
newLine: function() {

    var e = this.parent(n.Text);
    return this.dom.newLined = !0, this.dy(e.dom.leading * e.attr("font-size")).attr("x", e.x())
}
}
}),
n.extend(n.Text, n.Tspan, {

    plain: function(e) {

        return !1   == =  this._build  &&  this.clear(), this.node.appendChild(t.createTextNode(e)), this
    },
tspan: function(e) {

    var t = (this.textPath  &&  this.textPath()  ||  this).node,
    r = new n.Tspan;
    return !1   == =  this._build  &&  this.clear(), t.appendChild(r.node), r.text(e)
},
clear: function() {

    for (var e = (this.textPath  &&  this.textPath()  ||  this).node; e.hasChildNodes();) e.removeChild(e.lastChild);
    return this
},
length: function() {

    return this.node.getComputedTextLength()
}
}),
n.TextPath = n.invent({

    create: "textPath",
    inherit: n.Parent,
    parent: n.Text,
    construct: {

        morphArray: n.PathArray,
        path: function(e) {

            for (var t = new n.TextPath, r = this.doc().defs().path(e); this.node.hasChildNodes();) t.node.appendChild(this.node.firstChild);
            return this.node.appendChild(t.node), t.attr("href", "#" + r, n.xlink), this
        },
    array: function() {

        var e = this.track();
        return e ? e.array() : null
    },
plot: function(e) {

    var t = this.track(),
    n = null;
    return t  &&  (n = t.plot(e)), null  ==  e ? n : this
},
track: function() {

    var e = this.textPath();
    if (e) return e.reference("href")
},
textPath: function() {

    if (this.node.firstChild  &&  "textPath"  ==  this.node.firstChild.nodeName) return n.adopt(this.node.firstChild)
}
}
}),
n.Nested = n.invent({

    create: function() {

        this.constructor.call(this, n.create("svg")), this.style("overflow", "visible")
    },
inherit: n.Container,
construct: {

    nested: function() {

        return this.put(new n.Nested)
    }
}
}),
n.A = n.invent({

    create: "a",
    inherit: n.Container,
    extend: {

        to: function(e) {

            return this.attr("href", e, n.xlink)
        },
    show: function(e) {

        return this.attr("show", e, n.xlink)
    },
target: function(e) {

    return this.attr("target", e)
}
},
construct: {

    link: function(e) {

        return this.put(new n.A).to(e)
    }
}
}),
n.extend(n.Element, {

    linkTo: function(e) {

        var t = new n.A;
        return "function"  ==  typeof e ? e.call(t, t) : t.to(e), this.parent().put(t).put(this)
    }
}),
n.Marker = n.invent({

    create: "marker",
    inherit: n.Container,
    extend: {

        width: function(e) {

            return this.attr("markerWidth", e)
        },
    height: function(e) {

        return this.attr("markerHeight", e)
    },
ref: function(e, t) {

    return this.attr("refX", e).attr("refY", t)
},
update: function(e) {

    return this.clear(), "function"  ==  typeof e  &&  e.call(this, this), this
},
toString: function() {

    return "url(#" + this.id() + ")"
}
},
construct: {

    marker: function(e, t, n) {

        return this.defs().marker(e, t, n)
    }
}
}),
n.extend(n.Defs, {

    marker: function(e, t, r) {

        return this.put(new n.Marker).size(e, t).ref(e / 2, t / 2).viewbox(0, 0, e, t).attr("orient", "auto").update(r)
    }
}),
n.extend(n.Line, n.Polyline, n.Polygon, n.Path, {

    marker: function(e, t, r, i) {

        var o = ["marker"];
        return "all"  !=  e  &&  o.push(e), o = o.join("-"), e = arguments[1] instanceof n.Marker ? arguments[1] : this.doc().marker(t, r, i), this.attr(o, e)
    }
});
var s = {

    stroke: ["color",
        "width",
        "opacity",
        "linecap",
        "linejoin",
        "miterlimit",
        "dasharray",
        "dashoffset"],
    fill: ["color",
        "opacity",
        "rule"],
    prefix: function(e, t) {

        return "color"  ==  t ? e : e + "-" + t
    }
};

function l(e, t, r, i) {

    return r + i.replace(n.regex.dots, " .")
}

function c(e) {

    for (var t = e.slice(0), n = t.length; n--;) Array.isArray(t[n])  &&  (t[n] = c(t[n]));
    return t
}

function f(e, t) {

    return e instanceof t
}

function d(e, t) {

    return (e.matches  ||  e.matchesSelector  ||  e.msMatchesSelector  ||  e.mozMatchesSelector  ||  e.webkitMatchesSelector  ||  e.oMatchesSelector).call(e, t)
}

function p(e) {

    return e.toLowerCase().replace(/-(.)/g, (function(e, t) {

        return t.toUpperCase()
    }))
}

function h(e) {

    return e.charAt(0).toUpperCase() + e.slice(1)
}

function v(e) {

    return 4  ==  e.length ? ["#",
        e.substring(1, 2),
        e.substring(1, 2),
        e.substring(2, 3),
        e.substring(2, 3),
        e.substring(3, 4),
        e.substring(3, 4)].join("") : e
}

function m(e) {

    var t = e.toString(16);
    return 1  ==  t.length ? "0" + t : t
}

function g(e, t, n) {

    if (null  ==  t  ||  null  ==  n) {

        var r = e.bbox();
        null  ==  t ? t = r.width / r.height * n : null  ==  n  &&  (n = r.height / r.width * t)
    }
return {

    width: t,
    height: n
}
}

function b(e, t, n) {

    return {

        x: t * e.a + n * e.c + 0,
        y: t * e.b + n * e.d + 0
    }
}

function y(e) {

    return {

        a: e[0],
        b: e[1],
        c: e[2],
        d: e[3],
        e: e[4],
        f: e[5]
    }
}

function A(e) {

    return e instanceof n.Matrix  ||  (e = new n.Matrix(e)),
    e
}

function _(e, t) {

    e.cx = null  ==  e.cx ? t.bbox().cx : e.cx,
    e.cy = null  ==  e.cy ? t.bbox().cy : e.cy
}

function w(e) {

    for (var t = 0, n = e.length, r = ""; t < n; t++) r  +=  e[t][0],
    null  !=  e[t][1]  &&  (r  +=  e[t][1], null  !=  e[t][2]  &&  (r  +=  " ", r  +=  e[t][2], null  !=  e[t][3]  &&  (r  +=  " ", r  +=  e[t][3], r  +=  " ", r  +=  e[t][4], null  !=  e[t][5]  &&  (r  +=  " ", r  +=  e[t][5], r  +=  " ", r  +=  e[t][6], null  !=  e[t][7]  &&  (r  +=  " ", r  +=  e[t][7])))));
    return r + " "
}

function x(t) {

    for (var r = t.childNodes.length - 1; r  >=  0; r--) t.childNodes[r] instanceof e.SVGElement  &&  x(t.childNodes[r]);
    return n.adopt(t).id(n.eid(t.nodeName))
}

function E(e) {

    return null  ==  e.x  &&  (e.x = 0, e.y = 0, e.width = 0, e.height = 0),
    e.w = e.width,
    e.h = e.height,
    e.x2 = e.x + e.width,
    e.y2 = e.y + e.height,
    e.cx = e.x + e.width / 2,
    e.cy = e.y + e.height / 2,
    e
}

function S(e) {

    var t = (e  ||  "").toString().match(n.regex.reference);
    if (t) return t[1]
}

function O(e) {

    return Math.abs(e) > 1e-37 ? e : 0
}["fill",
"stroke"].forEach((function(e) {

var t, r = {
};
r[e] = function(r) {

    if (void 0   == =  r) return this;
    if ("string"  ==  typeof r  ||  n.Color.isRgb(r)  ||  r  &&  "function"  ==  typeof r.fill) this.attr(e, r);
    else
    for (t = s[e].length - 1; t  >=  0; t--) null  !=  r[s[e][t]]  &&  this.attr(s.prefix(e, s[e][t]), r[s[e][t]]);
    return this
}, n.extend(n.Element, n.FX, r)
})),
n.extend(n.Element, n.FX, {

    rotate: function(e, t, n) {

        return this.transform({

            rotation: e,
            cx: t,
            cy: n
        })
},
skew: function(e, t, n, r) {

    return 1  ==  arguments.length  ||  3  ==  arguments.length ? this.transform({

        skew: e,
        cx: t,
        cy: n
    }) : this.transform({

    skewX: e,
    skewY: t,
    cx: n,
    cy: r
})
},
scale: function(e, t, n, r) {

    return 1  ==  arguments.length  ||  3  ==  arguments.length ? this.transform({

        scale: e,
        cx: t,
        cy: n
    }) : this.transform({

    scaleX: e,
    scaleY: t,
    cx: n,
    cy: r
})
},
translate: function(e, t) {

    return this.transform({

        x: e,
        y: t
    })
},
flip: function(e, t) {

    return t = "number"  ==  typeof e ? e : t, this.transform({

        flip: e  ||  "both",
        offset: t
    })
},
matrix: function(e) {

    return this.attr("transform", new n.Matrix(6  ==  arguments.length ? [].slice.call(arguments) : e))
},
opacity: function(e) {

    return this.attr("opacity", e)
},
dx: function(e) {

    return this.x(new n.Number(e).plus(this instanceof n.FX ? 0 : this.x()), !0)
},
dy: function(e) {

    return this.y(new n.Number(e).plus(this instanceof n.FX ? 0 : this.y()), !0)
},
dmove: function(e, t) {

    return this.dx(e).dy(t)
}
}),
n.extend(n.Rect, n.Ellipse, n.Circle, n.Gradient, n.FX, {

    radius: function(e, t) {

        var r = (this._target  ||  this).type;
        return "radial"  ==  r  ||  "circle"  ==  r ? this.attr("r", new n.Number(e)) : this.rx(e).ry(null  ==  t ? e : t)
    }
}),
n.extend(n.Path, {

    length: function() {

        return this.node.getTotalLength()
    },
pointAt: function(e) {

    return this.node.getPointAtLength(e)
}
}),
n.extend(n.Parent, n.Text, n.Tspan, n.FX, {

    font: function(e, t) {

        if ("object"  ==  o(e))
        for (t in e) this.font(t, e[t]);
        return "leading"  ==  e ? this.leading(t) : "anchor"  ==  e ? this.attr("text-anchor", t) : "size"  ==  e  ||  "family"  ==  e  ||  "weight"  ==  e  ||  "stretch"  ==  e  ||  "variant"  ==  e  ||  "style"  ==  e ? this.attr("font-" + e, t) : this.attr(e, t)
    }
}),
n.Set = n.invent({

    create: function(e) {

        e instanceof n.Set ? this.members = e.members.slice() : Array.isArray(e) ? this.members = e : this.clear()
    },
extend: {

    add: function() {

        var e, t, n = [].slice.call(arguments);
        for (e = 0, t = n.length; e < t; e++) this.members.push(n[e]);
        return this
    },
remove: function(e) {

    var t = this.index(e);
    return t > -1  &&  this.members.splice(t, 1), this
},
each: function(e) {

    for (var t = 0, n = this.members.length; t < n; t++) e.apply(this.members[t], [t, this.members]);
    return this
},
clear: function() {

    return this.members = [], this
},
length: function() {

    return this.members.length
},
has: function(e) {

    return this.index(e)  >=  0
},
index: function(e) {

    return this.members.indexOf(e)
},
get: function(e) {

    return this.members[e]
},
first: function() {

    return this.get(0)
},
last: function() {

    return this.get(this.members.length - 1)
},
valueOf: function() {

    return this.members
},
bbox: function() {

    if (0  ==  this.members.length) return new n.RBox;
    var e = this.members[0].rbox(this.members[0].doc());
    return this.each((function() {

        e = e.merge(this.rbox(this.doc()))
    })), e
}
},
construct: {

    set: function(e) {

        return new n.Set(e)
    }
}
}),
n.FX.Set = n.invent({

    create: function(e) {

        this.set = e
    }
}),
n.Set.inherit = function() {

    var e = [];
    for (var t in n.Shape.prototype) "function"  ==  typeof n.Shape.prototype[t]  &&  "function"  !=  typeof n.Set.prototype[t]  &&  e.push(t);
    for (var t in e.forEach((function(e) {

        n.Set.prototype[e] = function() {

            for (var t = 0, r = this.members.length; t < r; t++) this.members[t]  &&  "function"  ==  typeof this.members[t][e]  &&  this.members[t][e].apply(this.members[t], arguments);
            return "animate"  ==  e ? this.fx  ||  (this.fx = new n.FX.Set(this)) : this
        }
})), e = [], n.FX.prototype) "function"  ==  typeof n.FX.prototype[t]  &&  "function"  !=  typeof n.FX.Set.prototype[t]  &&  e.push(t);
e.forEach((function(e) {

    n.FX.Set.prototype[e] = function() {

        for (var t = 0, n = this.set.members.length; t < n; t++) this.set.members[t].fx[e].apply(this.set.members[t].fx, arguments);
        return this
    }
}))
},
n.extend(n.Element, {

    data: function(e, t, n) {

        if ("object"  ==  o(e))
        for (t in e) this.data(t, e[t]);
        else if (arguments.length < 2) try {

            return JSON.parse(this.attr("data-" + e))
        } catch (t) {

        return this.attr("data-" + e)
    } else this.attr("data-" + e, null   == =  t ? null : !0   == =  n  ||  "string"  ==  typeof t  ||  "number"  ==  typeof t ? t : JSON.stringify(t));
return this
}
}),
n.extend(n.Element, {

    remember: function(e, t) {

        if ("object"  ==  o(arguments[0]))
        for (var t in e) this.remember(t, e[t]);
        else {

            if (1  ==  arguments.length) return this.memory()[e];
            this.memory()[e] = t
        }
    return this
},
forget: function() {

    if (0  ==  arguments.length) this._memory = {
    };
else
for (var e = arguments.length - 1; e  >=  0; e--) delete this.memory()[arguments[e]];
return this
},
memory: function() {

    return this._memory  ||  (this._memory = {
    })
}
}),
n.get = function(e) {

    var r = t.getElementById(S(e)  ||  e);
    return n.adopt(r)
},
n.select = function(e, r) {

    return new n.Set(n.utils.map((r  ||  t).querySelectorAll(e), (function(e) {

        return n.adopt(e)
    })))
},
n.extend(n.Parent, {

    select: function(e) {

        return n.select(e, this.node)
    }
});
var M = "abcdef".split("");
if ("function"  !=  typeof e.CustomEvent) {

    var P = function(e, n) {

        n = n  ||  {

            bubbles: !1,
            cancelable: !1,
            detail: void 0
        };
    var r = t.createEvent("CustomEvent");
    return r.initCustomEvent(e, n.bubbles, n.cancelable, n.detail),
    r
};
P.prototype = e.Event.prototype,
n.CustomEvent = P
} else n.CustomEvent = e.CustomEvent;
return function(t) {

    for (var n = 0, r = ["moz", "webkit"], i = 0; i < r.length  &&  !e.requestAnimationFrame; ++i) t.requestAnimationFrame = t[r[i] + "RequestAnimationFrame"],
    t.cancelAnimationFrame = t[r[i] + "CancelAnimationFrame"]  ||  t[r[i] + "CancelRequestAnimationFrame"];
    t.requestAnimationFrame = t.requestAnimationFrame  ||  function(e) {

        var r = (new Date).getTime(),
        i = Math.max(0, 16 - (r - n)),
        o = t.setTimeout((function() {

            e(r + i)
        }), i);
    return n = r + i,
    o
},
t.cancelAnimationFrame = t.cancelAnimationFrame  ||  t.clearTimeout
}(e),
n
}(i, i.document)
}.call(t, n, t, e),
void 0   == =  r  ||  (e.exports = r)
}
