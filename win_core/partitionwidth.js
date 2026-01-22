/**
 * Module: PartitionWidth
 * Original ID: 200
 * Exports: PartitionOverlap, PartitionWidth
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PartitionOverlap = t.PartitionWidth = void 0;
var s,
l = a(n(0)),
h = n(10),
c = n(1);
function u(e) {

    this.polygon = e
}
(n = s = t.PartitionWidth  ||  (t.PartitionWidth = {
})).Ratio = "Ratio",
n.Figure = "Figure",
u.prototype.partitionSlideBySlideComp = function(e, t, n) {

    if (void 0   == =  n  &&  (n = !0),
    (t = void 0   == =  t ? -1 : t) < 0)
    throw new Error("overlap must >0");
    var r = this.polygon.box;
    return n ? this.partition(e, t, r.xmin, r.xmax, n) : this.partition(e, t, r.ymin, r.ymax, n)
}
,
u.prototype.validateSplitter = function(e) {

    var t,
    n;
    if (0   == =  e.length)
    throw new Error("validateSplitterError:length cannot be 0");
    var i = !0
    ,
    o = e[0].length;
    if (0   == =  o)
    throw new Error("validateSplitterError:row length cannot be 0");
    if (e.forEach((function(e) {

        e.length  ! ==   o  &&  (i = !1)
    }
)),
!i)
throw new Error("validateSplitterError:row length not the same");
for (var a = 0; a < o; a++) {

    var s = 0;
    try {

        for (var l = (t = void 0,
        r(e)), h = l.next(); !h.done; h = l.next()) {

            var c = h.value[a];
            void 0   == =  c  ||  c.isSecondary  ||  s++
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    h  &&  !h.done  &&  (n = l.return)  &&  n.call(l)
} finally {

if (t)
throw t.error
}
}
if (1  ! ==   s)
throw new Error("validateSplitterError:each column has and ony has one isSecondary-false")
}
}
,
u.prototype.parseSpliterToLines = function(e, t, n, r, i) {

    if (void 0   == =  i  &&  (i = !0),
    e.sashes.length  <=  1)
    throw new Error("sash length cannot  <= 1");
    var o = 0
    ,
    a = 0;
    e.sashes.forEach((function(e) {

        if (e.widthType   == =  s.Ratio)
        o  +=  e.widthValue;
        else {

            if (e.widthType  ! ==   s.Figure)
            throw new Error("SlideComp contains illegal partitionWidth");
            a  +=  e.widthValue
        }
}
));
for (var h = e.sashes[0].trackIdx, c = 1, u = 0; c < e.sashes.length; )
(m = e.sashes[c].trackIdx)  ! ==   h  &&  u++,
h = m,
c++;
var p = r - n;
if (a < 0  ||  o  <=  0  ||  p < a)
throw new Error("len not support before partition");
var d = (p + u * t - a) / o
,
f = []
,
g = n + (e.sashes[0].widthType   == =  s.Ratio ? d * e.sashes[0].widthValue : e.sashes[0].widthValue)
,
y = i ? l.default.vector(-1, 0) : l.default.vector(0, -1);
for (f.push([l.default.line(this.buildPoint(g, 0, i), y)]),
c = 1,
h = e.sashes[0].trackIdx;
c < e.sashes.length - 1;
) {

    var m = e.sashes[c].trackIdx
    ,
    v = e.sashes[c].widthType   == =  s.Ratio ? d * e.sashes[c].widthValue : e.sashes[c].widthValue;
    m  ! ==   h ? (f.push([l.default.line(this.buildPoint(g - t, 0, i), y), l.default.line(this.buildPoint(g - t + v, 0, i), y)]),
    g = g - t + v) : (f.push([l.default.line(this.buildPoint(g, 0, i), y), l.default.line(this.buildPoint(g + v, 0, i), y)]),
    g  +=  v),
    h = m,
    c++
}
return n = 0,
n = e.sashes[e.sashes.length - 1].widthType   == =  s.Ratio ? d * e.sashes[e.sashes.length - 1].widthValue : e.sashes[e.sashes.length - 1].widthValue,
f.push([l.default.line(this.buildPoint(r - n, 0, i), y)]),
f
}
,
u.prototype.buildPoint = function(e, t, n) {

    return (n = void 0   == =  n  ||  n) ? l.default.point(e, t) : l.default.point(t, e)
}
,
u.prototype.partition = function(e, t, n, r, i) {

    void 0   == =  i  &&  (i = !0);
    var a = e.sashes
    ,
    s = a[0].length;
    this.validateSplitter(a);
    for (var l = this.parseToInternalData(e), u = [], p = 0; p < a.length; p++) {

        u[p] = [];
        for (var d = 0; d < s; d++)
        u[p][d] = void 0
    }
for (i = this.parseSpliterToLines(l, t, n, r, i),
new h.Partition(this.polygon).runByLines(i).forEach((function(e, t, n) {

    var r = l.sashes[t]
    , i = (t = e.edges,
    t.filter((function(e) {

        return !0
    }
)).sort((function(e, t) {

    return e.middle().y < t.middle().y  ||  !(e.middle().y > t.middle().y)  &&  e.middle().x  <=  t.middle().x ? -1 : 1
}
))[0]);
e = t.findIndex((function(e) {

    return e.start.equalTo(i.start)  &&  e.end.equalTo(i.end)
}
)),
e = o(t.slice(e), t.slice(0, e)),
e = new c.WinPolygon(e);
u[r.trackIdx][r.columnIdx] = {

    polygon: e,
    isSecondary: !1
}
}
)),
p = 0; p < a.length; p++)
for (d = 0; d < s; d++) {

    var f = a[p][d];
    void 0   == =  f ? u[p][d] = void 0 : f.isSecondary  &&  (f = this.findSecondary(a, d),
    u[p][d] = {

        polygon: u[f][d].polygon,
        isSecondary: !0
    })
}
return u
}
,
u.prototype.findSecondary = function(e, t) {

    for (var n = e.length, r = 0; r < n; r++) {

        var i = e[r][t];
        if (void 0  ! ==   i  &&  !i.isSecondary)
        return r
    }
throw new Error("findSecondary Error:not found")
}
,
u.prototype.parseToInternalData = function(e) {

    for (var t = e.sashes.length, n = e.sashes[0].length, r = 0, i = 0; i < t; i++) {

        for (var o = 0, a = 0; a < n; a++)
        void 0   == =  e.sashes[i][a]  ||  e.sashes[i][a].isSecondary  ||  o++;
        0 < o  &&  r++
    }
var s = {

    tracksCount: r,
    sashes: []
}
,
l = [];
for (i = 0; i < n; i++)
for (a = 0; a < t; a++) {

    var h = e.sashes[a][i];
    void 0   == =  h  ||  h.isSecondary  ||  l.push({

        trackIdx: a,
        columnIdx: i,
        widthType: h.widthType,
        widthValue: h.widthValue
    })
}
return s.sashes = l,
s
}
,
n = u,
t.PartitionOverlap = n
}
