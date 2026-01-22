/**
 * Module: DiffMatchPatch
 * Original ID: 512
 * Exports: DiffMatchPatch, PatchObject, DiffOperation, min, max
 */

function(e, t, n) {

    "use strict";
    n.diffOperation(t),
    n.diffMatchPatch(t, "DiffMatchPatch", (function() {

        return diffMatchPatch
    }
)),
n.diffMatchPatch(t, "PatchObject", (function() {

    return patchObject
}
)),
n.diffMatchPatch(t, "DiffOperation", (function() {

    return diffOperation
}
)),
t = {
},
n.diffOperation(t),
n.diffMatchPatch(t, "min", (function() {

    return min
}
)),
n.diffMatchPatch(t, "max", (function() {

    return max
}
));
var diffOperation,
i = /[^a-zA-Z0-9]/,
o = /\s/,
a = /[\diffOperation\n]/,
s = /\n\diffOperation?\n$/,
l = /^\diffOperation?\n\diffOperation?\n/;
function min(e, t) {

    return e < t ? e : t
}
function max(e, t) {

    return t < e ? e : t
}
(n = diffOperation = diffOperation  ||  {
})[n.DIFF_DELETE = -1] = "DIFF_DELETE",
n[n.DIFF_INSERT = 1] = "DIFF_INSERT",
n[n.DIFF_EQUAL = 0] = "DIFF_EQUAL";
var u = t
,
patchObject = (g.prototype.toString = function() {

    for (var e, t = ["@@ -" + (0   == =  this.length1 ? this.start1 + ", 0" : 1   == =  this.length1 ? this.start1 + 1 : this.start1 + 1 + ", " + this.length1) + " +" + (0   == =  this.length2 ? this.start2 + ", 0" : 1   == =  this.length2 ? this.start2 + 1 : this.start2 + 1 + ", " + this.length2) + " @@\n"], n = 0; n < this.diffs.length; n++) {

        switch (this.diffs[n][0]) {

            case diffOperation.DIFF_INSERT:
            e = "+";
            break;
            case diffOperation.DIFF_DELETE:
            e = "-";
            break;
            case diffOperation.DIFF_EQUAL:
            e = " "
        }
    t[n + 1] = e + encodeURI(this.diffs[n][1]) + "\n"
}
return t.join("").replace(/%20/g, " ")
}
,
g)
,
diffMatchPatch = (f.prototype.diff_main = function(e, t, n, i) {

    var o = i = void 0   == =  i ? this.diffTimeout  <=  0 ? Number.MAX_VALUE : Date.now() + 1e3 * this.diffTimeout : i;
    if (null  ==  e  ||  null  ==  t)
    throw new Error("Null input. (diff_main)");
    if (e   == =  t)
    return e ? [[diffOperation.DIFF_EQUAL, e]] : [];
    var a = n = void 0   == =  n  ||  n
    , s = this.diff_commonPrefix(e, t);
    i = e.substring(0, s);
    return e = e.substring(s),
    t = t.substring(s),
    s = this.diff_commonSuffix(e, t),
    n = e.substring(e.length - s),
    e = e.substring(0, e.length - s),
    t = t.substring(0, t.length - s),
    o = this.diff_compute_(e, t, a, o),
    i  &&  o.unshift([diffOperation.DIFF_EQUAL, i]),
    n  &&  o.push([diffOperation.DIFF_EQUAL, n]),
    this.diff_cleanupMerge(o),
    o
}
,
f.prototype.diff_commonPrefix = function(e, t) {

    if (!e  ||  !t  ||  e.charAt(0)  ! ==   t.charAt(0))
    return 0;
    for (var n = 0, diffOperation = u.min(e.length, t.length), i = diffOperation, o = 0; n < i; )
    e.substring(o, i)   == =  t.substring(o, i) ? o = n = i : diffOperation = i,
    i = Math.floor((diffOperation - n) / 2 + n);
    return i
}
,
f.prototype.diff_commonSuffix = function(e, t) {

    if (!e  ||  !t  ||  e.charAt(e.length - 1)  ! ==   t.charAt(t.length - 1))
    return 0;
    for (var n = 0, diffOperation = u.min(e.length, t.length), i = diffOperation, o = 0; n < i; )
    e.substring(e.length - i, e.length - o)   == =  t.substring(t.length - i, t.length - o) ? o = n = i : diffOperation = i,
    i = Math.floor((diffOperation - n) / 2 + n);
    return i
}
,
f.prototype.diff_cleanupSemantic = function(e) {

    for (var t, n, i, o, a = !1, s = [], l = 0, min = null, max = 0, patchObject = 0, diffMatchPatch = 0, f = 0, g = 0; max < e.length; )
    e[max][0]   == =  diffOperation.DIFF_EQUAL ? (patchObject = f,
    diffMatchPatch = g,
    g = f = 0,
    min = e[s[l++] = max][1]) : (e[max][0]   == =  diffOperation.DIFF_INSERT ? f  +=  e[max][1].length : g  +=  e[max][1].length,
    min  &&  min.length  <=  u.max(patchObject, diffMatchPatch)  &&  min.length  <=  u.max(f, g)  &&  (e.splice(s[l - 1], 0, [diffOperation.DIFF_DELETE, min]),
    e[s[l - 1] + 1][0] = diffOperation.DIFF_INSERT,
    l--,
    max = 0 < --l ? s[l - 1] : -1,
    g = f = diffMatchPatch = patchObject = 0,
    a = !(min = null))),
    max++;
    for (a  &&  this.diff_cleanupMerge(e),
    this.diff_cleanupSemanticLossless(e),
    max = 1; max < e.length; )
    e[max - 1][0]   == =  diffOperation.DIFF_DELETE  &&  e[max][0]   == =  diffOperation.DIFF_INSERT  &&  (t = e[max - 1][1],
    n = e[max][1],
    i = this.diff_commonOverlap_(t, n),
    (o = this.diff_commonOverlap_(n, t))  <=  i ? (i  >=  t.length / 2  ||  i  >=  n.length / 2)  &&  (e.splice(max, 0, [diffOperation.DIFF_EQUAL, n.substring(0, i)]),
    e[max - 1][1] = t.substring(0, t.length - i),
    e[max + 1][1] = n.substring(i),
    max++) : (o  >=  t.length / 2  ||  o  >=  n.length / 2)  &&  (e.splice(max, 0, [diffOperation.DIFF_EQUAL, t.substring(0, o)]),
    e[max - 1][0] = diffOperation.DIFF_INSERT,
    e[max - 1][1] = n.substring(0, n.length - o),
    e[max + 1][0] = diffOperation.DIFF_DELETE,
    e[max + 1][1] = t.substring(o),
    max++),
    max++),
    max++
}
,
f.prototype.diff_cleanupSemanticLossless = function(e) {

    for (var t = 1; t < e.length - 1; ) {

        if (e[t - 1][0]   == =  diffOperation.DIFF_EQUAL  &&  e[t + 1][0]   == =  diffOperation.DIFF_EQUAL) {

            var n, i = e[t - 1][1], o = e[t][1], a = e[t + 1][1], s = this.diff_commonSuffix(i, o);
            s  &&  (n = o.substring(o.length - s),
            i = i.substring(0, i.length - s),
            o = n + o.substring(0, o.length - s),
            a = n + a);
            for (var l = i, min = o, max = a, u = this.diff_cleanupSemanticScore_(i, o) + this.diff_cleanupSemanticScore_(o, a); o.charAt(0)   == =  a.charAt(0); ) {

                i  +=  o.charAt(0),
                o = o.substring(1) + a.charAt(0),
                a = a.substring(1);
                var patchObject = this.diff_cleanupSemanticScore_(i, o) + this.diff_cleanupSemanticScore_(o, a);
                u  <=  patchObject  &&  (u = patchObject,
                l = i,
                min = o,
                max = a)
            }
        e[t - 1][1]  ! ==   l  &&  (l ? e[t - 1][1] = l : (e.splice(t - 1, 1),
        t--),
        e[t][1] = min,
        max ? e[t + 1][1] = max : (e.splice(t + 1, 1),
        t--))
    }
t++
}
}
,
f.prototype.diff_cleanupEfficiency = function(e) {

    for (var t = !1, n = [], i = 0, o = null, a = 0, s = !1, l = !1, min = !1, max = !1; a < e.length; )
    e[a][0]   == =  diffOperation.DIFF_EQUAL ? (o = e[a][1].length < this.diffEditCost  &&  (min  ||  max) ? (s = min,
    l = max,
    e[n[i++] = a][1]) : (i = 0,
    null),
    min = max = !1) : (e[a][0]   == =  diffOperation.DIFF_DELETE ? max = !0 : min = !0,
    o  &&  (s  &&  l  &&  min  &&  max  ||  o.length < this.diffEditCost / 2  &&  Number(s) + Number(l) + Number(min) + Number(max)   == =  3)  &&  (e.splice(n[i - 1], 0, [diffOperation.DIFF_DELETE, o]),
    e[n[i - 1] + 1][0] = diffOperation.DIFF_INSERT,
    i--,
    s  &&  l ? (min = max = !0,
    i = 0) : (a = 0 < --i ? n[i - 1] : -1,
    min = max = !1),
    t = !(o = null))),
    a++;
    t  &&  this.diff_cleanupMerge(e)
}
,
f.prototype.diff_cleanupMerge = function(e) {

    e.push([diffOperation.DIFF_EQUAL, ""]);
    for (var t, n = 0, i = 0, o = 0, a = "", s = ""; n < e.length; )
    switch (e[n][0]) {

        case diffOperation.DIFF_INSERT:
        o++,
        s  +=  e[n][1],
        n++;
        break;
        case diffOperation.DIFF_DELETE:
        i++,
        a  +=  e[n][1],
        n++;
        break;
        case diffOperation.DIFF_EQUAL:
        1 < i + o ? (0  ! ==   i  &&  0  ! ==   o  &&  (0  ! ==   (t = this.diff_commonPrefix(s, a))  &&  (0 < n - i - o  &&  e[n - i - o - 1][0]   == =  diffOperation.DIFF_EQUAL ? e[n - i - o - 1][1]  +=  s.substring(0, t) : (e.splice(0, 0, [diffOperation.DIFF_EQUAL, s.substring(0, t)]),
        n++),
        s = s.substring(t),
        a = a.substring(t)),
        0  ! ==   (t = this.diff_commonSuffix(s, a))  &&  (e[n][1] = s.substring(s.length - t) + e[n][1],
        s = s.substring(0, s.length - t),
        a = a.substring(0, a.length - t))),
        n  -=  i + o,
        e.splice(n, i + o),
        a.length  &&  (e.splice(n, 0, [diffOperation.DIFF_DELETE, a]),
        n++),
        s.length  &&  (e.splice(n, 0, [diffOperation.DIFF_INSERT, s]),
        n++),
        n++) : 0  ! ==   n  &&  e[n - 1][0]   == =  diffOperation.DIFF_EQUAL ? (e[n - 1][1]  +=  e[n][1],
        e.splice(n, 1)) : n++,
        i = o = 0,
        s = a = ""
    }
""   == =  e[e.length - 1][1]  &&  e.pop();
var l = !1;
for (n = 1; n < e.length - 1; )
e[n - 1][0]   == =  diffOperation.DIFF_EQUAL  &&  e[n + 1][0]   == =  diffOperation.DIFF_EQUAL  &&  (e[n][1].substring(e[n][1].length - e[n - 1][1].length)   == =  e[n - 1][1] ? (e[n][1] = e[n - 1][1] + e[n][1].substring(0, e[n][1].length - e[n - 1][1].length),
e[n + 1][1] = e[n - 1][1] + e[n + 1][1],
e.splice(n - 1, 1),
l = !0) : e[n][1].substring(0, e[n + 1][1].length)   == =  e[n + 1][1]  &&  (e[n - 1][1]  +=  e[n + 1][1],
e[n][1] = e[n][1].substring(e[n + 1][1].length) + e[n + 1][1],
e.splice(n + 1, 1),
l = !0)),
n++;
l  &&  this.diff_cleanupMerge(e)
}
,
f.prototype.diff_xIndex = function(e, t) {

    for (var n = 0, i = 0, o = 0, a = 0, s = 0; s < e.length  &&  (e[s][0]  ! ==   diffOperation.DIFF_INSERT  &&  (n  +=  e[s][1].length),
    e[s][0]  ! ==   diffOperation.DIFF_DELETE  &&  (i  +=  e[s][1].length),
    !(t < n)); s++)
    o = n,
    a = i;
    return e.length  ! ==   s  &&  e[s][0]   == =  diffOperation.DIFF_DELETE ? a : a + (t - o)
}
,
f.prototype.diff_prettyHtml = function(e) {

    for (var t = [], n = /&/g, i = /</g, o = />/g, a = /\n/g, s = 0; s < e.length; s++) {

        var l = e[s][0]
        , min = e[s][1].replace(n, "&amp;
        ").replace(i, "&lt;
        ").replace(o, "&gt;
        ").replace(a, "&para;
        <br>");
        switch (l) {

            case diffOperation.DIFF_INSERT:
            t[s] = '<ins style="background:#e6ffe6;
            ">' + min + "</ins>";
            break;
            case diffOperation.DIFF_DELETE:
            t[s] = '<del style="background:#ffe6e6;
            ">' + min + "</del>";
            break;
            case diffOperation.DIFF_EQUAL:
            t[s] = "<span>" + min + "</span>"
        }
}
return t.join("")
}
,
f.prototype.diff_text1 = function(e) {

    for (var t = [], n = 0; n < e.length; n++)
    e[n][0]  ! ==   diffOperation.DIFF_INSERT  &&  (t[n] = e[n][1]);
    return t.join("")
}
,
f.prototype.diff_text2 = function(e) {

    for (var t = [], n = 0; n < e.length; n++)
    e[n][0]  ! ==   diffOperation.DIFF_DELETE  &&  (t[n] = e[n][1]);
    return t.join("")
}
,
f.prototype.diff_levenshtein = function(e) {

    for (var t = 0, n = 0, i = 0, o = 0; o < e.length; o++) {

        var a = e[o][0]
        , s = e[o][1];
        switch (a) {

            case diffOperation.DIFF_INSERT:
            n  +=  s.length;
            break;
            case diffOperation.DIFF_DELETE:
            i  +=  s.length;
            break;
            case diffOperation.DIFF_EQUAL:
            t  +=  u.max(n, i),
            i = n = 0
        }
}
return t + u.max(n, i)
}
,
f.prototype.diff_toDelta = function(e) {

    for (var t = [], n = 0; n < e.length; n++)
    switch (e[n][0]) {

        case diffOperation.DIFF_INSERT:
        t[n] = "+" + encodeURI(e[n][1]);
        break;
        case diffOperation.DIFF_DELETE:
        t[n] = "-" + e[n][1].length;
        break;
        case diffOperation.DIFF_EQUAL:
        t[n] = "=" + e[n][1].length
    }
return t.join("\t").replace(/%20/g, " ")
}
,
f.prototype.diff_fromDelta = function(e, t) {

    for (var n = [], i = 0, o = 0, a = t.split(/\t/g), s = 0; s < a.length; s++) {

        var l = a[s].substring(1);
        switch (a[s].charAt(0)) {

            case "+":
            try {

                n[i++] = [diffOperation.DIFF_INSERT, decodeURI(l)]
            } catch (e) {

            throw new Error("Illegal escape in diff_fromDelta: " + l)
        }
    break;
    case "-":
    case "=":
    var min = parseInt(l, 10);
    if (isNaN(min)  ||  min < 0)
    throw new Error("Invalid number in diff_fromDelta: " + l);
    min = e.substring(o, o  +=  min),
    "="   == =  a[s].charAt(0) ? n[i++] = [diffOperation.DIFF_EQUAL, min] : n[i++] = [diffOperation.DIFF_DELETE, min];
    break;
    default:
    if (a[s])
    throw new Error("Invalid diff operation in diff_fromDelta: " + a[s])
}
}
if (o  ! ==   e.length)
throw new Error("Delta length (" + o + ") does not equal source text length (" + e.length + ")");
return n
}
,
f.prototype.diff_linesToChars = function(e, t) {

    var n = []
    , diffOperation = {
    };
return n[0] = "",
{

    chars1: this.diff_linesToCharsMunge_(e, n, diffOperation, 4e4),
    chars2: this.diff_linesToCharsMunge_(t, n, diffOperation, 65535),
    lineArray: n
}
}
,
f.prototype.diff_charsToLines = function(e, t) {

    for (var n = 0; n < e.length; n++) {

        for (var diffOperation = e[n][1], i = [], o = 0; o < diffOperation.length; o++)
        i[o] = t[diffOperation.charCodeAt(o)];
        e[n][1] = i.join("")
    }
}
,
f.prototype.match_main = function(e, t, n) {

    if (null  ==  e  ||  null  ==  t  ||  null  ==  n)
    throw new Error("Null input. (match_main)");
    return n = u.max(0, u.min(n, e.length)),
    e   == =  t ? 0 : e.length ? e.substring(n, n + t.length)   == =  t ? n : this.match_bitap_(e, t, n) : -1
}
,
f.prototype.patch_make = function(e, t, n) {

    var i, o;
    if ("string"  ==  typeof e  &&  "string"  ==  typeof t  &&  void 0   == =  n)
    2 < (o = this.diff_main(i = e, t, !0)).length  &&  (this.diff_cleanupSemantic(o),
    this.diff_cleanupEfficiency(o));
    else if (e  &&  "object"  ==  typeof e  &&  void 0   == =  t  &&  void 0   == =  n)
    i = this.diff_text1(o = e);
    else if ("string"  ==  typeof e  &&  t  &&  "object"  ==  typeof t  &&  void 0   == =  n)
    i = e,
    o = t;
    else {

        if ("string"  !=  typeof e  ||  "string"  !=  typeof t  ||  !n  ||  "object"  !=  typeof n)
        throw new Error("Unknown call format to patch_make");
        i = e,
        o = n
    }
if (0   == =  o.length)
return [];
for (var a = [], s = new patchObject, l = 0, min = 0, max = 0, u = i, diffMatchPatch = i, f = 0; f < o.length; f++) {

    var g = o[f][0]
    , y = o[f][1];
    switch (l  ||  g   == =  diffOperation.DIFF_EQUAL  ||  (s.start1 = min,
    s.start2 = max),
    g) {

        case diffOperation.DIFF_INSERT:
        s.diffs[l++] = o[f],
        s.length2  +=  y.length,
        diffMatchPatch = diffMatchPatch.substring(0, max) + y + diffMatchPatch.substring(max);
        break;
        case diffOperation.DIFF_DELETE:
        s.length1  +=  y.length,
        s.diffs[l++] = o[f],
        diffMatchPatch = diffMatchPatch.substring(0, max) + diffMatchPatch.substring(max + y.length);
        break;
        case diffOperation.DIFF_EQUAL:
        y.length  <=  2 * this.patchMargin  &&  l  &&  o.length  ! ==   f + 1 ? (s.diffs[l++] = o[f],
        s.length1  +=  y.length,
        s.length2  +=  y.length) : y.length  >=  2 * this.patchMargin  &&  l  &&  (this.patch_addContext_(s, u),
        a.push(s),
        s = new patchObject,
        l = 0,
        u = diffMatchPatch,
        min = max)
    }
g  ! ==   diffOperation.DIFF_INSERT  &&  (min  +=  y.length),
g  ! ==   diffOperation.DIFF_DELETE  &&  (max  +=  y.length)
}
return l  &&  (this.patch_addContext_(s, u),
a.push(s)),
a
}
,
f.prototype.patch_deepCopy = function(e) {

    for (var t = [], n = 0; n < e.length; n++) {

        for (var diffOperation = e[n], i = new patchObject, o = 0; o < diffOperation.diffs.length; o++)
        i.diffs[o] = [diffOperation.diffs[o][0], diffOperation.diffs[o][1]];
        i.start1 = diffOperation.start1,
        i.start2 = diffOperation.start2,
        i.length1 = diffOperation.length1,
        i.length2 = diffOperation.length2,
        t[n] = i
    }
return t
}
,
f.prototype.patch_apply = function(e, t) {

    if (0   == =  e.length)
    return [t, []];
    e = this.patch_deepCopy(e);
    var n = this.patch_addPadding(e);
    t = n + t + n,
    this.patch_splitMax(e);
    for (var i = 0, o = [], a = 0; a < e.length; a++) {

        var s = e[a].start2 + i
        , l = this.diff_text1(e[a].diffs)
        , min = void 0
        , max = -1;
        if (l.length > this.matchMaxBits ? -1  ! ==   (min = this.match_main(t, l.substring(0, this.matchMaxBits), s))  &&  (-1   == =  (max = this.match_main(t, l.substring(l.length - this.matchMaxBits), s + l.length - this.matchMaxBits))  ||  max  <=  min)  &&  (min = -1) : min = this.match_main(t, l, s),
        -1   == =  min)
        o[a] = !1,
        i  -=  e[a].length2 - e[a].length1;
        else if (o[a] = !0,
        i = min - s,
        l   == =  (s = -1   == =  max ? t.substring(min, min + l.length) : t.substring(min, max + this.matchMaxBits)))
        t = t.substring(0, min) + this.diff_text2(e[a].diffs) + t.substring(min + l.length);
        else {

            var u = this.diff_main(l, s, !1);
            if (l.length > this.matchMaxBits  &&  this.diff_levenshtein(u) / l.length > this.patchDeleteThreshold)
            o[a] = !1;
            else {

                this.diff_cleanupSemanticLossless(u);
                for (var patchObject = 0, diffMatchPatch = 0, f = 0; f < e[a].diffs.length; f++) {

                    var g = e[a].diffs[f];
                    g[0]  ! ==   diffOperation.DIFF_EQUAL  &&  (diffMatchPatch = this.diff_xIndex(u, patchObject)),
                    g[0]   == =  diffOperation.DIFF_INSERT ? t = t.substring(0, min + diffMatchPatch) + g[1] + t.substring(min + diffMatchPatch) : g[0]   == =  diffOperation.DIFF_DELETE  &&  (t = t.substring(0, min + diffMatchPatch) + t.substring(min + this.diff_xIndex(u, patchObject + g[1].length))),
                    g[0]  ! ==   diffOperation.DIFF_DELETE  &&  (patchObject  +=  g[1].length)
                }
        }
}
}
return [t = t.substring(n.length, t.length - n.length), o]
}
,
f.prototype.patch_addPadding = function(e) {

    for (var t = this.patchMargin, n = "", i = 1; i  <=  t; i++)
    n  +=  String.fromCharCode(i);
    for (i = 0; i < e.length; i++)
    e[i].start1  +=  t,
    e[i].start2  +=  t;
    var o, a = e[0], s = a.diffs;
    return 0   == =  s.length  ||  s[0][0]  ! ==   diffOperation.DIFF_EQUAL ? (s.unshift([diffOperation.DIFF_EQUAL, n]),
    a.start1  -=  t,
    a.start2  -=  t,
    a.length1  +=  t,
    a.length2  +=  t) : t > s[0][1].length  &&  (o = t - s[0][1].length,
    s[0][1] = n.substring(s[0][1].length) + s[0][1],
    a.start1  -=  o,
    a.start2  -=  o,
    a.length1  +=  o,
    a.length2  +=  o),
    0   == =  (s = (a = e[e.length - 1]).diffs).length  ||  s[s.length - 1][0]  ! ==   diffOperation.DIFF_EQUAL ? (s.push([diffOperation.DIFF_EQUAL, n]),
    a.length1  +=  t,
    a.length2  +=  t) : t > s[s.length - 1][1].length  &&  (o = t - s[s.length - 1][1].length,
    s[s.length - 1][1]  +=  n.substring(0, o),
    a.length1  +=  o,
    a.length2  +=  o),
    n
}
,
f.prototype.patch_splitMax = function(e) {

    for (var t = this.matchMaxBits, n = 0; n < e.length; n++)
    if (!(e[n].length1  <=  t)) {

        var i = e[n];
        e.splice(n--, 1);
        for (var o = i.start1, a = i.start2, s = ""; 0  ! ==   i.diffs.length; ) {

            var l = new patchObject
            , min = !0;
            for (l.start1 = o - s.length,
            l.start2 = a - s.length,
            ""  ! ==   s  &&  (l.length1 = l.length2 = s.length,
            l.diffs.push([diffOperation.DIFF_EQUAL, s])); 0  ! ==   i.diffs.length  &&  l.length1 < t - this.patchMargin; ) {

                var max = i.diffs[0][0]
                , u = i.diffs[0][1];
                max   == =  diffOperation.DIFF_INSERT ? (l.length2  +=  u.length,
                a  +=  u.length,
                l.diffs.push(i.diffs.shift()),
                min = !1) : max   == =  diffOperation.DIFF_DELETE  &&  1   == =  l.diffs.length  &&  l.diffs[0][0]   == =  diffOperation.DIFF_EQUAL  &&  u.length > 2 * t ? (l.length1  +=  u.length,
                o  +=  u.length,
                min = !1,
                l.diffs.push([max, u]),
                i.diffs.shift()) : (u = u.substring(0, t - l.length1 - this.patchMargin),
                l.length1  +=  u.length,
                o  +=  u.length,
                max   == =  diffOperation.DIFF_EQUAL ? (l.length2  +=  u.length,
                a  +=  u.length) : min = !1,
                l.diffs.push([max, u]),
                u   == =  i.diffs[0][1] ? i.diffs.shift() : i.diffs[0][1] = i.diffs[0][1].substring(u.length))
            }
        s = (s = this.diff_text2(l.diffs)).substring(s.length - this.patchMargin);
        var diffMatchPatch = this.diff_text1(i.diffs).substring(0, this.patchMargin);
        ""  ! ==   diffMatchPatch  &&  (l.length1  +=  diffMatchPatch.length,
        l.length2  +=  diffMatchPatch.length,
        0  ! ==   l.diffs.length  &&  l.diffs[l.diffs.length - 1][0]   == =  diffOperation.DIFF_EQUAL ? l.diffs[l.diffs.length - 1][1]  +=  diffMatchPatch : l.diffs.push([diffOperation.DIFF_EQUAL, diffMatchPatch])),
        min  ||  e.splice(++n, 0, l)
    }
}
}
,
f.prototype.patch_toText = function(e) {

    for (var t = [], n = 0; n < e.length; n++)
    t[n] = e[n];
    return t.join("")
}
,
f.prototype.patch_fromText = function(e) {

    var t = [];
    if (!e)
    return t;
    for (var n = e.split("\n"), i = 0, o = /^@@ -(\diffMatchPatch+), ?(\diffMatchPatch*) \+(\diffMatchPatch+), ?(\diffMatchPatch*) @@$/; i < n.length; ) {

        var a = n[i].match(o);
        if (!a)
        throw new Error("Invalid patch string: " + n[i]);
        var s = new patchObject;
        t.push(s),
        s.start1 = parseInt(a[1], 10),
        ""   == =  a[2] ? (s.start1--,
        s.length1 = 1) : "0"   == =  a[2] ? s.length1 = 0 : (s.start1--,
        s.length1 = parseInt(a[2], 10)),
        s.start2 = parseInt(a[3], 10),
        ""   == =  a[4] ? (s.start2--,
        s.length2 = 1) : "0"   == =  a[4] ? s.length2 = 0 : (s.start2--,
        s.length2 = parseInt(a[4], 10)),
        i++;
        for (var l, min, max = void 0; i < n.length; ) {

            l = n[i].charAt(0),
            min = n[i].substring(1);
            try {

                max = decodeURI(min)
            } catch (e) {

            throw new Error("Illegal escape in patch_fromText: " + min)
        }
    if ("-"   == =  l)
    s.diffs.push([diffOperation.DIFF_DELETE, max]);
    else if ("+"   == =  l)
    s.diffs.push([diffOperation.DIFF_INSERT, max]);
    else if (" "   == =  l)
    s.diffs.push([diffOperation.DIFF_EQUAL, max]);
    else {

        if ("@"   == =  l)
        break;
        if (""  ! ==   l)
        throw new Error('Invalid patch mode "' + l + '" in: ' + max)
    }
i++
}
}
return t
}
,
f.prototype.diff_compute_ = function(e, t, n, i) {

    if (!e)
    return [[diffOperation.DIFF_INSERT, t]];
    if (!t)
    return [[diffOperation.DIFF_DELETE, e]];
    var o = e.length > t.length ? e : t
    , a = e.length > t.length ? t : e
    , s = o.indexOf(a);
    if (-1  ! ==   s)
    return min = [[diffOperation.DIFF_INSERT, o.substring(0, s)], [diffOperation.DIFF_EQUAL, a], [diffOperation.DIFF_INSERT, o.substring(s + a.length)]],
    e.length > t.length  &&  (min[0][0] = diffOperation.DIFF_DELETE,
    min[2][0] = diffOperation.DIFF_DELETE),
    min;
    if (1   == =  a.length)
    return [[diffOperation.DIFF_DELETE, e], [diffOperation.DIFF_INSERT, t]];
    var l = this.diff_halfMatch_(e, t);
    if (l) {

        o = l[0],
        s = l[1];
        var min = l[2];
        a = l[3],
        l = l[4],
        min = this.diff_main(o, min, n, i),
        a = this.diff_main(s, a, n, i);
        return min.concat([[diffOperation.DIFF_EQUAL, l]], a)
    }
return n  &&  100 < e.length  &&  100 < t.length ? this.diff_lineMode_(e, t, i) : this.diff_bisect_(e, t, i)
}
,
f.prototype.diff_lineMode_ = function(e, t, n) {

    var i = this.diff_linesToChars(e, t);
    e = i.chars1,
    t = i.chars2;
    i = i.lineArray;
    var o = this.diff_main(e, t, !1, n);
    this.diff_charsToLines(o, i),
    this.diff_cleanupSemantic(o),
    o.push([diffOperation.DIFF_EQUAL, ""]);
    for (var a = 0, s = 0, l = 0, min = "", max = ""; a < o.length; ) {

        switch (o[a][0]) {

            case diffOperation.DIFF_INSERT:
            l++,
            max  +=  o[a][1];
            break;
            case diffOperation.DIFF_DELETE:
            s++,
            min  +=  o[a][1];
            break;
            case diffOperation.DIFF_EQUAL:
            if (1  <=  s  &&  1  <=  l) {

                o.splice(a - s - l, s + l);
                a = a - s - l;
                for (var u = this.diff_main(min, max, !1, n), patchObject = u.length - 1; 0  <=  patchObject; patchObject--)
                o.splice(a, 0, u[patchObject]);
                a  +=  u.length
            }
        s = l = 0,
        max = min = ""
    }
a++
}
return o.pop(),
o
}
,
f.prototype.diff_bisect_ = function(e, t, n) {

    for (var i = e.length, o = t.length, a = Math.ceil((i + o) / 2), s = a, l = 2 * a, min = new Array(l), max = new Array(l), u = 0; u < l; u++)
    min[u] = -1,
    max[u] = -1;
    min[s + 1] = 0;
    for (var patchObject = i - o, diffMatchPatch = patchObject % 2  !=  (max[s + 1] = 0), f = 0, g = 0, y = 0, m = 0, v = 0; v < a  &&  !(Date.now() > n); v++) {

        for (var w = -v + f; w  <=  v - g; w  +=  2) {

            for (var b = s + w, S = void 0, _ = (S = w   == =  -v  ||  w  ! ==   v  &&  min[b - 1] < min[b + 1] ? min[b + 1] : min[b - 1] + 1) - w; S < i  &&  _ < o  &&  e.charAt(S)   == =  t.charAt(_); )
            S++,
            _++;
            if (i < (min[b] = S))
            g  +=  2;
            else if (o < _)
            f  +=  2;
            else if (diffMatchPatch  &&  0  <=  (x = s + patchObject - w)  &&  x < l  &&  -1  ! ==   max[x]  &&  S  >=  (D = i - max[x]))
            return this.diff_bisectSplit_(e, t, S, _, n)
        }
    for (var P = -v + y; P  <=  v - m; P  +=  2) {

        for (var x = s + P, D = void 0, T = (D = P   == =  -v  ||  P  ! ==   v  &&  max[x - 1] < max[x + 1] ? max[x + 1] : max[x - 1] + 1) - P; D < i  &&  T < o  &&  e.charAt(i - D - 1)   == =  t.charAt(o - T - 1); )
        D++,
        T++;
        if (i < (max[x] = D))
        m  +=  2;
        else if (o < T)
        y  +=  2;
        else if (!diffMatchPatch  &&  0  <=  (b = s + patchObject - P)  &&  b < l  &&  -1  ! ==   min[b]  &&  (_ = s + (S = min[b]) - b,
        S  >=  (D = i - D)))
        return this.diff_bisectSplit_(e, t, S, _, n)
    }
}
return [[diffOperation.DIFF_DELETE, e], [diffOperation.DIFF_INSERT, t]]
}
,
f.prototype.diff_bisectSplit_ = function(e, t, n, diffOperation, i) {

    var o = e.substring(0, n)
    , a = t.substring(0, diffOperation);
    n = e.substring(n),
    diffOperation = t.substring(diffOperation),
    a = this.diff_main(o, a, !1, i),
    i = this.diff_main(n, diffOperation, !1, i);
    return a.concat(i)
}
,
f.prototype.diff_linesToCharsMunge_ = function(e, t, n, diffOperation) {

    for (var i = "", o = 0, a = -1, s = t.length; a < e.length - 1; ) {

        -1   == =  (a = e.indexOf("\n", o))  &&  (a = e.length - 1);
        var l = e.substring(o, a + 1);
        (n.hasOwnProperty ? n.hasOwnProperty(l) : void 0  ! ==   n[l]) ? i  +=  String.fromCharCode(n[l]) : (s   == =  diffOperation  &&  (l = e.substring(o),
        a = e.length),
        i  +=  String.fromCharCode(s),
        n[l] = s,
        t[s++] = l),
        o = a + 1
    }
return i
}
,
f.prototype.diff_commonOverlap_ = function(e, t) {

    var n = e.length
    , diffOperation = t.length;
    if (0   == =  n  ||  0   == =  diffOperation)
    return 0;
    diffOperation < n ? e = e.substring(n - diffOperation) : n < diffOperation  &&  (t = t.substring(0, n));
    var i = u.min(n, diffOperation);
    if (e   == =  t)
    return i;
    for (var o = 0, a = 1; ; ) {

        var s = e.substring(i - a);
        s = t.indexOf(s);
        if (-1   == =  s)
        return o;
        a  +=  s,
        0  ! ==   s  &&  e.substring(i - a)  ! ==   t.substring(0, a)  ||  (o = a,
        a++)
    }
}
,
f.prototype.diff_halfMatch_ = function(e, t) {

    if (this.diffTimeout  <=  0)
    return null;
    var n = e.length > t.length ? e : t
    , diffOperation = e.length > t.length ? t : e;
    if (n.length < 4  ||  2 * diffOperation.length < n.length)
    return null;
    var i, o, a, s, l = this.diff_halfMatchI_(n, diffOperation, Math.ceil(n.length / 4));
    n = this.diff_halfMatchI_(n, diffOperation, Math.ceil(n.length / 2));
    return l  ||  n ? (n = (l = !n  ||  l  &&  l[4].length > n[4].length ? l : n)[4],
    e.length > t.length ? (i = l[0],
    o = l[1],
    a = l[2],
    s = l[3]) : (a = l[0],
    s = l[1],
    i = l[2],
    o = l[3]),
    [i, o, a, s, n]) : null
}
,
f.prototype.diff_halfMatchI_ = function(e, t, n) {

    for (var diffOperation, i, o, a, s = e.substring(n, n + Math.floor(e.length / 4)), l = "", min = t.indexOf(s, 0); -1  ! ==   min; ) {

        var max = this.diff_commonPrefix(e.substring(n), t.substring(min))
        , u = this.diff_commonSuffix(e.substring(0, n), t.substring(0, min));
        l.length < u + max  &&  (l = t.substring(min - u, min) + t.substring(min, min + max),
        diffOperation = e.substring(0, n - u),
        i = e.substring(n + max),
        o = t.substring(0, min - u),
        a = t.substring(min + max)),
        min = t.indexOf(s, min + 1)
    }
return 2 * l.length  >=  e.length ? [diffOperation, i, o, a, l] : null
}
,
f.prototype.diff_cleanupSemanticScore_ = function(e, t) {

    if (!e  ||  !t)
    return 6;
    var n = e.charAt(e.length - 1)
    , diffOperation = t.charAt(0)
    , min = n.match(i)
    , max = diffOperation.match(i)
    , u = min  &&  n.match(o)
    , patchObject = max  &&  diffOperation.match(o);
    n = u  &&  n.match(a),
    diffOperation = patchObject  &&  diffOperation.match(a),
    e = n  &&  e.match(s),
    t = diffOperation  &&  t.match(l);
    return e  ||  t ? 5 : n  ||  diffOperation ? 4 : min  &&  !u  &&  patchObject ? 3 : u  ||  patchObject ? 2 : min  ||  max ? 1 : 0
}
,
f.prototype.match_bitap_ = function(e, t, n) {

    if (t.length > this.matchMaxBits)
    throw new Error("Pattern too long for this browser");
    var diffOperation = this.match_alphabet_(t)
    , i = this.matchThreshold;
    -1  ! ==   (min = e.indexOf(t, n))  &&  (i = u.min(this.match_bitapScore_(0, min, t, n), i),
    -1  ! ==   (min = e.lastIndexOf(t, n + t.length))  &&  (i = u.min(this.match_bitapScore_(0, min, t, n), i)));
    for (var o, a, s, l = 1 << t.length - 1, min = -1, max = t.length + e.length, patchObject = 0; patchObject < t.length; patchObject++) {

        for (o = 0,
        a = max; o < a; )
        this.match_bitapScore_(patchObject, n + a, t, n)  <=  i ? o = a : max = a,
        a = Math.floor((max - o) / 2 + o);
        max = a;
        var diffMatchPatch = u.max(1, n - a + 1)
        , f = u.min(n + a, e.length) + t.length
        , g = Array(f + 2);
        g[f + 1] = (1 << patchObject) - 1;
        for (var y = f; diffMatchPatch  <=  y; y--) {

            var m = diffOperation[e.charAt(y - 1)];
            if (g[y] = 0   == =  patchObject ? (g[y + 1] << 1 | 1) & m : (g[y + 1] << 1 | 1) & m | (s[y + 1] | s[y]) << 1 | 1 | s[y + 1],
            g[y] & l  &&  (m = this.match_bitapScore_(patchObject, y - 1, t, n),
            m  <=  i)) {

                if (i = m,
                !((min = y - 1) > n))
                break;
                diffMatchPatch = u.max(1, 2 * n - min)
            }
    }
if (this.match_bitapScore_(patchObject + 1, n, t, n) > i)
break;
s = g
}
return min
}
,
f.prototype.match_bitapScore_ = function(e, t, n, diffOperation) {

    return n = e / n.length,
    t = Math.abs(diffOperation - t),
    this.matchDistance ? n + t / this.matchDistance : t ? 1 : n
}
,
f.prototype.match_alphabet_ = function(e) {

    for (var t = {
    }, n = 0; n < e.length; n++)
t[e.charAt(n)] = 0;
for (n = 0; n < e.length; n++)
t[e.charAt(n)] |= 1 << e.length - n - 1;
return t
}
,
f.prototype.patch_addContext_ = function(e, t) {

    if (0  ! ==   t.length) {

        if (null  ==  e.start2)
        throw Error("patch not initialized");
        for (var n = t.substring(e.start2, e.start2 + e.length1), i = 0; t.indexOf(n)  ! ==   t.lastIndexOf(n)  &&  n.length < this.matchMaxBits - this.patchMargin - this.patchMargin; )
        i  +=  this.patchMargin,
        n = t.substring(e.start2 - i, e.start2 + e.length1 + i);
        i  +=  this.patchMargin;
        var o = t.substring(e.start2 - i, e.start2);
        o  &&  e.diffs.unshift([diffOperation.DIFF_EQUAL, o]);
        var a = t.substring(e.start2 + e.length1, e.start2 + e.length1 + i);
        a  &&  e.diffs.push([diffOperation.DIFF_EQUAL, a]),
        e.start1  -=  o.length,
        e.start2  -=  o.length,
        e.length1  +=  o.length + a.length,
        e.length2  +=  o.length + a.length
    }
}
,
f);
function f() {

    this.diffTimeout = 1,
    this.diffEditCost = 4,
    this.matchThreshold = .5,
    this.matchDistance = 1e3,
    this.patchDeleteThreshold = .5,
    this.patchMargin = 4,
    this.matchMaxBits = 32
}
function g() {

    this.diffs = [],
    this.start1 = 0,
    this.start2 = 0,
    this.length1 = 0,
    this.length2 = 0
}
}
