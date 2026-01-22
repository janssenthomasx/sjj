/**
 * Module: module_382192
 * Original ID: 382192
 */

e => {

    // Class: t
var t = function(e) {

        this.content = [],
        this.scoreFunction = e
    };
t.prototype.push = function(e) {

    this.content.push(e),
    this.bubbleUp(this.content.length - 1)
},
t.prototype.pop = function() {

    var e = this.content[0],
    t = this.content.pop();
    return this.content.length > 0  &&  (this.content[0] = t, this.sinkDown(0)),
    e
},
t.prototype.peek = function() {

    return this.content[0]
},
t.prototype.remove = function(e) {

    for (var t = this.content.length, n = 0; n < t; n++)
    if (this.content[n]  ==  e) {

        var o = this.content.pop();
        return void(n  !=  t - 1  &&  (this.content[n] = o, this.scoreFunction(o) < this.scoreFunction(e) ? this.bubbleUp(n) : this.sinkDown(n)))
    }
throw new Error("Node not found.")
},
t.prototype.size = function() {

    return this.content.length
},
t.prototype.bubbleUp = function(e) {

    for (var t = this.content[e]; e > 0;) {

        var n = Math.floor((e + 1) / 2) - 1,
        o = this.content[n];
        if (!(this.scoreFunction(t) < this.scoreFunction(o))) break;
        this.content[n] = t,
        this.content[e] = o,
        e = n
    }
},
t.prototype.sinkDown = function(e) {

    for (var t = this.content.length, n = this.content[e], o = this.scoreFunction(n);;) {

        var r = 2 * (e + 1),
        a = r - 1,
        i = null;
        if (a < t) {

            var s = this.content[a],
            c = this.scoreFunction(s);
            c < o  &&  (i = a)
        }
    if (r < t) {

        var l = this.content[r];
        this.scoreFunction(l) < (null  ==  i ? o : c)  &&  (i = r)
    }
if (null  ==  i) break;
this.content[e] = this.content[i],
this.content[i] = n,
e = i
}
},
e.exports = t
}
